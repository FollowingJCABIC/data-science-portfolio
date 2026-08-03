import { trackPortfolioEvent } from "../lib/portfolioAnalytics.js";

const TUTORING_EMAIL = "jose.gj.chavez@gmail.com";
const TUTORING_MAILTO = `mailto:${TUTORING_EMAIL}?subject=${encodeURIComponent("Tutoring inquiry")}`;
const HEADSHOT_URL = "/images/jose-g-chavez-headshot.png";

const TUTORING_TRACKS = [
  {
    label: "Math",
    title: "Math tutoring from fundamentals to advanced work",
    description:
      "Algebra, geometry, precalculus, calculus, statistics, proof writing, and test prep taught by a Mathematics PhD who can explain both the shortcut and the reason it works.",
    skills: ["algebra", "calculus", "statistics", "proofs", "test prep"],
  },
  {
    label: "Programming",
    title: "Basic programming without panic",
    description:
      "Beginner-friendly help with Python, JavaScript basics, SQL, debugging, functions, loops, data structures, and turning class assignments into understandable steps.",
    skills: ["Python", "JavaScript basics", "SQL", "debugging", "homework support"],
  },
  {
    label: "Data",
    title: "Data analysis students can actually explain",
    description:
      "Support with spreadsheets, Python/pandas, charts, cleaning data, basic statistics, project writeups, and explaining results clearly enough for class, work, or a portfolio.",
    skills: ["spreadsheets", "pandas", "visualization", "statistics", "project help"],
  },
];

const KID_STRENGTHS = [
  {
    label: "Calm",
    title: "I lower the pressure",
    description:
      "Kids often know more than they can show when they feel rushed or embarrassed. I slow the room down, make mistakes usable, and help them try again without shame.",
  },
  {
    label: "Clear",
    title: "I translate hard ideas",
    description:
      "I can move from advanced math language to kid-friendly examples, diagrams, patterns, and step-by-step routines that make the next problem feel possible.",
  },
  {
    label: "Encouraging",
    title: "I build confidence and stamina",
    description:
      "I am especially good with students who feel behind, anxious, distracted, or convinced they are bad at math. The goal is skill plus confidence.",
  },
];

const SUBJECTS = [
  "Pre-algebra, algebra, and geometry",
  "Trigonometry and precalculus",
  "Calculus and college mathematics",
  "Statistics and data literacy",
  "SAT, ACT, GRE, and placement-test math",
  "Python, SQL, and programming fundamentals",
  "JavaScript basics and beginner debugging",
  "Spreadsheets, pandas, charts, and project writeups",
  "Proof writing and advanced undergraduate support",
  "Study planning for students rebuilding confidence",
];

const SESSION_STYLES = [
  {
    label: "Clarify",
    title: "Find the actual obstacle",
    description:
      "Sessions begin by locating the specific gap: notation, prerequisite skill, problem setup, test strategy, attention, or confidence.",
  },
  {
    label: "Practice",
    title: "Work problems together",
    description:
      "Students see full worked examples, then practice with feedback so the method becomes repeatable instead of mysterious.",
  },
  {
    label: "Transfer",
    title: "Build independence",
    description:
      "The goal is not just tonight's homework. The goal is a student who can recognize structure and start the next problem.",
  },
];

const AUDIENCES = [
  {
    title: "Middle and high school students",
    description:
      "Algebra, geometry, precalculus, calculus readiness, homework support, and test preparation with a patient teacher who works well with kids.",
  },
  {
    title: "College and returning learners",
    description: "Calculus, statistics, proof-based courses, placement review, and rebuilding rusty fundamentals.",
  },
  {
    title: "Technical learners",
    description:
      "Python, SQL, spreadsheet work, data-analysis basics, mathematical modeling, and clear explanations for technical projects.",
  },
];

