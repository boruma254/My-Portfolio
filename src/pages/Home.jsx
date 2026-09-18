import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FiArrowRight,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiPhone,
  FiTrendingUp,
} from "react-icons/fi";
import { FaFigma, FaNodeJs, FaReact } from "react-icons/fa";
import { PiSparkleBold } from "react-icons/pi";
import Navbar from "../components/Navbar";
import SectionHeading from "../components/SectionHeading";
import Footer from "../components/Footer";
import {
  aboutHighlights,
  blogPosts,
  certificatesData,
  experienceData,
  heroStats,
  projectsData,
  servicesData,
  skillsData,
  testimonialsData,
} from "../data/portfolioData";

const filters = [
  "All",
  "React",
  "Node",
  "Full Stack",
  "UI Design",
  "AI",
  "Education",
];

const contactLinks = {
  github: "https://github.com/boruma254",
  linkedin: "https://www.linkedin.com/in/brian-boruma-064454262/",
  email: "mailto:borumabrian435@gmail.com",
};

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [comments, setComments] = useState([]);
  const [commentForm, setCommentForm] = useState({ name: "", message: "" });
  const [commentStatus, setCommentStatus] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1200);
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    const storedComments = window.localStorage.getItem("brian-comments");
    if (storedComments) {
      setComments(JSON.parse(storedComments));
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem("brian-comments", JSON.stringify(comments));
  }, [comments]);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter(
          (project) =>
            project.category === activeFilter ||
            project.technologies.includes(activeFilter),
        );

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;
    const subject =
      formState.subject || `Portfolio enquiry from ${formState.name}`;
    const body = `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`;
    window.location.href = `${contactLinks.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const handleCommentSubmit = (event) => {
    event.preventDefault();
    if (!commentForm.name || !commentForm.message) return;
    const newComment = {
      id: Date.now(),
      name: commentForm.name,
      message: commentForm.message,
      createdAt: new Date().toLocaleString(),
    };
    setComments([newComment, ...comments]);
    setCommentForm({ name: "", message: "" });
    setCommentStatus("Your comment has been published on the site.");
  };

  const generateResume = () => {
    const resumeContent = `
      <html>
        <head>
          <title>Brian Boruma Resume</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 32px; color: #111827; }
            h1 { margin-bottom: 4px; }
            h2 { margin-top: 20px; color: #2563eb; }
            .section { margin-bottom: 16px; }
            .muted { color: #64748b; }
          </style>
        </head>
        <body>
          <h1>Brian Boruma</h1>
          <p className="muted">Full Stack Developer | Education Technology Enthusiast</p>
          <p>Nairobi, Kenya</p>
          <p>Email: borumabrian435@gmail.com</p>
          <p>Phone: +254115175644</p>
          <h2>Summary</h2>
          <p>I build full-stack products for education, business, and modern web experiences with a focus on usability, speed, and clarity.</p>
          <h2>Featured Projects</h2>
          <ul>
            <li>Student Management System</li>
            <li>AI Math Trainer</li>
            <li>Fast Loan App</li>
            <li>Restaurant Website</li>
            <li>Digital Forensics Research</li>
          </ul>
          <h2>Core Skills</h2>
          <p>React, Node.js, TypeScript, Tailwind CSS, MySQL, PHP, Python, Figma</p>
        </body>
      </html>
    `;
    const printWindow = window.open("", "_blank", "width=900,height=900");
    if (printWindow) {
      printWindow.document.write(resumeContent);
      printWindow.document.close();
      printWindow.focus();
      setTimeout(() => printWindow.print(), 250);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(6,182,212,0.13),_transparent_30%),radial-gradient(circle_at_90%_10%,_rgba(124,58,237,0.14),_transparent_25%),#f8fafc] text-slate-800 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <div className="fixed inset-x-0 top-0 z-[80] h-1 bg-slate-200/70 dark:bg-slate-800/80">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95"
          >
            <div className="text-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
                className="mx-auto mb-6 h-16 w-16 rounded-full border-4 border-cyan-400/40 border-t-cyan-400"
              />
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                Preparing experience
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="relative overflow-hidden pt-24 sm:pt-28">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(circle,_rgba(37,99,235,0.16),_transparent_60%)]" />
        <Navbar />

        <main id="home">
          <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col justify-center"
            >
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                <PiSparkleBold /> Full Stack Developer • Education Technology
                Enthusiast
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
                Hi, I’m{" "}
                <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">
                  Brian Boruma
                </span>
                .
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                I’m a full stack developer based in Nairobi, Kenya, building
                modern web solutions for education, business, and creative
                products with a strong focus on performance and user experience.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={generateResume}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-medium text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
                >
                  Generate Resume <FiDownload />
                </button>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3 font-medium text-slate-700 backdrop-blur transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  Hire Me <FiArrowRight />
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/70 px-6 py-3 font-medium text-slate-700 backdrop-blur transition hover:-translate-y-1 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200"
                >
                  View Projects <FiTrendingUp />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3 text-slate-600 dark:text-slate-300">
                <a
                  href={contactLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-cyan-500"
                >
                  <FiGithub />
                </a>
                <a
                  href={contactLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-slate-200 bg-white/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-cyan-500"
                >
                  <FiLinkedin />
                </a>
                <a
                  href={contactLinks.email}
                  className="rounded-full border border-slate-200 bg-white/80 p-3 shadow-sm transition hover:-translate-y-1 hover:border-cyan-500"
                >
                  <FiMail />
                </a>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-200/70 bg-white/80 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <p className="text-2xl font-semibold text-slate-950 dark:text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              <div className="absolute inset-0 -translate-y-6 rounded-[2.5rem] bg-gradient-to-br from-blue-600/20 via-violet-500/20 to-cyan-400/20 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/70 p-4 shadow-[0_40px_120px_rgba(15,23,42,0.14)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/70">
                <img src="/profile-transparent.png" alt="Brian Boruma" />
                <div className="absolute bottom-8 left-8 rounded-2xl border border-white/70 bg-white/80 px-4 py-3 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/70">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Open to freelance and collaborative projects
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Based in Nairobi, Kenya • Remote worldwide
                  </p>
                </div>
              </div>
            </motion.div>
          </section>

          <section id="about" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading
              eyebrow="About"
              title="A full stack developer building practical, modern digital experiences."
              description="I combine clean engineering, thoughtful design, and education-focused problem solving to create products that are useful, scalable, and easy to use."
            />
            <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
              >
                <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                  I’m Brian Boruma, a full stack developer from Nairobi, Kenya,
                  focused on building great products for education, business,
                  and modern digital services. My work blends robust back-end
                  systems with elegant front-end experiences that feel fast and
                  intuitive.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {aboutHighlights.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70"
                    >
                      <p className="text-2xl font-semibold text-slate-950 dark:text-white">
                        {item.value}
                      </p>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.1 }}
                className="rounded-[2rem] border border-slate-200/70 bg-gradient-to-br from-slate-950 to-slate-800 p-8 text-white shadow-[0_30px_100px_rgba(2,6,23,0.25)]"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
                  Mission
                </p>
                <h3 className="mt-4 text-2xl font-semibold">
                  Create digital products that feel as strong as they look.
                </h3>
                <p className="mt-4 text-lg leading-8 text-slate-300">
                  Every product I touch is shaped around clarity, performance,
                  and human emotion—from the first impression to the final
                  interaction.
                </p>
                <div className="mt-8 space-y-4">
                  {[
                    "BSc in Interactive Media",
                    "MSc in Human-Computer Interaction",
                    "Certified in Product Design & Frontend Architecture",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-200"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>

          <section id="skills" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading
              eyebrow="Skills"
              title="Design and engineering, fused into one premium workflow."
              description="From interface systems to server-side architecture, I deliver polished solutions that are scalable and maintainable."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {skillsData.map((group, index) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-7 shadow-[0_16px_70px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 p-3 text-white">
                      {group.title === "Frontend" ? (
                        <FaReact />
                      ) : group.title === "Backend" ? (
                        <FaNodeJs />
                      ) : (
                        <FaFigma />
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {group.items.map((skill) => (
                      <div key={skill.name}>
                        <div className="mb-2 flex items-center justify-between text-sm text-slate-600 dark:text-slate-300">
                          <span>{skill.name}</span>
                          <span>{skill.level}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="h-2 rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section
            id="experience"
            className="mx-auto max-w-7xl px-6 py-20 lg:px-8"
          >
            <SectionHeading
              eyebrow="Experience"
              title="Selected milestones that shaped my craft."
              description="A practical timeline of product direction, development leadership, and design systems work."
            />
            <div className="mt-12 space-y-8">
              {experienceData.map((item, index) => (
                <motion.div
                  key={item.company}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  className="relative rounded-[2rem] border border-slate-200/70 bg-white/80 p-8 shadow-[0_16px_70px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="absolute left-8 top-8 h-4 w-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
                  <div className="ml-8">
                    <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">
                          {item.period}
                        </p>
                        <h3 className="mt-1 text-2xl font-semibold text-slate-950 dark:text-white">
                          {item.role}
                        </h3>
                        <p className="mt-2 text-lg font-medium text-slate-600 dark:text-slate-300">
                          {item.company}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section
            id="projects"
            className="mx-auto max-w-7xl px-6 py-20 lg:px-8"
          >
            <SectionHeading
              eyebrow="Selected Work"
              title="Projects that balance beauty, clarity, and performance."
              description="A curated set of interfaces and platforms built for ambitious brands and teams."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeFilter === filter ? "bg-slate-950 text-white" : "bg-white/80 text-slate-700 shadow-sm dark:bg-slate-900/70 dark:text-slate-200"}`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <motion.article
                  key={project.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                  className="group overflow-hidden rounded-[2rem] border border-slate-200/70 bg-white/80 shadow-[0_20px_90px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="p-7">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">
                        {project.category}
                      </p>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        {project.technologies[0]}
                      </span>
                    </div>
                    <h3 className="mt-4 text-2xl font-semibold text-slate-950 dark:text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">
                      {project.description}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600 dark:border-slate-700 dark:text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="mt-7 flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-cyan-500 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-200"
                      >
                        GitHub
                      </a>
                      <a
                        href={project.demo}
                        className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading
              eyebrow="Certifications"
              title="Professional credentials that support a thoughtful practice."
              description="A selection of formal training and recognized certifications in design, engineering, and modern product delivery."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {certificatesData.map((certificate, index) => (
                <motion.div
                  key={certificate.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-7 shadow-[0_16px_70px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-xl font-semibold text-white">
                    {certificate.issuer[0]}
                  </div>
                  <h3 className="mt-5 text-xl font-semibold text-slate-950 dark:text-white">
                    {certificate.title}
                  </h3>
                  <p className="mt-2 text-slate-600 dark:text-slate-300">
                    {certificate.issuer} • {certificate.date}
                  </p>
                  <a
                    href={certificate.link}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600"
                  >
                    Verify Certificate <FiArrowRight />
                  </a>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading
              eyebrow="Services"
              title="Frameworks for ambitious launches and ongoing growth."
              description="Whether you need a launch-ready product, a polished redesign, or a strategic technical partner, I can help."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {servicesData.map((service, index) => (
                <motion.div
                  key={service}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-7 shadow-[0_16px_70px_rgba(15,23,42,0.06)] backdrop-blur transition hover:-translate-y-2 dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                    <PiSparkleBold />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                    {service}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
                    High-touch execution designed to move from concept to launch
                    with clarity and confidence.
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading
              eyebrow="Testimonials"
              title="Trusted by founders, product teams, and creative leaders."
              description="The work is collaborative, thoughtful, and built to leave a lasting impression."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {testimonialsData.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-8 shadow-[0_16px_70px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
                    “{item.quote}”
                  </p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 font-semibold text-white">
                      {item.name[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-950 dark:text-white">
                        {item.name}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading
              eyebrow="Insights"
              title="Thoughtful writing designed for modern teams."
              description="A glimpse into product strategy, design systems, and the evolving role of AI in digital experiences."
            />
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {blogPosts.map((post, index) => (
                <motion.article
                  key={post.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[2rem] border border-slate-200/70 bg-white/80 p-7 shadow-[0_16px_70px_rgba(15,23,42,0.06)] backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">
                    {post.category}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
                    {post.date}
                  </p>
                  <a
                    href="#contact"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-600"
                  >
                    Discuss a project <FiArrowRight />
                  </a>
                </motion.article>
              ))}
            </div>
          </section>

          <section
            id="contact"
            className="mx-auto max-w-7xl px-6 py-20 lg:px-8"
          >
            <div className="grid gap-8 rounded-[2.5rem] border border-slate-200/70 bg-white/80 p-8 shadow-[0_30px_120px_rgba(15,23,42,0.08)] backdrop-blur lg:grid-cols-[0.9fr_1.1fr] dark:border-slate-800 dark:bg-slate-900/70">
              <div>
                <SectionHeading
                  eyebrow="Contact"
                  title="Let’s build something exceptional together."
                  description="If you have a product, launch, or redesign in mind, I’d love to hear about it."
                />
                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <FiPhone className="text-cyan-600" />{" "}
                    <a href="tel:+254115175644" className="hover:text-cyan-600">
                      +254115175644
                    </a>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <FiMail className="text-cyan-600" />{" "}
                    <a
                      href={contactLinks.email}
                      className="break-all hover:text-cyan-600"
                    >
                      borumabrian435@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/70">
                    <FiMapPin className="text-cyan-600" />{" "}
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Nairobi%2C%20Kenya"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-cyan-600"
                    >
                      Nairobi, Kenya
                    </a>
                  </div>
                </div>
              </div>
              <form
                onSubmit={handleSubmit}
                className="rounded-[2rem] border border-slate-200/70 bg-slate-50/80 p-6 shadow-inner dark:border-slate-800 dark:bg-slate-950/70"
              >
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    required
                    value={formState.name}
                    onChange={(event) =>
                      setFormState({ ...formState, name: event.target.value })
                    }
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900"
                    placeholder="Name"
                  />
                  <input
                    required
                    type="email"
                    value={formState.email}
                    onChange={(event) =>
                      setFormState({ ...formState, email: event.target.value })
                    }
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900"
                    placeholder="Email"
                  />
                </div>
                <input
                  value={formState.subject}
                  onChange={(event) =>
                    setFormState({ ...formState, subject: event.target.value })
                  }
                  className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900"
                  placeholder="Subject"
                />
                <textarea
                  required
                  value={formState.message}
                  onChange={(event) =>
                    setFormState({ ...formState, message: event.target.value })
                  }
                  rows="5"
                  className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none ring-0 focus:border-cyan-500 dark:border-slate-700 dark:bg-slate-900"
                  placeholder="Message"
                />
                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-medium text-white transition hover:-translate-y-1 dark:bg-white dark:text-slate-950"
                  >
                    Send Message <FiArrowRight />
                  </button>
                  <a
                    href={contactLinks.email}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-600"
                  >
                    Download Resume <FiDownload />
                  </a>
                </div>
                {submitted ? (
                  <p className="mt-4 text-sm font-medium text-emerald-600">
                    Thanks for reaching out. I’ll be in touch shortly.
                  </p>
                ) : null}
              </form>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Home;
