import { experience } from "../data/portfolioData";

function Experience() {
  return (
    <section className="band" id="experience">
      <div className="section wrap">
        <h2>Experience</h2>
        <p className="section-intro">I know what a dashboard has to answer because I run the lines it reports on.</p>

        <ol className="history">
          {experience.map((job) => (
            <li className={job.end ? "job" : "job job-current"} key={job.id}>
              <div className="job-head">
                <h3>{job.role}</h3>
                <p>{job.company}</p>
                <p>{job.period}</p>
                {job.line && <p className="job-line">{job.line.label} {job.line.note}</p>}
              </div>

              <ul className="points">
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
