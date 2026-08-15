// A component in Next.js's App Router is just a function that returns
// JSX. There's no separate template file, no class, no "controller" —
// the function *is* the component. This one takes no props (nothing in
// the parentheses), because it always renders the same static content.
export default function TerminalCard() {
  return (
    <div className="terminal">
      <div className="terminal__bar" aria-hidden="true">
        <span className="terminal__dot" />
        <span className="terminal__dot" />
        <span className="terminal__dot" />
      </div>
      <div className="terminal__line">
        <span className="terminal__key">const</span> developer = {"{"}
      </div>
      <div className="terminal__line">  name: <span className="terminal__string">&quot;Your Name&quot;</span>,</div>
      <div className="terminal__line">  role: <span className="terminal__string">&quot;Full Stack Developer (in progress)&quot;</span>,</div>
      <div className="terminal__line">  learning: <span className="terminal__key">true</span>,</div>
      <div className="terminal__line">  startedBuilding: <span className="terminal__string">&quot;2026&quot;</span>,</div>
      <div className="terminal__line">{"}"};</div>
    </div>
  );
}
