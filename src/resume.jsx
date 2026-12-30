// Print version of the resume, built from the same data as the site.
// After changing the data, open /resume.html, print it to PDF (A4) and save it
// as public/marmik-korat-resume.pdf.

import ReactDOM from "react-dom/client";
import { profile, experience, awards, awardNote, certifications, education, skills } from "./data/portfolioData";

// Static fonts, so the PDF embeds them as normal selectable text.
import "@fontsource/archivo/400.css";
import "@fontsource/archivo/700.css";
import "./resume.css";

function Resume() {
  return (
    <main>
      <header>
        <h1>{profile.name}</h1>
        <p>{profile.title}</p>
        <p className="contact">
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={profile.linkedin}>{profile.linkedin.replace("https://www.", "")}</a>
        </p>
      </header>

      <p className="intro">{profile.resumeIntro}</p>

      <h2>Experience</h2>
      {experience.map((job) => (
        <article key={job.id}>
          <h3>{job.role}, {job.company} <span>{job.period}</span></h3>
          <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </article>
      ))}

      <h2>Awards</h2>
      <ul>
        {awards.map((award) => (
          <li key={award.title}><strong>{award.title}, {award.date}.</strong> {award.detail}</li>
        ))}
        <li>{awardNote}</li>
      </ul>

      <h2>Certificates</h2>
      <ul>
        {certifications.map((cert) => (
          <li key={cert.title}><strong>{cert.title}</strong>, {cert.date}. {cert.issuer}.</li>
        ))}
      </ul>

      <h2>Education</h2>
      <ul>
        {education.map((item) => (
          <li key={item.title}><strong>{item.title}</strong>, {item.period}. {item.place}.</li>
        ))}
      </ul>

      <h2>Skills</h2>
      {skills.map((group) => (
        <p key={group.title}><strong>{group.title}:</strong> {group.items.join(", ")}</p>
      ))}
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<Resume />);
