import { projects } from "../data/portfolioData";

function Dashboards({ onEnlarge }) {
  return (
    <section className="section dashboards" id="dashboards">
      <div className="wrap">
        <h2>Dashboards I built to track production</h2>
        <p className="section-intro">Select a screenshot to see it full size.</p>

        {projects.map((project) => (
          <article className="project" key={project.title}>
            <div className="project-text">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul>
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <p className="project-tech">Built with {project.tech.join(", ")}</p>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">Open live demo</a>
              )}
            </div>

            <div className="project-shots">
              {project.images.map((image) => {
                const alt = `${project.title}: ${image.caption}`;
                return (
                  <figure key={image.src}>
                    <button type="button" className="shot" onClick={() => onEnlarge({ src: image.src, alt })}>
                      <img src={image.src} alt={alt} width={image.width} height={image.height} loading="lazy" />
                    </button>
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Dashboards;
