import { profile } from "../data/portfolioData";

function Contact() {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <h2>Have a production line that needs better numbers? Get in touch.</h2>

        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>

        <ul className="contact-links">
          <li><a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={profile.resume} target="_blank" rel="noreferrer">Resume (PDF)</a></li>
        </ul>

        <p className="copyright">© {new Date().getFullYear()} {profile.name}, {profile.location}</p>
      </div>
    </footer>
  );
}

export default Contact;
