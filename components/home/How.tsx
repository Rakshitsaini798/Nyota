import { Choose, Fill, Share } from "./steps";

const steps = [
  ["Choose a template", "Pick a design for one event, or for all of them.", Choose],
  ["Add your details", "Your names, the dates and the venues.", Fill],
  ["Share your video", "Send it on WhatsApp or post it on Instagram.", Share],
] as const;

/** Three steps on one gold timeline. It draws from step to step (data-step is the pause, in ms). */
export function How() {
  return (
    <section className="how" aria-labelledby="how-h">
      <div data-rise="">
        <h2 id="how-h" className="display">
          How <em>it works</em>
        </h2>
        <p className="how-lead">Three steps, from choosing a design to sending the finished video.</p>
      </div>
      <ol role="list">
        {steps.map(([name, line, Drawing], i) => (
          <li key={name} data-rise="" data-step={i ? 300 : undefined}>
            <b className="how-num" aria-hidden="true">
              {i + 1}
            </b>
            <h3 className="display">{name}</h3>
            <p>{line}</p>
            <Drawing />
          </li>
        ))}
      </ol>
    </section>
  );
}
