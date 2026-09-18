import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-slate-200/70 bg-slate-950 px-6 py-10 text-slate-300 dark:border-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Brian Boruma
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-400">
            Building polished digital experiences for education, business, and
            modern product teams.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
          <a href="#about" className="transition hover:text-white">
            About
          </a>
          <a href="#projects" className="transition hover:text-white">
            Projects
          </a>
          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
        <div className="flex gap-3">
          {[
            {
              Icon: FiGithub,
              href: "https://github.com/boruma254",
              label: "GitHub",
            },
            {
              Icon: FiLinkedin,
              href: "https://www.linkedin.com/in/brian-boruma-064454262/",
              label: "LinkedIn",
            },
            {
              Icon: FiMail,
              href: "mailto:borumabrian435@gmail.com",
              label: "Email",
            },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={label}
              className="rounded-full border border-slate-800 p-3 text-slate-300 transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-7xl items-center justify-between border-t border-slate-800 pt-6 text-sm text-slate-500">
        <p>© 2026 Brian Boruma. All rights reserved.</p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 rounded-full border border-slate-800 px-4 py-2 hover:border-cyan-400 hover:text-cyan-400"
        >
          <FiArrowUp /> Back to top
        </button>
      </div>
    </footer>
  );
};

export default Footer;
