import type { ResumeData, TimelineEntry } from "./types";
import "./Resume.css";

interface TimelineProps {
  heading: string;
  entries: TimelineEntry[];
}

function Timeline({ heading, entries }: TimelineProps) {
  return (
    <section className="resume-section">
      <h2>{heading}</h2>
      {entries.map((entry) => (
        <article className="resume-row resume-entry" key={`${entry.title}-${entry.start}`}>
          <p className="resume-period">
            {entry.start} — {entry.end}
          </p>
          <div>
            <h3>{entry.title}</h3>
            <p className="resume-description">{entry.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function Resume({ data }: { data: ResumeData }) {
  const { name, title, contact, profile, education, employment, skills } = data;

  return (
    <main className="resume">
      <header>
        <h1>
          {name}, {title}
        </h1>
        <p>
          {contact.address}, {contact.email}, {contact.phone}
        </p>
      </header>

      <section className="resume-section resume-row">
        <h2>Profile</h2>
        <p>{profile}</p>
      </section>

      <Timeline heading="Education" entries={education} />
      <Timeline heading="Employment" entries={employment} />

      <section className="resume-section resume-row">
        <h2>Skills</h2>
        <ul className="resume-skills">
          {skills.map((skill) => (
            <li key={skill.name}>
              <h3>{skill.name}</h3>
              <span className="resume-level">{skill.level}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
