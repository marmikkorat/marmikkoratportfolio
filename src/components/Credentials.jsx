import { awards, awardNote, certifications, education, skills } from "../data/portfolioData";

function Credentials({ onEnlarge }) {
  return (
    <section className="section wrap" id="credentials">
      <h2>Awards, certificates and training</h2>

      <div className="awards">
        {awards.map((award) => (
          <article key={award.title}>
            <button
              type="button"
              className="shot award-shot"
              onClick={() => onEnlarge({ src: award.image, alt: award.title })}
            >
              <img src={award.thumb} alt={`${award.title}, ${award.date}`} loading="lazy" />
            </button>
            <h3>{award.title}, {award.date}</h3>
            <p>{award.detail}</p>
          </article>
        ))}
      </div>

      <p className="award-note">{awardNote}</p>

      <div className="records">
        <div>
          <h3>Certificates</h3>
          <ul className="record-list">
            {certifications.map((cert) => (
              <li key={cert.title}>
                <button
                  type="button"
                  className="shot cert-shot"
                  aria-label={`View certificate: ${cert.title}`}
                  onClick={() => onEnlarge({ src: cert.image, alt: `Certificate: ${cert.title}` })}
                >
                  <img src={cert.image} alt="" loading="lazy" />
                </button>
                <div>
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}</p>
                  <p>{cert.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Education</h3>
          <ul className="record-list">
            {education.map((item) => (
              <li key={item.title}>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.place}</p>
                  <p>{item.period}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="skills">
        {skills.map((group) => (
          <div key={group.title}>
            <dt>{group.title}</dt>
            {group.items.map((item) => <dd key={item}>{item}</dd>)}
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Credentials;
