
import React from "react";
import "./App.css";

import passportPhoto from "./image.png";
import logo from "./logo.png";
import aboutPhoto from "./img2.png";
import gdgImage from "./gdg.png";
import extImage from "./ext.png";

import mongoCertificate from "./mongo.png";
import snowCertificate from "./snow.png";
import genaiCertificate from "./genai.png";

const sections = [
  "Projects",
  "Internships & Experience",
  "Hackathons",
  "Certifications",
  "Achievements",
  "Skills",
  "Education",
  "Contact",
];

const getId = (name) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");

const agents = [
  "AI Image Generator Agent",
  "AI tutor",
  "AI Short Film Maker Agent",
];

const completedProjects = [
  {
    name: "Daily Planner",
    description:
      "A productivity project designed to help organize daily tasks and manage activities.",
    stack: "Add technologies",
    readme: "#",
    live: "#",
  },
  {
    name: "Campus Care",
    description:
      "A campus-focused project designed to support and improve the student experience.",
    stack: "Add technologies",
    readme: "#",
    live: "#",
  },
  {
    name: "Personal Portfolio",
    description:
      "My personal website showcasing my profile, projects, skills and learning journey.",
    stack: "React · CSS",
    readme: "#",
    live: "#",
  },
  {
    name: "Blood Cell Detection",
    description:
      "A deep learning project focused on detecting and identifying blood cells from images.",
    stack: "Python · Deep Learning",
    readme: "#",
    live: "#",
  },
  {
    name: "MyImg AI",
    description:
      "A prompt-based image generation platform exploring AI-powered creative image generation.",
    stack: "React · FastAPI · Python",
    readme: "#",
    live: "#",
  },
  {
    name: "PrivacyShield",
    description:
      "A privacy-focused browser agent project for on-device visual perception and sensitive data protection.",
    stack: "React · FastAPI · Python",
    readme: "#",
    live: "#",
  },
];

const upcomingProjects = [
  "AI Tutor",
  "AI Video Maker",
  "AI Bot",
  "AI Operating System",
  "Games",
  "Mobile App Project",
];

const internships = [
  {
    organization: "APSCHE × SkillDzire",
    title: "Generative AI with Large Language Models",
    category: "GENERATIVE AI",
    description:
      "An internship focused on Generative AI concepts and applications involving Large Language Models (LLMs).",
  },
  {
    organization: "DataValley",
    title: "Advanced Data Science & AI/ML Engineering",
    category: "DATA SCIENCE · AI/ML",
    description:
      "An internship focused on advanced Data Science concepts and Artificial Intelligence and Machine Learning engineering.",
  },
  {
    organization: "Elevance Skills",
    title: "Full Stack Web Development",
    category: "WEB DEVELOPMENT",
    description:
      "An internship focused on Full Stack Web Development and building web applications.",
  },
];

const semesterResults = [
  { semester: "I-I", sgpa: "9.1" },
  { semester: "I-II", sgpa: "9.8" },
  { semester: "II-I", sgpa: "9.3" },
  { semester: "II-II", sgpa: "9.4" },
];

const achievements = [
  {
    title: "First Prize",
    event: "Poster Presentation",
    detail: "I-I · N Vibes",
  },
];

