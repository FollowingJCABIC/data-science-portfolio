import { Link } from "../lib/router.jsx";
import PageMeta from "../components/PageMeta.jsx";
import { PORTFOLIO_PROFILE } from "../content/portfolioProfile.js";
import { trackPortfolioEvent } from "../lib/portfolioAnalytics.js";

const HIGHER_EDUCATION_EXPERIENCE = [
  {
    period: "2013–2020",
    place: "University of North Texas",
    role: "Calculus instructor, recitation instructor, and tutor",
    description:
      "I taught full mathematics courses, led review and recitation sections, and supported students in the university tutoring center.",
  },
  {
    period: "2020",
    place: "University of North Texas",
    role: "Ph.D. in Mathematics",
    description:
      "My doctoral work in set theory required sustained proof writing, close reading, seminar communication, and explaining technical arguments precisely.",
  },
];

const SCHOOL_EXPERIENCE = [
  {
    period: "2024–Present",
    place: "Los Angeles Unified School District",
    role: "Substitute teacher",
    description:
      "I have covered middle- and high-school courses across the district, primarily mathematics. This includes a Canoga Park High School assignment from April through June 2024.",
  },
  {
    period: "2025",
    place: "Northridge Middle School",
    role: "Mathematics and computer science teacher",
    description:
      "I taught Pre-Algebra and computer science using Common Core expectations and Illustrative Mathematics materials.",
  },
  {
    period: "2022–2024",
    place: "PrepNow",
    role: "Remote tutor",
    description:
      "I tutored mathematics, statistics, programming fundamentals, web development, and SAT/ACT preparation for students with different goals and levels of preparation.",
  },
  {
    period: "2023",
    place: "Mathnasium, Lake Forest/Woodbridge",
    role: "Lead instructor",
    description:
      "I led small groups through personalized learning plans and provided deeper mathematical support when students needed it.",
  },
];

const COLLEGE_COURSES = [
  "College algebra and quantitative reasoning",
  "Precalculus and trigonometry",
  "Calculus sequence",
  "Introductory statistics",
  "Discrete mathematics and introduction to proof",
  "Set theory and mathematical logic",
];

const SECONDARY_COURSES = [
  "Pre-Algebra and Algebra I",
  "Geometry and Algebra II",
  "Precalculus and calculus",
  "Statistics",
  "SAT and ACT mathematics",
  "Introductory computer science",
];

