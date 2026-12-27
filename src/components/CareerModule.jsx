import { useState } from "react";
import { experience } from "../data/portfolioData";

// A 144 half-cell module: 24 columns of 6 cells, split in the middle like the
// real thing. Each cell is one month, running down each column, so two columns
// make a year and the whole module holds twelve years.
const COLUMNS = 24;
const ROWS = 6;
const CELL_W = 40;
const CELL_H = 78;
const GAP = 3;
const MIDDLE = 12;
const EDGE = 12;
const CHAMFER = 7;

const WIDTH = EDGE * 2 + COLUMNS * (CELL_W + GAP) - GAP + MIDDLE;
const HEIGHT = EDGE * 2 + ROWS * (CELL_H + GAP) - GAP;

const monthNumber = (text) => {
  const [year, month] = text.split("-").map(Number);
  return year * 12 + month - 1;
};

const now = new Date();
const thisMonth = now.getFullYear() * 12 + now.getMonth();
const firstMonth = Math.min(...experience.map((job) => monthNumber(job.start)));

const jobs = experience.map((job, order) => {
  const from = monthNumber(job.start) - firstMonth;
  const to = (job.end ? monthNumber(job.end) : thisMonth) - firstMonth;
  return { ...job, from, to, months: to - from + 1, tone: order % 2 ? "cell cell-alt" : "cell" };
});

const cellX = (column) =>
  EDGE + column * (CELL_W + GAP) + (column >= COLUMNS / 2 ? MIDDLE : 0);

// Half-cut cells keep the rounded corners of the wafer on one long side only.
const cellPath = (column, row) => {
  const x = cellX(column);
  const y = EDGE + row * (CELL_H + GAP);
  const r = x + CELL_W;
  const b = y + CELL_H;
  const c = CHAMFER;
  return column % 2 === 0
    ? `M${x + c} ${y}H${r}V${b}H${x + c}L${x} ${b - c}V${y + c}Z`
    : `M${x} ${y}H${r - c}L${r} ${y + c}V${b - c}L${r - c} ${b}H${x}Z`;
};

const cells = Array.from({ length: COLUMNS * ROWS }, (_, index) => ({
  index,
  path: cellPath(Math.floor(index / ROWS), index % ROWS),
  job: jobs.find((job) => index >= job.from && index <= job.to)
}));

const filled = cells.filter((cell) => cell.job).length;
const firstYear = Math.floor(firstMonth / 12);

// Thin silver busbars across every row.
const busbars = Array.from({ length: ROWS * 5 }, (_, i) => {
  const row = Math.floor(i / 5);
  return EDGE + row * (CELL_H + GAP) + ((i % 5) + 0.5) * (CELL_H / 5);
});

function CareerModule() {
  const [selectedId, setSelectedId] = useState(experience[0].id);
  const selected = jobs.find((job) => job.id === selectedId);

  return (
    <section className="module-band" aria-labelledby="module-title">
      <div className="wrap">
        <div className="module-head">
          <h2 id="module-title">My career as a 144-cell module</h2>
          <p>One cell is one month. {filled} are filled so far. Choose a role to light its cells.</p>
        </div>

        <svg
          className="module"
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={`${selected.role} at ${selected.company}: ${selected.months} of ${filled} months`}
        >
          <rect className="module-sheet" width={WIDTH} height={HEIGHT} />

          {cells.map(({ index, path, job }) => (
            <path
              key={index}
              d={path}
              className={!job ? "cell cell-empty" : job.id === selectedId ? "cell cell-lit" : job.tone}
              style={{ "--order": index }}
              onClick={job ? () => setSelectedId(job.id) : undefined}
            />
          ))}

          <g className="busbars">
            {busbars.map((y) => (
              <path key={y} d={`M${EDGE} ${y}H${cellX(11) + CELL_W}M${cellX(12)} ${y}H${WIDTH - EDGE}`} />
            ))}
          </g>
        </svg>

        <div className="module-years" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i}>Aug {firstYear + i * 2}</span>
          ))}
        </div>

        <div className="module-panel">
          <div className="roles" role="group" aria-label="Roles">
            {[...jobs].reverse().map((job) => (
              <button
                type="button"
                key={job.id}
                aria-pressed={job.id === selectedId}
                onClick={() => setSelectedId(job.id)}
              >
                {job.role}
              </button>
            ))}
          </div>

          <div className="module-detail" aria-live="polite">
            <p className="module-summary">{selected.summary}</p>
            <p>
              {selected.company}, {selected.period}. {selected.months} months.{" "}
              <a href={`#${selected.id}`}>Read more about this role</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CareerModule;
