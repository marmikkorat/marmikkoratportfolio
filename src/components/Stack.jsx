import { skills } from "../data/portfolioData";

function Stack() {
  return (
    <section className="section wrap" id="stack">
      <h2>Stack and skills</h2>

      <dl className="stack">
        {skills.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            <dd>
              <ul className="tags">
                {group.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Stack;
