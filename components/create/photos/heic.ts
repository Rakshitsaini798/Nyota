/**
 * Opens an iPhone photo (HEIC) in browsers that cannot do so themselves, such as Chrome. A HEIC photo is a still
 * from a HEVC video, usually cut into tiles, and most phones and computers have a decoder for that built in.
 * This only finds the tiles in the file and hands them to it. Where there is no such decoder, it fails,
 * and the customer is asked for a JPG.
 */
type Box = { type: string; at: number; end: number };

export async function openHeic(file: File) {
  if (typeof VideoDecoder === "undefined") throw new Error("no decoder");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(bytes.buffer);
  const word = (at: number) => String.fromCharCode(...bytes.subarray(at, at + 4));
  /** A number of 0, 2, 4 or 8 bytes. */
  const num = (at: number, size: number) => (size === 8 ? Number(view.getBigUint64(at)) : size === 4 ? view.getUint32(at) : size === 2 ? view.getUint16(at) : 0);

  function* boxes(at: number, end: number): Generator<Box> {
    while (at + 8 <= end) {
      let size = view.getUint32(at);
      const type = word(at + 4);
      let head = 8;
      if (size === 1) {
        size = num(at + 8, 8);
        head = 16;
      } else if (size === 0) size = end - at;
      if (size < head) return;
      yield { type, at: at + head, end: Math.min(end, at + size) };
      at += size;
    }
  }
  const find = (at: number, end: number, type: string) => {
    for (const box of boxes(at, end)) if (box.type === type) return box;
    throw new Error(`no ${type}`);
  };

  const meta = find(0, bytes.length, "meta");
  const parts = new Map([...boxes(meta.at + 4, meta.end)].map((b) => [b.type, b]));
  const part = (type: string) => {
    const box = parts.get(type);
    if (!box) throw new Error(`no ${type}`);
    return box;
  };

  // The main picture, and what kind each item is
  const pitm = part("pitm");
  const main = num(pitm.at + 4, bytes[pitm.at] ? 4 : 2);
  const kinds = new Map<number, string>();
  const iinf = part("iinf");
  for (const e of boxes(iinf.at + (bytes[iinf.at] ? 8 : 6), iinf.end)) {
    const wide = bytes[e.at] === 3 ? 4 : 2;
    kinds.set(num(e.at + 4, wide), word(e.at + 4 + wide + 2));
  }

  // Where the bytes of each item are
  const places = new Map<number, { inside: boolean; pieces: [number, number][] }>();
  const iloc = part("iloc");
  {
    const version = bytes[iloc.at];
    let at = iloc.at + 4;
    const [offset, length] = [bytes[at] >> 4, bytes[at] & 15];
    const [base, index] = [bytes[at + 1] >> 4, version ? bytes[at + 1] & 15 : 0];
    const wide = version === 2 ? 4 : 2;
    const count = num(at + 2, wide);
    at += 2 + wide;
    for (let i = 0; i < count; i++) {
      const id = num(at, wide);
      at += wide;
      const inside = version ? (view.getUint16(at) & 15) === 1 : false;
      at += version ? 4 : 2;
      const from = num(at, base);
      const n = view.getUint16(at + base);
      at += base + 2;
      const pieces: [number, number][] = [];
      for (let j = 0; j < n; j++) {
        at += index;
        pieces.push([from + num(at, offset), num(at + offset, length)]);
        at += offset + length;
      }
      places.set(id, { inside, pieces });
    }
  }
  const dataOf = (id: number) => {
    const { inside, pieces } = places.get(id)!;
    const start = inside ? part("idat").at : 0;
    const all = new Uint8Array(pieces.reduce((sum, [, n]) => sum + n, 0));
    let at = 0;
    for (const [from, n] of pieces) {
      all.set(bytes.subarray(start + from, start + from + n), at);
      at += n;
    }
    return all;
  };

  // What belongs to each item: its size, how it is turned, and the settings for the decoder
  const iprp = part("iprp");
  const ipco = find(iprp.at, iprp.end, "ipco");
  const all = [...boxes(ipco.at, ipco.end)];
  const ipma = find(iprp.at, iprp.end, "ipma");
  const props = new Map<number, Box[]>();
  {
    const wide = bytes[ipma.at] ? 4 : 2;
    const large = bytes[ipma.at + 3] & 1;
    let at = ipma.at + 8;
    for (let i = 0; i < view.getUint32(ipma.at + 4); i++) {
      const id = num(at, wide);
      const n = bytes[at + wide];
      at += wide + 1;
      const list: Box[] = [];
      for (let j = 0; j < n; j++) {
        const which = large ? view.getUint16(at) & 0x7fff : bytes[at] & 0x7f;
        at += large ? 2 : 1;
        if (all[which - 1]) list.push(all[which - 1]);
      }
      props.set(id, list);
    }
  }
  const prop = (id: number, type: string) => props.get(id)?.find((b) => b.type === type);
  const sizeOf = (id: number) => {
    const ispe = prop(id, "ispe")!;
    return [view.getUint32(ispe.at + 4), view.getUint32(ispe.at + 8)];
  };

  // One picture, or a grid of tiles
  let tiles = [main];
  let [width, height] = sizeOf(main);
  let across = 1;
  if (kinds.get(main) === "grid") {
    const grid = dataOf(main);
    const g = new DataView(grid.buffer);
    across = grid[3] + 1;
    [width, height] = grid[1] & 1 ? [g.getUint32(4), g.getUint32(8)] : [g.getUint16(4), g.getUint16(6)];
    const iref = part("iref");
    const wide = bytes[iref.at] ? 4 : 2;
    const dimg = [...boxes(iref.at + 4, iref.end)].find((b) => b.type === "dimg" && num(b.at, wide) === main)!;
    tiles = Array.from({ length: view.getUint16(dimg.at + wide) }, (_, i) => num(dimg.at + wide + 2 + i * wide, wide));
  }
  const [tw, th] = sizeOf(tiles[0]);

  const hvcC = prop(tiles[0], "hvcC");
  if (!hvcC) throw new Error("not HEVC");
  const about = bytes.slice(hvcC.at, hvcC.end);
  const flags = [...Array(32)].reduce((sum: number, _, i) => sum + ((view.getUint32(hvcC.at + 2) >>> i) & 1) * 2 ** (31 - i), 0);
  const limits = [...about.subarray(6, 12)].map((n) => n.toString(16).toUpperCase());
  while (limits.at(-1) === "0") limits.pop();
  const codec = ["hvc1", `${["", "A", "B", "C"][about[1] >> 6]}${about[1] & 31}`, flags.toString(16).toUpperCase(), `${about[1] & 32 ? "H" : "L"}${about[12]}`, ...limits].join(".");
  const config: VideoDecoderConfig = { codec, description: about, codedWidth: tw, codedHeight: th };
  if (!(await VideoDecoder.isConfigSupported(config)).supported) throw new Error("no decoder for this");

  const canvas = document.createElement("canvas");
  const quarters = prop(main, "irot") ? bytes[prop(main, "irot")!.at] & 3 : 0;
  const mirror = prop(main, "imir") ? bytes[prop(main, "imir")!.at] & 1 : -1;
  const [w, h] = quarters & 1 ? [height, width] : [width, height];
  canvas.width = w;
  canvas.height = h;
  const pen = canvas.getContext("2d")!;
  // First turned, then mirrored, both around the middle
  pen.translate(w / 2, h / 2);
  if (mirror >= 0) pen.scale(mirror ? -1 : 1, mirror ? 1 : -1);
  pen.rotate((-quarters * Math.PI) / 2);
  pen.translate(-width / 2, -height / 2);

  await new Promise<void>((done, fail) => {
    const decoder = new VideoDecoder({
      output: (frame) => {
        const i = frame.timestamp;
        // Drawn a hair larger, so that no lines show between the tiles
        pen.drawImage(frame, (i % across) * tw, Math.floor(i / across) * th, tw + 0.5, th + 0.5);
        frame.close();
      },
      error: fail,
    });
    decoder.configure(config);
    tiles.forEach((id, i) => decoder.decode(new EncodedVideoChunk({ type: "key", timestamp: i, data: dataOf(id) })));
    decoder.flush().then(() => {
      decoder.close();
      done();
    }, fail);
  });
  return { source: canvas as CanvasImageSource, w, h, done: () => (canvas.width = canvas.height = 0) };
}
