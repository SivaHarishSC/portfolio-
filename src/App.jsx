import { useEffect, useState } from "react";
import HybridBackground from "./components/HybridBackground";
import "./App.css";
import {
  Car,
  FileText,
  Database,
  Route,
  Radio,
  Bot,
  Code,
  FlaskConical,
  Rocket,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  FileDown,
} from "lucide-react";


const roles = [
  "AI / ML Engineer",
  "Autonomous Driving Engineer",
  "Computer Vision Engineer",
  "Robotics Engineer",
  "Software Developer",
];

function App() {
  return (
    <>
      <HybridBackground />

      <main className="site-content">
        <div className="global-scan-light" aria-hidden="true"></div>

        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Beyond />
        <Contact />
      </main>
    </>
  );
}

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#hero" className="nav-logo">
        <span>SIVA.</span>
        <strong>ai</strong>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
      <a
        href="/CV_english.pdf"
        download="Siva_Harish_Subramanian_CV.pdf"
        className="nav-cv"
      >
        ↓ Download CV
      </a>
    </nav>
  );
}

function Hero() {
  const currentRole = useTypewriter(roles);

  return (
    <section id="hero" className="hero-section">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="kicker-dot"></span>
            <span className="kicker-text">
              AI / ML • Computer Vision • Autonomous Driving • Robotics
            </span>
            <span className="kicker-line"></span>
          </div>

          <h1 className="hero-name">
            <span>Siva Harish</span>
            <strong>Subramanian</strong>
          </h1>

          <p className="role-line">{currentRole}</p>

          <div className="small-accent-line">
            <span></span>
          </div>

          <p className="hero-positioning">
            Mechanical background. Autonomous systems mindset. AI engineering
            focus.
          </p>

          <p className="hero-description">
            I build practical AI systems across computer vision, depth
            estimation, retrieval, and backend engineering — turning complex
            data into usable, measurable systems.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              View Projects <span>→</span>
            </a>

            <a href="#contact" className="button-secondary">
              Contact Me <span>→</span>
            </a>
          </div>
        </div>

        <div className="hero-visual-space">
          <img
            src="/images/img1.png"
            alt=""
            className="hero-main-overlay"
            aria-hidden="true"
          />

          <img
            src="/images/img2.png"
            alt=""
            className="hero-hud-overlay"
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="about-section">
      <img
        src="/images/img2.png"
        alt=""
        className="about-hud-bg"
        aria-hidden="true"
      />

      <div className="about-shell">
        <div className="about-label">
          <span>01</span>
          <p>About Me</p>
        </div>

        <div className="about-grid">
          <div className="about-left">
            <p className="about-domain">
              AI / ML · Computer Vision · Autonomous Systems
            </p>

            <h2 className="about-title">
              Engineer who bridges <span>AI research</span> with real systems.
            </h2>
          </div>

          <div className="about-right">
            <p>
              I’m <strong>Siva Harish Subramanian</strong> — an AI/ML and
              Computer Vision engineer with an M.Eng. in Autonomous Driving
              from Hochschule Coburg, Germany, and a foundation in Mechanical
              Engineering from India.
            </p>

            <p>
              My thesis at <strong>IAV GmbH</strong> focused on deep learning
              for monocular depth estimation in vehicle interiors — building
              end-to-end perception pipelines from data preparation through
              model training and evaluation. I care about systems that are
              reproducible, measurable, and built to work outside the notebook.
            </p>

            <p>
              Before autonomous systems, I spent two years as a software
              developer at <strong>Ella Solutions</strong>, building Python
              backends, REST APIs, and SQL data workflows in production. That
              gives me a practical view of what it takes for AI to survive in
              the real world.
            </p>

            <div className="about-proof-grid">
              <div className="about-proof-card">
                <h3>1.7</h3>
                <p>Thesis Grade</p>
              </div>

              <div className="about-proof-card">
                <h3>1.9</h3>
                <p>M.Eng. Grade</p>
              </div>

              <div className="about-proof-card">
                <h3>2+ yrs</h3>
                <p>Production Software</p>
              </div>

              <div className="about-proof-card">
                <h3>3+ yrs</h3>
                <p>Engineering Experience</p>
              </div>
            </div>

            <div className="about-open-card">
              <span className="open-dot"></span>

              <div>
                <h4>Currently open to roles in Germany & Europe</h4>
                <p>
                  AI/ML Engineer · Computer Vision Engineer · Autonomous
                  Driving · Robotics · Software Developer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const skillGroups = [
    {
      title: "AI / Machine Learning",
      subtitle: "Training, evaluation, and structured experimentation",
      accent: "orange",
      skills: [
        "Python",
        "PyTorch",
        "TensorFlow",
        "Machine Learning",
        "Deep Learning",
        "Model Training",
        "Model Evaluation",
        "Ablation Studies",
        "Structured Experiments",
      ],
    },
    {
      title: "Computer Vision & Perception",
      subtitle: "Image understanding, detection, and depth estimation",
      accent: "cyan",
      skills: [
        "OpenCV",
        "Image Processing",
        "Image Analysis",
        "Filtering",
        "Augmentation",
        "Segmentation",
        "Object Detection",
        "Lane Detection",
        "Depth Estimation",
        "Classical CV",
      ],
    },
    {
      title: "RAG / LLM Systems",
      subtitle: "Retrieval, grounding, local inference, and evaluation",
      accent: "violet",
      skills: [
        "RAG",
        "LLM Workflows",
        "FAISS",
        "Ollama",
        "LangChain",
        "Streamlit",
        "FastAPI",
        "Prompt Engineering",
        "Retrieval Evaluation",
        "Grounded Answering",
      ],
    },
    {
      title: "Autonomous Driving & Robotics",
      subtitle: "Robotics workflows, perception context, and edge systems",
      accent: "orange",
      skills: [
        "ROS2",
        "Autonomous Driving",
        "Sensor Fusion",
        "LiDAR",
        "ToF",
        "Tracking",
        "Real-Time Perception",
        "Robotics Workflows",
        "NVIDIA Jetson Orin",
        "Parking Systems",
      ],
    },
    {
      title: "Software & Web Engineering",
      subtitle: "Backend APIs, integration, and application development",
      accent: "cyan",
      skills: [
        "Python",
        "C++",
        "REST APIs",
        "Backend Development",
        "Object-Oriented Programming",
        "FastAPI",
        "Flask",
        "Django",
        "SQL",
        "Technical Integration",
      ],
    },
    {
      title: "Systems, Data & Delivery",
      subtitle: "Reproducible workflows, Linux systems, and deployment basics",
      accent: "violet",
      skills: [
        "Linux / Ubuntu",
        "Shell Scripting",
        "SSH",
        "Git",
        "GitHub",
        "Docker",
        "CI/CD Basics",
        "Testing",
        "NumPy",
        "Pandas",
        "Data Pipelines",
        "Reproducible Workflows",
      ],
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <img
        src="/images/img2.png"
        alt=""
        className="skills-hud-bg"
        aria-hidden="true"
      />

      <div className="skills-shell">
        <div className="skills-label">
          <span>02</span>
          <p>Skills</p>
        </div>

        <div className="skills-heading-row">
          <h2 className="skills-title">
            What I <span>build</span> with.
          </h2>

          <p className="skills-intro">
            A practical stack across AI, computer vision, autonomous systems,
            backend development, data workflows, and deployment-oriented
            engineering.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article
              className={`skill-card skill-card-${group.accent}`}
              key={group.title}
            >
              <div className="skill-card-header">
                <span className="skill-dot"></span>
                <div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                </div>
              </div>

              <div className="skill-chip-wrap">
                {group.skills.map((skill) => (
                  <span className="skill-chip" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const experiences = [
    {
      number: "01",
      company: "Ella Solutions",
      role: "Production Software Developer",
      period: "2021–2022",
      description:
        "Built Python backends, REST APIs, and SQL data workflows for production software environments - supporting real users, deadlines, and integration requirements.",
      tags: ["Python", "REST APIs", "SQL", "Django", "Git"],
      depth: "foundation",
    },
    {
      number: "02",
      company: "M.Eng. Autonomous Driving",
      role: "Hochschule Coburg, Germany",
      period: "2023–2025",
      description:
        "Focused on perception systems, ROS2 workflows, sensor fusion, and autonomous system architecture - built on a mechanical engineering foundation.",
      tags: ["Grade 1.9", "Computer Vision", "ROS2", "Sensor Fusion"],
      depth: "middle",
    },
    {
      number: "03",
      company: "Master’s Thesis",
      role: "IAV Fahrzeugsicherheit GmbH & Co. KG",
      period: "2025–2026",
      description:
        "Built an end-to-end monocular depth estimation pipeline for vehicle interior reconstruction - from synthetic data training to real evaluation.",
      tags: [
        "Grade 1.7",
        "Depth Estimation",
        "PyTorch",
        "ToF Evaluation",
        "20+ Experiments",
      ],
      depth: "current",
    },
    {
      number: "04",
      company: "Next Chapter",
      role: "Germany & Europe",
      period: "Open to AI / ML & CV roles",
      description:
        "Targeting applied AI engineering roles where perception, autonomous systems, and production software meet real-world impact.",
      tags: ["AI/ML Engineer", "Computer Vision", "Autonomous Driving", "Open to Work"],
      depth: "future",
    },
  ];

  return (
    <section id="experience" className="experience-section">
      <img
        src="/images/img2.png"
        alt=""
        className="experience-hud-bg"
        aria-hidden="true"
      />

      <div className="experience-shell">
        <div className="experience-label">
          <span>03</span>
          <p>Experience</p>
        </div>

        <div className="experience-heading-row">
          <h2 className="experience-title">
            From research to <span>real systems.</span>
          </h2>

          <p className="experience-intro">
            A pipeline of my journey - from production software to autonomous
            systems research and computer vision. Each step builds depth; each
            system ships impact.
          </p>
        </div>

        <div className="experience-pipeline">
          <div className="pipeline-line"></div>

          {experiences.map((item) => (
            <article
              className={`experience-item experience-${item.depth}`}
              key={item.number}
            >
              <div className="pipeline-node">
                <span>{item.number}</span>
              </div>

              <div className="experience-card">
                <div className="depth-pattern"></div>

                <div className="experience-card-top">
                  <p>{item.period}</p>
                </div>

                <h3>{item.company}</h3>
                <h4>{item.role}</h4>

                <div className="experience-divider"></div>

                <p className="experience-description">{item.description}</p>

                <div className="experience-tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GithubMark({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.38-3.37-1.38-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1.01.07 1.54 1.06 1.54 1.06.89 1.57 2.34 1.12 2.91.86.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.72 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.95c.85 0 1.71.12 2.51.34 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9v2.79c0 .27.18.59.69.49A10.1 10.1 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function Projects() {
  const flagshipProjects = [
    {
      type: "FLAGSHIP CV SYSTEM",
      title: "Monocular Depth Estimation for Vehicle Interiors",
      description:
        "End-to-end deep learning pipeline for in-cabin depth estimation using synthetic NIR data and real ToF evaluation.",
      accent: "orange",
      Icon: Car,
      metrics: [
        ["20+", "Experiments"],
        ["Synthetic → Real", "Evaluation"],
        ["ROI Metrics", "Safety Analysis"],
        ["ToF", "Ground Truth"],
      ],
      tags: ["PyTorch", "CNN-arch", "Transformer","Synthetic data", "Real data"],
      actions: [
        {
          label: "GitHub",
          href: "https://github.com/SivaHarishSC",
        },
      ],
    },
    {
      type: "LOCAL AI SYSTEM",
      title: "Offline PDF RAG Assistant",
      description:
        "Fully local RAG system for PDF question answering with retrieval evaluation, grounded generation, and refusal handling.",
      accent: "cyan",
      Icon: Bot,
      metrics: [
        ["Hit@K", "1.000"],
        ["MRR@K", "0.983"],
        ["Gen Pass", "0.897"],
        ["Local", "100%"],
      ],
      tags: ["Python", "FAISS", "PyMuPDF", "Ollama", "FastAPI", "Streamlit", "RAG"],
      actions: [
        {
          label: "GitHub",
          href: "https://github.com/SivaHarishSC/LocalPDF-RAG",
        },
      ],
    },
  ];

  const supportingProjects = [
    {
      type: "AUTONOMOUS SYSTEM",
      title: "Parkonomous — Autonomous Parking",
      description:
        "Autonomous parking system combining perception, planning, control, and vehicle communication workflows.",
      accent: "orange",
      Icon: Car,
      tags: ["Python", "OpenCV", "ROS2", "YOLO", "CAN"],
      href: "https://github.com/SivaHarishSC/parkonomous-Version-2",
    },
    {
      type: "SENSOR FUSION",
      title: "Sensor Fusion Grid Map",
      description:
        "Multi-sensor fusion and grid mapping workflow for environment representation in autonomous-driving scenarios.",
      accent: "cyan",
      Icon: Database,
      tags: ["Python", "ROS2", "LiDAR", "Camera", "Grid Map"],
      href: "https://github.com/SivaHarishSC/Sensordatafusion_Gridmap",
    },
    {
      type: "PERCEPTION SYSTEM",
      title: "Lane Following System",
      description:
        "Lane detection and following pipeline for perception-driven navigation and control experiments.",
      accent: "violet",
      Icon: Route,
      tags: ["Python", "OpenCV", "Jupyter", "Control"],
      href: "https://github.com/SivaHarishSC/lane_following",
    },
    {
      type: "CONNECTED MOBILITY",
      title: "V2X Server for EVCS",
      description:
        "Backend communication server for EV charging and connected-mobility workflows.",
      accent: "cyan",
      Icon: Radio,
      tags: ["Python", "FastAPI", "WebSocket", "SQL"],
      href: "https://github.com/SivaHarishSC/V2X_Server_EVCS",
    },
  ];

  const stats = [
    {
      value: "6+",
      label: "Projects",
      Icon: Code,
    },
    {
      value: "20+",
      label: "Experiments",
      Icon: FlaskConical,
    },
    {
      value: "100%",
      label: "Local RAG",
      Icon: FileText,
    },
    {
      value: "AI/CV",
      label: "Mobility",
      Icon: Rocket,
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <img
        src="/images/img2.png"
        alt=""
        className="projects-hud-bg"
        aria-hidden="true"
      />

      <div className="projects-shell">
        <div className="projects-label">
          <span>04</span>
          <p>Projects</p>
        </div>

        <div className="projects-heading-row">
          <div>
            <h2 className="projects-title">
              Proof, <span>not promises.</span>
            </h2>

            <p className="projects-intro">
              Systems I built, tested, and evaluated across computer vision,
              autonomous driving, local AI, RAG, and backend engineering.
            </p>
          </div>

          <div className="projects-stats">
            {stats.map((stat) => {
              const StatIcon = stat.Icon;

              return (
                <div key={stat.label}>
                  <StatIcon className="project-stat-icon" size={24} />
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flagship-grid">
          {flagshipProjects.map((project) => {
            const ProjectIcon = project.Icon;

            return (
              <article
                className={`project-card project-card-large project-${project.accent}`}
                key={project.title}
              >
                <div className="project-card-glow"></div>

                <div className="project-top-row">
                  <div className="project-icon">
                    <ProjectIcon size={25} strokeWidth={1.8} />
                  </div>

                  <p className="project-type">{project.type}</p>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-metrics">
                  {project.metrics.map(([label, value]) => (
                    <div key={`${label}-${value}`}>
                      <strong>{label}</strong>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.actions.map((action) => (
                    <a
                      href={action.href}
                      target="_blank"
                      rel="noreferrer"
                      key={action.label}
                    >
                      <GithubMark size={16} />
                      {action.label}
                      <ExternalLink size={15} />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="supporting-grid">
          {supportingProjects.map((project) => {
            const ProjectIcon = project.Icon;

            return (
              <article
                className={`project-card project-card-small project-${project.accent}`}
                key={project.title}
              >
                <div className="project-card-glow"></div>

                <div className="project-top-row">
                  <div className="project-icon">
                    <ProjectIcon size={24} strokeWidth={1.8} />
                  </div>

                  <p className="project-type">{project.type}</p>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="project-actions compact">
                  <a href={project.href} target="_blank" rel="noreferrer">
                    <GithubMark size={16} />
                    GitHub
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="projects-footer-note">
          <Rocket size={22} />
          <p>
            I build systems that work in the <strong>real world</strong> — not
            just on paper.
          </p>
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  const items = [
    {
      code: "DE",
      title: "Learning German",
      text: "B1 and improving - building confidence for engineering teams in Germany.",
    },
    {
      code: "FIT",
      title: "Training",
      text: "Strength training and fat-loss discipline - consistency over shortcuts.",
    },
    {
      code: "FOOD",
      title: "Cooking",
      text: "Indian food, German groceries, and experimental kitchen engineering.",
    },
    {
      code: "TRIP",
      title: "Travel",
      text: "Exploring Europe while building my career in Germany.",
    },
  ];

  return (
    <section id="beyond" className="beyond-section">
      <div className="beyond-shell">
        <div className="beyond-label">
          <span>05</span>
          <p>Beyond the Code</p>
        </div>

        <div className="beyond-row">
          <div className="beyond-heading">
            <h2>
              Beyond <span>the model.</span>
            </h2>
            <p>
              Small things outside engineering that still shape how I think,
              work, and stay consistent.
            </p>
          </div>

          <div className="beyond-grid">
            {items.map((item) => (
              <article className="beyond-card" key={item.title}>
                <span>{item.code}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const email = "sivaharishsc@gmail.com";

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(
    "Portfolio contact - AI / ML role"
  )}&body=${encodeURIComponent(
    "Hi Siva,\n\nI saw your portfolio and would like to connect.\n\nBest regards,"
  )}`;

  return (
    <section id="contact" className="contact-section">
      <img
        src="/images/img2.png"
        alt=""
        className="contact-hud-bg"
        aria-hidden="true"
      />

      <div className="contact-shell">
        <div className="contact-label">
          <span>06</span>
          <p>Contact</p>
        </div>

        <div className="contact-grid">
          <div className="contact-left">
            <h2>
              Let’s build something <span>real.</span>
            </h2>

            <p>
              I am open to AI / ML, Computer Vision, Autonomous Driving,
              Robotics, and Software Engineering roles in Germany and Europe.
            </p>

            <div className="contact-status">
              <span></span>
              <p>Available for full-time roles · Germany / Europe</p>
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-header">
              <p>System ready</p>
              <h3>Reach out</h3>
            </div>

            <div className="contact-links">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <Mail size={20} />
                <div>
                  <span>Email</span>
                  <strong>{email}</strong>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/siva-harish-sc/"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <ExternalLink size={20} />
                <div>
                  <span>LinkedIn</span>
                  <strong>linkedin.com/in/siva-harish-sc</strong>
                </div>
              </a>

              <a
                href="https://github.com/SivaHarishSC"
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                <GithubMark size={20} />
                <div>
                  <span>GitHub</span>
                  <strong>github.com/SivaHarishSC</strong>
                </div>
              </a>

              <div className="contact-link contact-location">
                <MapPin size={20} />
                <div>
                  <span>Location</span>
                  <strong>Wolfsburg, Germany</strong>
                </div>
              </div>
            </div>

            <div className="contact-actions">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-primary"
              >
                <Send size={17} />
                Send Email
              </a>

              <a
                href="/CV_english.pdf"
                download="Siva_Harish_Subramanian_CV.pdf"
                className="contact-secondary"
              >
                <FileDown size={17} />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function useTypewriter(items) {
  const [text, setText] = useState("");
  const [itemIndex, setItemIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = items[itemIndex];

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, charIndex + 1);
          setText(next);
          setCharIndex((value) => value + 1);

          if (next.length === current.length) {
            setTimeout(() => setDeleting(true), 1200);
          }
        } else {
          const next = current.slice(0, charIndex - 1);
          setText(next);
          setCharIndex((value) => value - 1);

          if (next.length === 0) {
            setDeleting(false);
            setItemIndex((value) => (value + 1) % items.length);
          }
        }
      },
      deleting ? 42 : 75
    );

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, itemIndex, items]);

  return `${text}_`;
}

export default App;