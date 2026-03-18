import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  AtSign,
  Briefcase,
  ChevronRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Shield,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import heroImage from "./assets/sunset.jpg";

const sections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const fallbackProjects = [
  {
    title: "Three-Tier AWS Cloud Application",
    description:
      "Built a scalable and fault-tolerant three-tier web application using AWS services, separating presentation, application, and database layers. Deployed across multiple availability zones for high availability and resilience. Implemented CI/CD pipelines with Jenkins, load balancing, and caching for optimized performance.",
    stack: ["AWS", "Jenkins", "Docker", "NGINX"],
    achievements: [
      "High-availability multi-zone architecture",
      "Automated Jenkins CI/CD and performance caching",
    ],
    github: "https://github.com/Chiranjeevi-AR/three-tier-aws",
  },
  {
    title: "DevOps Automation Project",
    description:
      "Designed and implemented end-to-end CI/CD pipelines using Jenkins, Docker, Kubernetes, and ArgoCD for scalable deployments. Automated build, test, and release workflows with rollback mechanisms. Added Prometheus + Grafana monitoring and SonarQube quality checks.",
    stack: [
      "Jenkins",
      "Docker",
      "Kubernetes",
      "ArgoCD",
      "Prometheus",
      "Grafana",
      "SonarQube",
    ],
    achievements: [
      "Safe rollbacks and observability",
      "Production-grade pipeline automation",
    ],
    github: "https://github.com/Chiranjeevi-AR/devops-automation",
  },
  {
    title: "Hospital Appointment Management System",
    description:
      "Developed a backend-driven web app for hospital appointment management with secure authentication and role-based access control. Built doctor scheduling and appointment workflows using Django ORM and PostgreSQL. Deployed on AWS EC2 with NGINX configuration.",
    stack: ["Django", "PostgreSQL", "AWS EC2", "NGINX"],
    achievements: [
      "RBAC workflows and appointment scheduling",
      "Deploy-ready production setup",
    ],
    github: "https://github.com/Chiranjeevi-AR/hospital-appointment",
  },
  {
    title: "Internship Management Platform (MERN)",
    description:
      "Engineered a full-stack internship management platform using MERN with role-based access for students and admins. Implemented request tracking, real-time notifications, and workflow management for streamlined communication.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.io"],
    achievements: [
      "Role-based access and tracking workflows",
      "Robust API design and frontend integration",
    ],
    github: "https://github.com/Chiranjeevi-AR/internship-management",
  },
  {
    title: "Microservices Deployment with Kubernetes Ingress",
    description:
      "Architected and deployed microservices-based app using Docker and Kubernetes, breaking the system into independently deployable services. Configured Kubernetes Ingress for efficient routing and secure external access, enabling scalable communication.",
    stack: ["Docker", "Kubernetes", "Ingress", "Helm"],
    achievements: [
      "Scalable microservices architecture",
      "Kubernetes Ingress routing and reliability",
    ],
    github: "https://github.com/Chiranjeevi-AR/k8s-microservices",
  },
];

