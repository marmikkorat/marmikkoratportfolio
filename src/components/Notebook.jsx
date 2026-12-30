import { useState } from "react";
import { experience, projects } from "../data/portfolioData";

// A small notebook that answers questions from the site's own data. The code
// shown is the pandas that would give the same result; the numbers are
// calculated here, so they stay right when the data changes.

const monthNumber = (text) => {
  const [year, month] = text.split("-").map(Number);
  return year * 12 + month - 1;
};

const now = new Date();
const thisMonth = now.getFullYear() * 12 + now.getMonth();

const months = experience.map((job) => ({
  label: job.role,
  value: (job.end ? monthNumber(job.end) : thisMonth) - monthNumber(job.start) + 1
}));

const capacity = experience
  .filter((job) => job.line)
  .map((job) => ({ label: job.role, value: job.line.gw }));

const toolCounts = new Map();
projects.forEach((project) =>
  project.tech.forEach((tool) => toolCounts.set(tool, (toolCounts.get(tool) ?? 0) + 1))
);
const tools = [...toolCounts]
  .map(([label, value]) => ({ label, value }))
  .sort((a, b) => b.value - a.value);

// Code is a list of [kind, text] pairs; the kind picks the colour.
const queries = [
  {
    name: "Tools I use",
    code: [
      ["name", "projects"], ["", "."], ["call", "explode"], ["", "("], ["text", '"tech"'], ["", ")"],
      ["", "\n  ["], ["text", '"tech"'], ["", "]."], ["call", "value_counts"], ["", "()"]
    ],
    rows: tools,
    unit: "projects using each tool"
  },
  {
    name: "Time in each role",
    code: [
      ["name", "career"], ["", "."], ["call", "set_index"], ["", "("], ["text", '"role"'], ["", ")"],
      ["", "\n  ["], ["text", '"months"'], ["", "]"]
    ],
    rows: months,
    unit: "months"
  },
  {
    name: "Line capacity",
    code: [
      ["name", "career"], ["", "."], ["call", "set_index"], ["", "("], ["text", '"role"'], ["", ")"],
      ["", "\n  ["], ["text", '"line_gw"'], ["", "]."], ["call", "dropna"], ["", "()"]
    ],
    rows: capacity,
    unit: "gigawatts per line"
  }
];

function Notebook() {
  const [selected, setSelected] = useState(0);
  const query = queries[selected];
  const largest = Math.max(...query.rows.map((row) => row.value));

  return (
    <div className="notebook">
      <div className="notebook-tabs" role="group" aria-label="Choose a query">
        {queries.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <pre className="notebook-code"><code>
        {query.code.map(([kind, text], index) => (
          <span className={kind ? `code-${kind}` : undefined} key={index}>{text}</span>
        ))}
      </code></pre>

      <div className="notebook-output" aria-live="polite">
        <table key={selected}>
          <caption>{query.unit}</caption>
          <tbody>
            {query.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td className="notebook-bar">
                  <span style={{ width: `${(row.value / largest) * 100}%` }} />
                </td>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Notebook;