export default function Teaching() {
  return (
    <div className="teaching-page academic-page">
      <PageMeta
        title="Teaching & Higher Education | Jose Gabriel Chavez"
        description="Jose Gabriel Chavez's teaching profile: university calculus, secondary mathematics, tutoring, course preparation, and a classroom philosophy grounded in clarity."
        canonical="https://website-react-fbd.vercel.app/teaching"
      />

      <header className="academic-hero teaching-portfolio-hero">
        <p className="portfolio-eyebrow">Teaching &amp; Higher Education</p>
        <h1>Helping students move from procedures to mathematical understanding</h1>
        <p>
          My background in mathematical research shapes the depth of what I can
          teach, but my goal in the classroom is clarity. I want students to understand
          what a method is doing, why it works, how it connects to earlier ideas, and
          how to recognize when it applies.
        </p>
        <p>
          I am interested in college, university, and community-college teaching, as
          well as secondary mathematics positions where strong subject knowledge and
          patient explanation are central to the work.
        </p>
        <div className="academic-hero-actions">
          <a
            className="portfolio-button portfolio-button-primary"
            href={PORTFOLIO_PROFILE.resumeUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackPortfolioEvent("resume_opened", { source: "teaching-hero", linkType: "resume" })}
          >
            View professional résumé
          </a>
          <a
            className="portfolio-button"
            href={`mailto:${PORTFOLIO_PROFILE.email}?subject=Teaching%20opportunity`}
            onClick={() => trackPortfolioEvent("contact_opened", { source: "teaching-hero", linkType: "email" })}
          >
            Email Jose
          </a>
        </div>
      </header>

      <section className="teaching-at-a-glance" aria-label="Teaching background at a glance">
        <div><strong>Ph.D.</strong><span>Mathematics, University of North Texas</span></div>
        <div><strong>7 years</strong><span>University teaching, recitation, and tutoring</span></div>
        <div><strong>Current</strong><span>LAUSD middle- and high-school classrooms</span></div>
        <div><strong>English / Spanish</strong><span>Bilingual communication</span></div>
      </section>

      <section className="academic-section teaching-philosophy" aria-labelledby="teaching-philosophy-title">
        <header>
          <p className="portfolio-eyebrow">Teaching profile</p>
          <h2 id="teaching-philosophy-title">Clarity without lowering the intellectual level</h2>
        </header>
        <div>
          <p>
            Students often meet mathematics as a sequence of rules. I try to make the
            structure visible: what problem a definition solves, why a procedure is
            valid, what changes when an assumption changes, and how a new idea connects
            to something the student already knows.
          </p>
          <p>
            Different preparation calls for different entry points, not different
            expectations about who can learn. Worked examples, questions, diagrams,
            short checks for understanding, and opportunities to explain reasoning all
            help me see where a student’s understanding is solid and where it needs
            another route.
          </p>
        </div>
      </section>

      <section className="academic-section" id="higher-education" aria-labelledby="higher-education-title">
        <header>
          <p className="portfolio-eyebrow">College and university teaching</p>
          <h2 id="higher-education-title">University experience built around calculus, review, and individual support</h2>
        </header>
        <div className="academic-timeline">
          {HIGHER_EDUCATION_EXPERIENCE.map((item) => (
            <article key={`${item.place}-${item.role}`}>
              <span>{item.period}</span>
              <div>
                <p>{item.place}</p>
                <h3>{item.role}</h3>
                <small>{item.description}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="academic-section teaching-course-section" aria-labelledby="teaching-courses-title">
        <header>
          <p className="portfolio-eyebrow">Course preparation</p>
          <h2 id="teaching-courses-title">A broad path from foundational mathematics to proof-based work</h2>
        </header>
        <div className="teaching-course-columns">
          <div>
            <h3>College and university</h3>
            <ul>{COLLEGE_COURSES.map((course) => <li key={course}>{course}</li>)}</ul>
          </div>
          <div>
            <h3>Secondary mathematics and computing</h3>
            <ul>{SECONDARY_COURSES.map((course) => <li key={course}>{course}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="academic-section" id="secondary" aria-labelledby="secondary-title">
        <header>
          <p className="portfolio-eyebrow">Secondary mathematics &amp; tutoring</p>
          <h2 id="secondary-title">Classroom experience across different ages, settings, and levels of preparation</h2>
        </header>
        <div className="academic-timeline">
          {SCHOOL_EXPERIENCE.map((item) => (
            <article key={`${item.place}-${item.role}`}>
              <span>{item.period}</span>
              <div>
                <p>{item.place}</p>
                <h3>{item.role}</h3>
                <small>{item.description}</small>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="academic-section teaching-evidence" id="materials" aria-labelledby="teaching-evidence-title">
        <header>
          <p className="portfolio-eyebrow">Teaching and explanatory work</p>
          <h2 id="teaching-evidence-title">Examples of how I organize and explain difficult material</h2>
        </header>
        <div>
          <Link to="/mathematics">
            <span>Mathematics projects</span>
            <strong>Practice systems, graduate-level notes, and teaching tools</strong>
          </Link>
          <Link to="/data-science/learning-analytics">
            <span>Learning analytics</span>
            <strong>An educational decision-support project with explicit limits</strong>
          </Link>
          <Link to="/tutoring">
            <span>Student support</span>
            <strong>Subjects, session structure, and tutoring approach</strong>
          </Link>
        </div>
      </section>

      <section className="academic-contact-band">
        <div>
          <p className="portfolio-eyebrow">Teaching opportunities</p>
          <h2>For college, university, community-college, or secondary mathematics roles</h2>
        </div>
        <a
          href={`mailto:${PORTFOLIO_PROFILE.email}?subject=Teaching%20opportunity`}
          onClick={() => trackPortfolioEvent("contact_opened", { source: "teaching-contact-band", linkType: "email" })}
        >
          {PORTFOLIO_PROFILE.email}
        </a>
      </section>
    </div>
  );
}