function App() {
  const [projects, setProjects] = useState([]);
  const [experience, setExperience] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [submitMsg, setSubmitMsg] = useState("");

  const apiBase = useMemo(
    () => import.meta.env.VITE_API_URL || "http://localhost:5000",
    [],
  );

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const [projectsRes, expRes] = await Promise.all([
          fetch(`${apiBase}/api/projects`),
          fetch(`${apiBase}/api/experience`),
        ]);
        if (!projectsRes.ok || !expRes.ok) {
          throw new Error("API unreachable");
        }
        const [projectJson, expJson] = await Promise.all([
          projectsRes.json(),
          expRes.json(),
        ]);
        setProjects(projectJson);
        setExperience(expJson);
      } catch (err) {
        setError("Backend unavailable. Showing fallback content.");
        setProjects(fallbackProjects);
        setExperience([
          {
            title: "DevOps Intern",
            company: "Starkzapp Technologies",
            period: "Jun 2024 - Aug 2024",
            details: [
              "Supported CI/CD operations with Jenkins and Docker.",
              "Implemented AWS monitoring alerts and Lambda basics.",
            ],
          },
          {
            title: "Software Intern",
            company: "Tally Solutions",
            period: "Jan 2024 - Apr 2024",
            details: [
              "Worked on backend data pipelines and code reliability.",
              "Created unit tests and deployment automation scripts.",
            ],
          },
        ]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [apiBase]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitMsg("Saving message...");
    try {
      const res = await fetch(`${apiBase}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitMsg(json?.message || "Unable to submit message");
        return;
      }
      if (json.emailSent) {
        setSubmitMsg("Message saved and email sent successfully ✅");
      } else {
        setSubmitMsg(
          "Message saved, but email sending is not configured. Check server SMTP settings.",
        );
      }
      setContact({ name: "", email: "", message: "" });
    } catch (err) {
      setSubmitMsg("Unable to send message. Please try later.");
    }
  };

  const skills = {
    Programming: ["Python", "Java (basic)"],
    DevOps: ["Docker", "Kubernetes", "Jenkins", "Terraform", "Git"],
    Cloud: ["AWS EC2", "S3", "EKS", "VPC", "Load Balancer"],
    Databases: ["MySQL", "MongoDB"],
    Testing: ["Selenium", "API Testing (Postman)"],
  };

  return (
    <div className="min-h-screen antialiased bg-gradient-to-b from-orange-50 via-amber-100 to-rose-100 text-slate-800">
      <div className="w-full mx-auto px-6 lg:px-10 py-6">
        <header className="flex flex-wrap items-center justify-between gap-3 bg-white/80 backdrop-blur-md border border-amber-200 rounded-2xl px-4 py-2 shadow-md">
          <div>
            <p className="text-xs md:text-sm uppercase tracking-[0.25em] text-orange-500">
              Chiranjeevi A R
            </p>
            <p className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Aspiring Software Engineer
            </p>
          </div>
          <nav className="flex flex-wrap gap-2 md:gap-4 text-slate-700 text-base md:text-lg font-medium">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="rounded-full px-3 py-1 hover:bg-orange-100 hover:text-orange-700 transition text-sm md:text-base"
              >
                {s.label}
              </a>
            ))}
          </nav>
        </header>

        <main className="space-y-12 mt-8 lg:space-y-14">
          <section
            id="home"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6 md:p-10 shadow-2xl"
          >
            <div className="md:flex md:items-start md:justify-between gap-4">
              <div>
                <p className="text-amber-500 text-base md:text-lg uppercase tracking-[0.2em] mb-3">
                  Aspiring Software Engineer | DevOps | Testing
                </p>
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-amber-900">
                  Hi, I’m Chiranjeevi A R.
                </h1>
                <p className="mt-4 text-slate-700 max-w-3xl text-lg">
                  I build reliable, cloud-ready systems by blending backend
                  engineering, automated DevOps pipelines, and strong testing
                  discipline.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white px-5 py-3 rounded-xl text-base font-semibold transition shadow-md"
                  >
                    View Projects <ChevronRight size={18} />
                  </a>
                  <a
                    href="https://github.com/Chiranjeevi-AR"
                    target="_blank"
                    className="inline-flex items-center gap-2 border border-orange-400 hover:border-orange-500 px-5 py-3 rounded-xl text-base text-orange-800 bg-orange-50"
                  >
                    <Github size={16} /> GitHub
                  </a>
                  <a
                    href="/Chiranjeevi%20A%20R%20resume.pdf"
                    target="_blank"
                    className="inline-flex items-center gap-2 border border-amber-500 text-amber-700 bg-amber-100 hover:bg-amber-200 px-5 py-3 rounded-xl text-base"
                  >
                    <Download size={16} /> Download Resume
                  </a>
                </div>
              </div>
              <div className="mt-5 md:mt-0 p-4 rounded-xl border border-amber-200 bg-amber-50 w-full md:w-80">
                <img
                  src={heroImage}
                  alt="Chiranjeevi A R"
                  className="mx-auto h-32 w-32 rounded-full object-cover border-2 border-orange-300"
                />
                <p className="text-xs uppercase tracking-[0.2em] text-orange-800 mt-3 text-center">
                  Profile Snapshot
                </p>
                <ul className="mt-3 space-y-2 text-orange-900 text-base">
                  <li className="flex items-center gap-2">
                    <Sparkles size={18} /> APAC-focused DevOps implementation
                  </li>
                  <li className="flex items-center gap-2">
                    <Shield size={18} /> Security-aware CI/CD pipelines
                  </li>
                  <li className="flex items-center gap-2">
                    <Rocket size={18} /> Production-ready architecture
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section
            id="about"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6 md:p-8"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-orange-500 text-xs md:text-sm uppercase tracking-[0.2em] mb-2">
                  About Me
                </p>
                <h2 className="text-3xl md:text-4xl text-amber-900 font-extrabold">
                  Practical Systems Engineering Focus
                </h2>
                <p className="mt-3 text-slate-700 text-base md:text-lg max-w-3xl leading-relaxed">
                  I have a strong foundation in software development with
                  hands-on experience in backend systems and full-stack
                  applications. I have worked with technologies like Node.js,
                  React, Django, and databases such as MongoDB and PostgreSQL to
                  build scalable and practical solutions. My approach focuses on
                  writing clean, maintainable code and designing efficient APIs
                  that can handle real-world use cases.
                </p>
                <p className="mt-3 text-slate-700 text-base md:text-lg leading-relaxed">
                  I have developed solid proficiency in DevOps practices,
                  including working with AWS services, Docker, Kubernetes, and
                  CI/CD pipelines using Jenkins. I understand how to automate
                  deployments, manage cloud infrastructure, and ensure system
                  reliability through monitoring and logging. My experience
                  includes working with containerized applications,
                  orchestration, and implementing scalable deployment
                  strategies.
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-orange-50 p-3 md:p-4">
                <div className="text-xs uppercase tracking-[0.2em] text-orange-700 font-semibold">
                  🎓 Education
                </div>
                <div className="mt-2 text-sm text-slate-700">
                  <div className="grid grid-cols-2 font-semibold border-b border-amber-200 pb-1">
                    <span>Qualification</span>
                    <span>Institution / Year</span>
                  </div>
                  <div className="grid grid-cols-2 border-b border-amber-100 py-1">
                    <span>B.E. (ECE)</span>
                    <span>MVJ College (2021–2025) 9.23 CGPA</span>
                  </div>
                  <div className="grid grid-cols-2 border-b border-amber-100 py-1">
                    <span>PU</span>
                    <span>Vision PU, 99.5%</span>
                  </div>
                  <div className="grid grid-cols-2 py-1">
                    <span>Class X (ICSE)</span>
                    <span>Amara Jyothi, 92.2%</span>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-white border border-amber-200 p-2 text-xs md:text-sm text-amber-900">
                  I actively engage in chess ♟, cricket 🏏, and dance 💃 to stay
                  balanced, creative, and resilient.
                </div>
              </div>
            </div>
            <div className="mt-5 grid gap-3 md:grid-cols-3 text-sm md:text-base">
              <div className="rounded-xl border border-amber-200 bg-orange-50 p-3">
                <p className="font-semibold text-orange-700">💻 Tech</p>
                <p className="mt-1 text-slate-700">
                  Node.js, React, Django, MongoDB, PostgreSQL
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-orange-50 p-3">
                <p className="font-semibold text-orange-700">☁️ DevOps</p>
                <p className="mt-1 text-slate-700">
                  AWS, Docker, Kubernetes, Jenkins, CI/CD
                </p>
              </div>
              <div className="rounded-xl border border-amber-200 bg-orange-50 p-3">
                <p className="font-semibold text-orange-700">🧠 Mindset</p>
                <p className="mt-1 text-slate-700">
                  Clean code, efficient APIs, problem-solving with humor
                </p>
              </div>
            </div>
          </section>

          <section
            id="skills"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-600 text-xs uppercase tracking-[0.2em]">
                  Skills
                </p>
                <h2 className="text-3xl font-extrabold text-amber-900">
                  Core Competencies
                </h2>
              </div>
              <span className="text-xs uppercase text-slate-400">
                Quality, automation, delivery
              </span>
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Object.entries(skills).map(([category, list]) => (
                <div
                  key={category}
                  className="border border-amber-200 rounded-xl p-3 bg-amber-50"
                >
                  <p className="text-orange-600 text-xs uppercase tracking-[0.2em]">
                    {category}
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-amber-900">
                    {list.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-indigo-400" />{" "}
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section
            id="projects"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-600 text-xs uppercase tracking-[0.2em] mb-3">
                  Projects
                </p>
                <h2 className="text-3xl font-extrabold text-amber-900">
                  Production-Style Delivery Work
                </h2>
              </div>
              <span className="text-slate-400 text-sm">Fetched from API</span>
            </div>
            {loading && (
              <p className="mt-3 text-slate-300">Loading projects...</p>
            )}
            {error && <p className="mt-3 text-rose-300">{error}</p>}
            <div className="mt-4 space-y-3">
              {projects.map((p) => (
                <motion.article
                  key={p.title}
                  initial="hidden"
                  animate="show"
                  variants={cardVariants}
                  transition={{ duration: 0.2 }}
                  className="border border-amber-200 rounded-2xl p-5 bg-gradient-to-br from-white via-orange-50 to-orange-100 shadow-lg hover:scale-[1.01] hover:border-orange-400 hover:bg-gradient-to-br hover:from-white hover:via-orange-50 hover:to-orange-200 transition"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-2">
                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-bold text-amber-900">
                        {p.title}
                      </h3>
                      <p className="text-slate-700 text-base md:text-lg leading-relaxed">
                        {p.description}
                      </p>
                    </div>
                    <a
                      href={p.github}
                      target="_blank"
                      className="text-orange-600 hover:text-orange-700"
                      title="GitHub"
                    >
                      <Github size={16} />
                    </a>
                  </div>
                  {p.achievements?.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs uppercase tracking-[0.15em] text-orange-600">
                        Key outcomes
                      </p>
                      <ul className="mt-1 list-disc list-inside text-slate-700 text-xs">
                        {p.achievements.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-3 text-[0.64rem] md:text-xs text-orange-600 uppercase tracking-[0.15em]">
                    Stack
                  </div>
                  <div className="mt-1 flex flex-wrap gap-2 text-sm">
                    {p.stack?.map((t) => (
                      <span
                        key={t}
                        className="text-xs md:text-sm bg-gradient-to-r from-amber-100 to-orange-100 px-2 py-1 rounded-full text-orange-700 shadow-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section
            id="experience"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-orange-600 text-xs uppercase tracking-[0.2em]">
                  Experience
                </p>
                <h2 className="text-3xl font-extrabold text-amber-900">
                  Internships & Learning
                </h2>
              </div>
              <span className="text-xs text-slate-400">
                CI/CD, Monitoring, Production support
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {experience.map((role) => (
                <div
                  key={role.company + role.title}
                  className="border border-amber-200 rounded-xl p-3 bg-amber-50"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-amber-900">
                        {role.title} - {role.company}
                      </p>
                      <p className="text-slate-400 text-sm">
                        {role.period || role.duration}
                      </p>
                    </div>
                    <span className="text-xs text-orange-600">Internship</span>
                  </div>
                  <ul className="mt-2 list-disc list-inside text-slate-700 text-sm">
                    {(role.details || []).map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section
            id="system"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6"
          >
            <div className="flex items-center gap-2 text-orange-600 text-xs uppercase tracking-[0.2em] mb-2">
              <Terminal size={14} /> System Design
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              <div className="p-3 border border-amber-200 rounded-xl bg-amber-50">
                <p className="text-sm text-amber-900 font-semibold">Frontend</p>
                <p className="text-amber-700 text-xs">
                  React + Tailwind + Vercel
                </p>
              </div>
              <div className="p-3 border border-amber-200 rounded-xl bg-amber-50">
                <p className="text-sm text-amber-900 font-semibold">Backend</p>
                <p className="text-amber-700 text-xs">
                  Node.js + Express + MongoDB + Render
                </p>
              </div>
              <div className="p-3 border border-amber-200 rounded-xl bg-amber-50">
                <p className="text-sm text-amber-900 font-semibold">Deploy</p>
                <p className="text-amber-700 text-xs">
                  Docker + GH Actions + CI pipelines
                </p>
              </div>
            </div>
          </section>

          <section
            id="contact"
            className="rounded-2xl border border-amber-200 bg-white/90 p-6"
          >
            <div>
              <p className="text-orange-600 text-xs uppercase tracking-[0.2em]">
                Contact
              </p>
              <h2 className="text-3xl md:text-4xl font-extrabold text-amber-900">
                Contact Me
              </h2>
              <div className="mt-3 space-y-2 text-slate-700 text-base">
                <p>
                  Email: <a href="mailto:chiranjeeviar.83@gmail.com" className="text-orange-600">chiranjeeviar.83@gmail.com</a>
                </p>
                <p>
                  LinkedIn: <a href="https://www.linkedin.com/in/chiranjeevi-a-r" target="_blank" className="text-orange-600">linkedin.com/in/chiranjeevi-a-r</a>
                </p>
                <p>
                  GitHub: <a href="https://github.com/Chiranjeevi-AR" target="_blank" className="text-orange-600">github.com/Chiranjeevi-AR</a>
                </p>
                <p>Phone: <span className="font-semibold">9019874270</span></p>
              </div>
            </div>
          </section>
        </main>

        <footer className="mt-8 border-t border-amber-200 pt-4 text-slate-500 text-xs text-center">
          Built with React, Tailwind, Node.js, Express and MongoDB. Portfolio
          for Chiranjeevi A R.
        </footer>
      </div>
    </div>
  );
}

export default App;
