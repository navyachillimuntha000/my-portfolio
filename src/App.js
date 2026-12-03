
import React, { useEffect, useState } from "react";
import profile from "./data";
import "./styles.css";

// Skills
const skills = [
  "Computer Fundamentals",
  "MS Word",
  "MS Excel",
  "MS PowerPoint",
  "Data Entry",
  "Typing – 35 WPM",
  "Communication",
  "Teamwork",
  "Problem Solving",
  "Customer Support",
  "Time Management",
  "Adaptability"
];

// AWS Learning Topics
const awsTopics = [
  {
    name: "Amazon EC2",
    description: "Learning cloud computing and virtual servers."
  },
  {
    name: "Amazon S3",
    description: "Learning object storage and bucket fundamentals."
  },
  {
    name: "AWS IAM",
    description: "Learning users, groups, roles and permissions."
  },
  {
    name: "Amazon VPC",
    description: "Learning virtual networks and networking."
  },
  {
    name: "Amazon RDS",
    description: "Learning managed relational database concepts."
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [revealReady, setRevealReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      return undefined;
    }

    setRevealReady(true);

    const targets = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const navigation = [
    "Home",
    "About",
    "Skills",
    "AWS Learning",
    "Experience",
    "Education",
    "Contact"
  ];

  const makeId = (name) =>
    name.toLowerCase().replaceAll(" ", "-");

  return (
    <div className={revealReady ? "js-reveal" : ""}>

      {/* NAVBAR */}

      <header className="header">

        <a className="logo" href="#home">
          {profile.name}<span>.</span>
        </a>

        <button
          className="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav show" : "nav"}>

          {navigation.map((item) => (
            <a
              key={item}
              href={`#${makeId(item)}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

        </nav>

      </header>

      <main>

        {/* HOME SECTION */}

        <section className="hero section" id="home">

          <div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              {profile.name}<span>.</span>
            </h1>

            <h2>{profile.role}</h2>

            <p className="intro">
              Computer Science graduate passionate about
              cloud technologies, learning AWS, and building
              a career in the IT industry.
            </p>

            <div className="actions">

              <a
                className="btn primary"
                href={`mailto:${profile.email}`}
                title={`Send email to ${profile.email}`}
              >
                ✉ Email Me
              </a>

              <a className="btn outline" href="#about">
                Explore Portfolio
              </a>

            </div>

            <p className="location">
              ⌖ {profile.location}
            </p>

          </div>

          <div className="visual">

            <div className="ring r1"></div>
            <div className="ring r2"></div>

            <div className="cloud">

              <b>☁</b>

              <small>CLOUD COMPUTING</small>

              <strong>AWS</strong>

              <div>
                <i>EC2</i>
                <i>S3</i>
                <i>IAM</i>
              </div>

            </div>

            <label className="float top">
              ☁ Cloud
            </label>

            <label className="float bottom">
              ✦ Keep Learning
            </label>

          </div>

        </section>

        {/* ABOUT SECTION */}

        <section className="section" id="about">

          <SectionHeading
            eyebrow="GET TO KNOW ME"
            title="About Me"
          />

          <div className="about reveal">

            <div className="monogram" aria-hidden="true">NC</div>

            <div>

              <h3>
                Curious learner. Future cloud professional.
              </h3>

              <div className="about-copy">
                {profile.about
                  .split(/\n\s*\n/)
                  .map((paragraph, idx) => (
                    <p key={idx}>{paragraph.replace(/\s+/g, " ").trim()}</p>
                  ))}
              </div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section
          className="section alternate"
          id="skills"
        >

          <SectionHeading
            eyebrow="WHAT I BRING"
            title="Skills & Strengths"
          />

          <div className="skills">

            {skills.map((skill, index) => (

              <div
                className="skill reveal"
                key={skill}
                style={{ "--delay": `${(index % 6) * 55}ms` }}
              >

                <span className="skill-dot" aria-hidden="true"></span>

                {skill}

              </div>

            ))}

          </div>

          <p className="note">
            These reflect my current knowledge and strengths.
            I am continuously improving my technical skills.
          </p>

        </section>

        {/* AWS LEARNING SECTION */}

        <section className="section" id="aws-learning">

          <SectionHeading
            eyebrow="CURRENTLY EXPLORING"
            title="AWS Cloud Learning"
          />

          <p className="subintro">
            I am building my foundational understanding of
            cloud computing and AWS services. These topics
            are part of my current learning journey.
          </p>

          <div className="aws">

            {awsTopics.map((topic, index) => (

              <article
                className="aws-card reveal"
                key={topic.name}
                style={{ "--delay": `${index * 75}ms` }}
              >

                <div className="aws-icon" aria-hidden="true">
                  {["▣", "▤", "♙", "◇", "▦"][index]}
                </div>

                <h3>{topic.name}</h3>

                <p>{topic.description}</p>

                <label>
                  Currently Learning
                </label>

              </article>

            ))}

          </div>

        </section>

        {/* EXPERIENCE SECTION */}

        <section
          className="section alternate"
          id="experience"
        >

          <SectionHeading
            eyebrow="PROFESSIONAL JOURNEY"
            title="Work Experience"
          />

          <article className="experience reveal">

            <div className="exphead">

              <div>

                <h3>Front Office Assistant</h3>

                <p>A5 Hotel · 3-Star Hotel</p>

              </div>

              <label>2023 – 2025</label>

            </div>

            <small>
              NH5, Gudur, Tirupati District,
              Andhra Pradesh
            </small>

            <ul>

              <li>
                Supported day-to-day front-office
                operations and guest interactions.
              </li>

              <li>
                Responded to customer queries and
                handled concerns patiently.
              </li>

              <li>
                Used communication and coordination
                skills to support smooth service.
              </li>

              <li>
                Adapted to changing customer needs
                in a service-focused environment.
              </li>

            </ul>

          </article>

        </section>

        {/* EDUCATION SECTION */}

        <section className="section" id="education">

          <SectionHeading
            eyebrow="ACADEMIC BACKGROUND"
            title="Education"
          />

          <div className="education">

            <Education
              year="2023"
              title="Diploma – Hotel Management"
              school="Lohith Training Solutions"
              detail="DDU-GKY Programme · Front Office & Food and Beverage Service"
            />

            <Education
              year="2020"
              title="B.Sc. Computer Science"
              school="Sri Sai Degree College, Dharmajigudem"
              detail="Adikavi Nannaya University"
            />

            <Education
              year="2017"
              title="Intermediate – MPC"
              school="G.M.P. Women's College, Atkur"
              detail="Board of Intermediate Education, Andhra Pradesh"
            />

            <Education
              year="2015"
              title="SSC"
              school="G.M.P.G.H. School, Atkur"
              detail="Board of Secondary Education, Andhra Pradesh"
            />

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section
          className="section contact-section"
          id="contact"
        >

          <SectionHeading
            eyebrow="LET'S CONNECT"
            title="Contact Me"
          />

          <p className="subintro">
            I look forward to learning, growing, and exploring
            entry-level opportunities in IT support and cloud
            computing.
          </p>

          <div className="contacts">

            <Contact
              icon="✉"
              name="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />

            <Contact
              icon="☎"
              name="Phone"
              value={profile.phone}
              href={`tel:${profile.phone}`}
            />

            <Contact
              icon="in"
              name="LinkedIn"
              value="linkedin.com/in/navya-chillimuntha-b23719449"
              href={profile.linkedin}
            />

            <Contact
              icon="⌘"
              name="GitHub"
              value="View GitHub Profile"
              href={profile.github}
            />

          </div>

          <p className="location">
            Based in {profile.location}
          </p>

        </section>

      </main>

      {/* FOOTER */}

      <footer>

        <a className="logo" href="#home">
          {profile.name}<span>.</span>
        </a>

        <p>
          Built with React · © {new Date().getFullYear()}
          {" "}{profile.name}
        </p>

      </footer>

    </div>
  );
}


// REUSABLE SECTION HEADING

function SectionHeading({ eyebrow, title }) {

  return (

    <div className="heading reveal">

      <p className="eyebrow">{eyebrow}</p>

      <h2>
        {title}<span>.</span>
      </h2>

      <div className="line"></div>

    </div>

  );

}


// REUSABLE EDUCATION COMPONENT

function Education({ year, title, school, detail }) {

  return (

    <article className="edu reveal">

      <small>{year}</small>

      <h3>{title}</h3>

      <p>{school}</p>

      <span>{detail}</span>

    </article>

  );

}


// REUSABLE CONTACT COMPONENT

function Contact({ icon, name, value, href }) {

  const isSocial =
    name === "LinkedIn" || name === "GitHub";
  const isEmail = name === "Email";

  return (

    <a
      className="contact reveal"
      href={href}
      target={isSocial ? "_blank" : undefined}
      rel={isSocial ? "noreferrer" : undefined}
      title={isEmail ? `Send email to ${value}` : undefined}
      aria-label={isEmail ? `Send email to ${value}` : undefined}
    >

      <b>{icon}</b>

      <div>

        <small>{name}</small>

        <strong>{value}</strong>

      </div>

    </a>

  );

}

export default App;
