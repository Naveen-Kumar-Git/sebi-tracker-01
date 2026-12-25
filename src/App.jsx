import { useState, useEffect } from "react";

const SUBJECTS = {
  "General Awareness": [
    ["Start here", ["SEBI and securities market", "RBI and banking awareness", "Financial current affairs", "Economy and Economic Survey", "Union Budget"]],
    ["Then cover", ["Primary and secondary markets", "Mutual funds, securities, derivatives", "Depositories and settlement", "Regulatory bodies and institutions", "National and international current affairs"]],
  ],
  "Quant": [
    ["Must prepare", ["Data interpretation", "Simplification and approximation", "Number series", "Percentage", "Ratio and proportion", "Average", "Quadratic equations"]],
    ["Important", ["Profit and loss", "Simple and compound interest", "Time and work", "Speed, time and distance", "Mixture and alligation", "Ages", "Number system"]],
    ["Additional", ["Probability", "Permutation and combination", "Partnership", "Pipes and cisterns", "Mensuration", "Data sufficiency"]],
  ],
  "Reasoning": [
    ["In priority order", ["Inequality and syllogism", "Blood relations and direction", "Coding-decoding", "Order and ranking", "Linear and circular seating", "Floor and box puzzles", "Month and scheduling puzzles", "Alphanumeric series", "Input-output", "Data sufficiency and critical reasoning"]],
  ],
  "English": [
    ["In priority order", ["Reading comprehension", "Subject-verb agreement", "Tenses", "Error detection", "Cloze test", "Fill in the blanks", "Para jumbles", "Prepositions and articles", "Vocabulary", "Sentence improvement", "Idioms and phrases", "One-word substitution"]],
  ],
};

const PAPERS = [
  { name: "Paper 1: General aptitude", facts: "80 questions, 100 marks, 60 minutes", note: "Minimum 30%. Four subjects of 20 questions and 25 marks each." },
  { name: "Paper 2: Information technology", facts: "50 questions, 100 marks, 40 minutes", note: "Minimum 40%. Negative marking of one quarter of the question's marks." },
];

const CSS = `
:root{--bg:#eef2f7;--card:#fff;--ink:#14213d;--mute:#53607a;--line:#cfd8e6;--accent:#0b7a75;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--bg:#0f1728;--card:#18233a;--ink:#e8eefa;--mute:#a3b0c9;--line:#2d3b59;--accent:#4fd1c5;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:Georgia,serif;line-height:1.5}
main{max-width:820px;margin:auto;padding:32px 20px}
h1{font-size:clamp(2rem,6vw,3.2rem);line-height:1.1;margin:0 0 8px}
p{color:var(--mute);margin:4px 0}
.papers{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;margin:24px 0}
.paper{border-top:4px solid var(--accent);background:var(--card);padding:16px}
.paper h2{font-size:1.1rem;margin:0}
.tabs{display:flex;flex-wrap:wrap;gap:8px;margin:28px 0 12px}
button{font:inherit;cursor:pointer;padding:8px 14px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--ink)}
button[aria-pressed="true"]{background:var(--accent);border-color:var(--accent);color:var(--bg)}
button:focus-visible,input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
progress{width:100%;accent-color:var(--accent)}
h3{margin:24px 0 8px}
label{display:flex;gap:12px;align-items:center;background:var(--card);border-bottom:1px solid var(--line);padding:12px}
input{width:18px;height:18px;accent-color:var(--accent)}
.done span{text-decoration:line-through;color:var(--mute)}
`;

export default function App() {
  const [tab, setTab] = useState("General Awareness");
  const [done, setDone] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sebi-done")) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("sebi-done", JSON.stringify(done));
    } catch {}
  }, [done]);

  const keys = SUBJECTS[tab].flatMap(([, list]) => list.map((t) => `${tab}:${t}`));
  const count = keys.filter((k) => done[k]).length;

  return (
    <main>
      <style>{CSS}</style>
      <h1>SEBI Grade A Phase 1 study tracker</h1>
      <p>IT stream. You need 40% overall to clear Phase 1.</p>

      <div className="papers">
        {PAPERS.map((p) => (
          <section className="paper" key={p.name}>
            <h2>{p.name}</h2>
            <p>{p.facts}</p>
            <p>{p.note}</p>
          </section>
        ))}
      </div>

      <nav className="tabs">
        {Object.keys(SUBJECTS).map((s) => (
          <button key={s} aria-pressed={s === tab} onClick={() => setTab(s)}>
            {s}
          </button>
        ))}
      </nav>

      <p>{count} of {keys.length} topics done</p>
      <progress value={count} max={keys.length} />

      {SUBJECTS[tab].map(([group, list]) => (
        <section key={group}>
          <h3>{group}</h3>
          {list.map((t) => {
            const k = `${tab}:${t}`;
            return (
              <label key={k} className={done[k] ? "done" : ""}>
                <input
                  type="checkbox"
                  checked={!!done[k]}
                  onChange={() => setDone({ ...done, [k]: !done[k] })}
                />
                <span>{t}</span>
              </label>
            );
          })}
        </section>
      ))}
    </main>
  );
}
