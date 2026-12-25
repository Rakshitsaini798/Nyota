const steps = [
  ["Choose a template", "Pick a design made for your occasion."],
  ["Add your details", "Your names, the date and the venue."],
  ["Share your video", "Send it on WhatsApp or post it on Instagram."],
] as const;

export function How() {
  return (
    <section className="how" aria-labelledby="how-h">
      <h2 id="how-h" className="display">
        How <em>it works</em>
      </h2>
      <ol>
        {steps.map(([name, line]) => (
          <li key={name}>
            <h3 className="display">{name}</h3>
            <p>{line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
