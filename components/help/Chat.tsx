import { Art, c, hang, Marigolds, pen } from "@/components/art";
import { Logo } from "@/components/Logo";
import { firstMessage } from "@/content/details";

/** A phone with the chat as it opens: the message is written, and waits to be sent. */
export const Chat = () => (
  <figure className="chat">
    <div className="chat-phone">
      <div className="chat-top" aria-hidden="true">
        <Logo />
      </div>
      <Art box="0 0 300 74">
        <Marigolds r={6.5} at={hang(4, 6, 150, 6, 34, 15)} />
        <Marigolds r={6.5} at={hang(150, 6, 296, 6, 34, 15)} />
        {[4, 150, 296].map((x) => (
          <g key={x}>
            <Marigolds r={6.5} at={[0, 1, 2].map((j) => [x, 14 + j * 12.5])} />
            <path d={`M${x} 49l-6.5 10l6.5 11l6.5 -11Z`} fill={c.leaf} {...pen} strokeWidth="1.4" />
          </g>
        ))}
      </Art>
      <figcaption className="sr-only">The message that is written for you:</figcaption>
      <div className="chat-write">
        <p>
          {firstMessage}
          <i aria-hidden="true" />
        </p>
        <svg width="46" height="46" viewBox="0 0 46 46" fill="none" aria-hidden="true">
          <circle cx="23" cy="23" r="22" fill={c.gold} {...pen} />
          <path d="M16 14L33 23L16 32L18.5 23Z" fill={c.line} stroke={c.line} strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="chat-keys">
        <Art box="0 0 300 118">
          {[10, 9, 7].map((n, row) =>
            Array.from({ length: n }, (_, i) => (
              <rect key={`${row}-${i}`} x={150 - n * 15 + i * 30 + 2.5} y={row * 40 + 1} width="25" height="32" rx="5" fill="#fff" stroke={c.rose} strokeWidth="1.5" />
            )),
          )}
        </Art>
      </div>
    </div>
  </figure>
);
