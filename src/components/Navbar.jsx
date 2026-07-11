import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiMenu, FiX, FiMoon, FiSun } from "react-icons/fi";
import { navItems } from "../data/portfolioData";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const initial = storedTheme ?? (prefersDark ? "dark" : "light");
    setDarkMode(initial === "dark");
    document.documentElement.classList.toggle("dark", initial === "dark");
    document.documentElement.style.colorScheme =
      initial === "dark" ? "dark" : "light";

    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    document.documentElement.style.colorScheme = darkMode ? "dark" : "light";
    window.localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] px-4 pt-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border border-slate-200/80 bg-white/90 px-4 py-3 shadow-[0_10px_40px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-300 dark:border-slate-700/80 dark:bg-slate-900/90 ${scrolled ? "max-w-6xl shadow-[0_15px_50px_rgba(2,6,23,0.2)]" : "max-w-7xl"}`}
      >
        <a
          href="#home"
          className="text-lg font-semibold tracking-[0.3em] text-slate-900 dark:text-white"
        >
          BORUMA BRIAN
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex dark:text-slate-300">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-cyan-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkMode((value) => !value)}
            className="rounded-full border border-slate-200 bg-white/80 p-2.5 text-slate-700 transition hover:scale-105 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
          <button
            onClick={() => setMobileOpen((value) => !value)}
            className="rounded-full border border-slate-200 bg-white/80 p-2.5 text-slate-700 md:hidden dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={{
          height: mobileOpen ? "auto" : 0,
          opacity: mobileOpen ? 1 : 0,
        }}
        className="mx-auto mt-3 max-w-7xl overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 px-5 py-3 shadow-xl backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/90 md:hidden"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className="block rounded-2xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-300"
          >
            {item.label}
          </a>
        ))}
      </motion.div>
    </header>
  );
};

export default Navbar;