export default function Tutoring() {
  return (
    <div className="projects-page tutoring-page">
      <section className="projects-hero tutoring-hero">
        <div className="tutoring-hero-copy">
          <p className="eyebrow">Tutoring</p>
          <h1>Math, programming, and data tutoring with PhD depth.</h1>
          <p className="lead">
            I help students turn confusing technical work into usable steps: math from algebra through calculus,
            beginner programming, SQL, spreadsheets, Python, statistics, and data-analysis projects. I am especially
            strong with kids who need patience, encouragement, and a clear adult voice in the room.
          </p>
          <div className="projects-hero-meta" aria-label="Tutoring summary">
            <span>Math PhD</span>
            <span>Great with kids</span>
            <span>Programming basics</span>
            <span>Data analysis</span>
            <span>Patient teaching</span>
          </div>
          <div className="project-actions tutoring-hero-actions">
            <a
              className="pill project-action primary"
              href={TUTORING_MAILTO}
              onClick={() => trackPortfolioEvent("contact_opened", { source: "tutoring-hero", linkType: "email" })}
            >
              Request Tutoring
            </a>
            <a
              className="pill project-action"
              href="/Jose_G_Chavez_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              onClick={() => trackPortfolioEvent("resume_opened", { source: "tutoring-hero", linkType: "resume" })}
            >
              View Background
            </a>
          </div>
        </div>

        <figure className="tutoring-portrait">
          <img src={HEADSHOT_URL} alt="Jose Gabriel Chavez" />
        </figure>
      </section>

      <section className="project-section" aria-labelledby="tutoring-tracks-heading">
        <div className="project-section-heading">
          <p className="eyebrow">What I Tutor</p>
          <h2 id="tutoring-tracks-heading">Three ways I can help students move faster.</h2>
          <p className="muted">
            The strongest offer is the combination: deep math, practical programming support, and data-analysis
            communication. I can help with the assignment in front of the student while also building the underlying
            skill.
          </p>
        </div>

        <div className="project-signal-grid">
          {TUTORING_TRACKS.map((track) => (
            <article key={track.label} className="project-signal-card tutoring-track-card">
              <p className="chip">{track.label}</p>
              <h3>{track.title}</h3>
              <p>{track.description}</p>
              <div className="tutoring-skill-row" aria-label={`${track.label} skills`}>
                {track.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section" aria-labelledby="kids-heading">
        <div className="project-section-heading">
          <p className="eyebrow">Working With Kids</p>
          <h2 id="kids-heading">Patient, warm, and good at getting kids unstuck.</h2>
          <p className="muted">
            My tutoring style is built for students who need more than answers. Kids need someone who can notice when
            they are lost, protect their confidence, and turn frustration into a next step.
          </p>
        </div>

        <div className="project-signal-grid">
          {KID_STRENGTHS.map((strength) => (
            <article key={strength.label} className="project-signal-card">
              <p className="chip">{strength.label}</p>
              <h3>{strength.title}</h3>
              <p>{strength.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section" aria-labelledby="tutoring-subjects-heading">
        <div className="project-section-heading">
          <p className="eyebrow">Subjects</p>
          <h2 id="tutoring-subjects-heading">Where I can help.</h2>
          <p className="muted">
            Tutoring is strongest when it connects immediate assignments to the underlying ideas, so the student leaves
            with a method they can reuse.
          </p>
        </div>

        <div className="tutoring-subject-grid">
          {SUBJECTS.map((subject) => (
            <div key={subject} className="tutoring-subject">
              {subject}
            </div>
          ))}
        </div>
      </section>

      <section className="project-section" aria-labelledby="tutoring-audience-heading">
        <div className="project-section-heading">
          <p className="eyebrow">Students</p>
          <h2 id="tutoring-audience-heading">Who tutoring is for.</h2>
        </div>

        <div className="project-signal-grid">
          {AUDIENCES.map((audience) => (
            <article key={audience.title} className="project-signal-card">
              <p className="chip">Good fit</p>
              <h3>{audience.title}</h3>
              <p>{audience.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-section" aria-labelledby="tutoring-method-heading">
        <div className="project-section-heading">
          <p className="eyebrow">Method</p>
          <h2 id="tutoring-method-heading">How sessions work.</h2>
        </div>

        <div className="project-signal-grid">
          {SESSION_STYLES.map((style) => (
            <article key={style.label} className="project-signal-card">
              <p className="chip">{style.label}</p>
              <h3>{style.title}</h3>
              <p>{style.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="project-signal-panel tutoring-cta-panel">
        <div className="project-section-heading">
          <p className="eyebrow">Start</p>
          <h2>Send the course, assignment, dataset, or test you are working on.</h2>
          <p className="muted">
            A useful first message includes the class, current topic, assignment prompt or dataset, deadline or test
            date, and what has felt hardest so far.
          </p>
        </div>

        <div className="project-actions">
          <a className="pill project-action primary" href={TUTORING_MAILTO}>
            Email {TUTORING_EMAIL}
          </a>
        </div>
      </section>
    </div>
  );
}
