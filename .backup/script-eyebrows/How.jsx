const STEPS = [
  ['Share requirements', 'Fill in the form below with what you need, the plan you want and your timeline.'],
  ['We talk', 'We get back to you, ask questions and agree on scope and a quote.'],
  ['We build', 'You get preview links along the way and tell us what to change.'],
  ['Launch', 'We put it live on your domain and stay around for fixes.'],
];

export default function How() {
  return (
    <section id="how" className="how">
      <div className="wrap">
        <p className="script reveal text-[2rem] text-merino">How we work</p>
        <h2 className="ind reveal">From Idea To Live</h2>
        <div className="timeline">
          {STEPS.map(([title, text], i) => (
            <div className="step reveal" key={title}><b>Step 0{i + 1}</b><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
