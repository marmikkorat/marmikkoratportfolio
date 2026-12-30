import { projects } from "../data/portfolioData";

function Projects({ onEnlarge }) {
  return (
    <section className="section wrap" id="projects">
      <h2>Projects</h2>
      <p className="section-intro">Three dashboards for solar module production. Select a screenshot to enlarge it.</p>

      {projects.map((project) => (
        <article
          className={project.images.length > 1 ? "project" : "project project-single"}
          key={project.title}
        >
          <div className="project-text">
            <div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tags" aria-label="Built with">
                {project.tech.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">Open live demo</a>
              )}
            </div>

            <ul className="points">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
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
    </section>
  );
}

export default Projects;