function App() {
  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <img src={logo} alt="Personal logo" />
          <span>SIRI'S PORTFOLIO</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* HOME */}
        <section id="home" className="hero">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO MY CREATIVE SPACE</p>

            <h1>
              Ideas into
              <br />
              <span>Existence.</span>
            </h1>

            <p className="hero-description">
              Exploring AI, cloud technologies and software development.
              Turning imaginative ideas into practical digital experiences.
            </p>

            <div className="hero-highlight">
              <h2>AI · CLOUD · INNOVATION</h2>
              <a href="#about" className="primary-button">
                KNOW MORE <span>↗</span>
              </a>
            </div>
          </div>

          {/* COVER PHOTO - NO LOGO OVERLAY OR ARCH */}
          <div className="hero-image">
            <img
              src={aboutPhoto}
              alt="Siri standing portrait"
              className="hero-portrait"
            />

            <span className="image-caption">
              CREATIVE MIND · FUTURE AI ENGINEER
            </span>
          </div>
        </section>

        {/* AI AGENTS */}
        <section className="agents-section">
          <p className="eyebrow">WHAT I'M EXPLORING</p>
          <h2>Building ideas into reality.</h2>

          <div className="agent-grid">
            {agents.map((agent, index) => (
              <div className="agent-card cloud-card" key={agent}>
                <span>0{index + 1}</span>
                <h3>{agent}</h3>
                <p>Currently exploring and developing.</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="about-section">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>A little about me.</h2>
          </div>

          <div className="about-grid">
            {/* PASSPORT PHOTO - NO PURPLE ARCH */}
            <div className="about-image">
              <img src={passportPhoto} alt="Siri" />
            </div>

            <div className="about-text">
              <p className="eyebrow">HELLO THERE!</p>
              <h2>Hi, I'm Siri Deepaga.</h2>

              <p>
                I'm a third-year Computer Science Engineering student
                specializing in Artificial Intelligence at NEC, Nellore.
              </p>

              <p>
                I enjoy building new projects with AI, experimenting with
                emerging technologies and transforming creative ideas into
                practical solutions.
              </p>

              <p>
                I'm interested in Artificial Intelligence, Generative AI,
                cloud technologies and full-stack development.
              </p>

              <p>
                My goal is to become an AI Engineer or Data Scientist and
                eventually build something of my own.
              </p>

              <p className="batch">B.TECH CSE (AI) · 2024–2028</p>
            </div>

            <div className="quick-links">
              <p className="eyebrow">EXPLORE MY WORLD</p>
              <h3>Quick links</h3>

              {sections.map((section) => (
                <a key={section} href={`#${getId(section)}`}>
                  <span>{section}</span>
                  <span>↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="content-section projects-section">
          <div className="section-heading">
            <p className="eyebrow">THINGS I'VE CREATED</p>
            <h2>My Projects</h2>
          </div>

          <div className="projects-layout">
            <div className="completed-projects">
              {completedProjects.map((project, index) => (
                <article
                  className="project-card rounded-card"
                  key={project.name}
                >
                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{project.name}</h3>
                  <p className="project-description">
                    {project.description}
                  </p>

                  <p className="project-stack">
                    <strong>Tech Stack:</strong> {project.stack}
                  </p>

                  <div className="project-links">
                    <a href={project.readme}>README ↗</a>
                    <a href={project.live}>LIVE DEMO ↗</a>
                  </div>
                </article>
              ))}
            </div>

            <aside className="upcoming-projects rounded-card">
              <p className="eyebrow">WHAT'S NEXT?</p>
              <h3>Upcoming Projects</h3>
              <p className="upcoming-intro">
                Ideas I'm looking forward to bringing to life.
              </p>

              <div className="upcoming-links">
                {upcomingProjects.map((project) => (
                  <a href="#upcoming-projects" key={project}>
                    <span>{project}</span>
                    <span>↗</span>
                  </a>
                ))}
              </div>

              <span className="upcoming-note">MORE IDEAS COMING SOON</span>
            </aside>
          </div>
        </section>

        {/* INTERNSHIPS */}
        <section
          id="internships-experience"
          className="content-section internships-section"
        >
          <div className="section-heading">
            <p className="eyebrow">LEARNING BEYOND THE CLASSROOM</p>
            <h2>Internships & Experience</h2>
            <p className="section-intro">
              Exploring different areas of technology through practical
              learning and internship experiences.
            </p>
          </div>

          <div className="internship-grid">
            {internships.map((internship, index) => (
              <article
                className="internship-card rounded-card"
                key={internship.organization}
              >
                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="eyebrow">{internship.category}</p>
                <h3>{internship.title}</h3>
                <h4>{internship.organization}</h4>
                <p>{internship.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* HACKATHONS */}
        <section id="hackathons" className="content-section hackathons-section">
          <div className="section-heading">
            <p className="eyebrow">MY HACKATHON JOURNEY</p>
            <h2>Ideas, teamwork & experiences.</h2>
            <p className="hackathon-intro">
              Every first experience has a story. These hackathons gave me
              the opportunity to step beyond the classroom, collaborate,
              explore ideas and experience the excitement of building
              something together.
            </p>
          </div>

          <div className="hackathon-list">
            <article className="hackathon-card rounded-card">
              <div className="hackathon-image">
                <a
                  href={gdgImage}
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button"
                >
                  VIEW EVENT PHOTO ↗
                </a>
              </div>

              <div className="hackathon-details">
                <p className="eyebrow">II-II · FIRST CAMPUS HACKATHON</p>
                <h3>GDG Buildathon</h3>
                <p>
                  My first-ever on-campus hackathon! Buildathon was my
                  introduction to the hackathon experience, where I got
                  to explore ideas, collaborate with others and experience
                  the excitement of creating solutions in a team.
                </p>
                <span className="hackathon-tag">
                  First On-Campus Experience
                </span>
              </div>
            </article>

            <article className="hackathon-card reverse rounded-card">
              <div className="hackathon-image">
                <a
                  href={extImage}
                  target="_blank"
                  rel="noreferrer"
                  className="outline-button"
                >
                  VIEW EVENT PHOTO ↗
                </a>
              </div>

              <div className="hackathon-details">
                <p className="eyebrow">
                  III-I · FIRST EXTERNAL PARTICIPATION
                </p>
                <h3>Audishankara CodeSprint</h3>
                <p>
                  My first-ever external hackathon participation! I truly
                  loved the experience of stepping into a new environment,
                  meeting new people, sharing ideas and being part of a
                  hackathon beyond my campus.
                </p>
                <span className="hackathon-tag">
                  First External Experience
                </span>
              </div>
            </article>
          </div>
        </section>

        {/* CERTIFICATIONS */}
        <section
          id="certifications"
          className="content-section certifications-section"
        >
          <div className="section-heading">
            <p className="eyebrow">CONTINUOUS LEARNING</p>
            <h2>Certifications</h2>
            <p className="section-intro">
              Learning across cloud platforms, databases and Generative AI.
            </p>
          </div>

          <div className="certification-grid">
            {[
              {
                name: "MongoDB",
                category: "DATABASES",
                image: mongoCertificate,
              },
              {
                name: "Snowflake",
                category: "CLOUD DATA PLATFORM",
                image: snowCertificate,
              },
              {
                name: "AWS Generative AI",
                category: "GENERATIVE AI",
                image: genaiCertificate,
              },
            ].map((certificate, index) => (
              <article
                className="certification-card rounded-card"
                key={certificate.name}
              >
                <span className="project-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="eyebrow">{certificate.category}</p>
                <h3>{certificate.name}</h3>

                <a
                  className="outline-button certificate-button"
                  href={certificate.image}
                  target="_blank"
                  rel="noreferrer"
                >
                  VIEW CERTIFICATE ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS */}
        <section
          id="achievements"
          className="content-section achievements-section"
        >
          <div className="section-heading">
            <p className="eyebrow">MILESTONES & RECOGNITION</p>
            <h2>Achievements</h2>
          </div>

          <div className="achievement-grid">
            {achievements.map((achievement) => (
              <article
                className="achievement-card rounded-card"
                key={achievement.title}
              >
                <p className="eyebrow">FIRST PRIZE</p>
                <h3>{achievement.title}</h3>
                <h4>{achievement.event}</h4>
                <p>{achievement.detail}</p>

                <div className="achievement-buttons">
                  <a
                    href="/certificates/poster-presentation.png"
                    target="_blank"
                    rel="noreferrer"
                    className="outline-button"
                  >
                    VIEW CERTIFICATE ↗
                  </a>

                  <a
                    href="/certificates/n-vibes-event.jpg"
                    target="_blank"
                    rel="noreferrer"
                    className="outline-button"
                  >
                    VIEW EVENT PHOTOS ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="content-section skills-section">
          <div className="section-heading">
            <p className="eyebrow">TOOLS & TECHNOLOGIES</p>
            <h2>Skills</h2>
          </div>

          <div className="skill-cloud">
            {[
              "Python",
              "Artificial Intelligence",
              "Machine Learning",
              "Generative AI",
              "LLMs",
              "React",
              "FastAPI",
              "HTML & CSS",
              "Cloud Technologies",
              "Data Science",
            ].map((skill) => (
              <span className="skill-pill" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section id="education" className="content-section education-section">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC JOURNEY</p>
            <h2>Education</h2>
          </div>

          <div className="education-card rounded-card">
            <p className="eyebrow">2024 – 2028</p>
            <h3>Bachelor of Technology</h3>
            <h4>
              Computer Science & Engineering · Artificial Intelligence
            </h4>
            <p className="college-name">NEC, Nellore</p>
            <p className="current-year">Currently pursuing III Year</p>

            <div className="cgpa-highlight">
              <span>Overall CGPA</span>
              <strong>9.4</strong>
            </div>

            <div className="semester-grid">
              {semesterResults.map((result) => (
                <div className="semester-card" key={result.semester}>
                  <span>{result.semester}</span>
                  <strong>{result.sgpa}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="content-section contact-section">
          <div className="section-heading">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>Find me online.</h2>
            <p className="section-intro">
              Interested in technology, collaboration and building
              meaningful things. Let's connect!
            </p>
          </div>

          <div className="contact-links">
            <a
              href="https://github.com/SiriDeepaga"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/in/siri-deepaga-1120183a8?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              className="contact-button"
            >
              LINKEDIN ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>Designed & built with creativity by Siri.</p>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
