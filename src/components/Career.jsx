import { experience } from "../data/portfolioData";

const largest = Math.max(...experience.map((job) => job.line?.gw ?? 0));

function Career() {
  return (
    <section className="section wrap" id="career">
      <h2>From trainee to manager, line by line</h2>
      <p className="section-intro">Bars show the capacity of the line I worked on in each role.</p>

      <ol className="jobs">
        {experience.map((job) => (
          <li className="job" id={job.id} key={job.id}>
            <div className="job-head">
              <h3>{job.role}</h3>
              <p>{job.company}<br />{job.period}</p>
            </div>

            <div className="job-body">
              {job.line && (
                <div className="capacity">
                  <div className="capacity-bar" style={{ width: `${(job.line.gw / largest) * 100}%` }} />
                  <p><strong>{job.line.label}</strong> {job.line.note}</p>
                </div>
              )}

              <ul>
                {job.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export default Career;
