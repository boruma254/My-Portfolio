import { motion } from "framer-motion";

const SectionHeading = ({ eyebrow, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.6 }}
    className="max-w-2xl"
  >
    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-600">
      {eyebrow}
    </p>
    <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
      {title}
    </h2>
    <p className="mt-4 text-lg leading-8 text-slate-600">{description}</p>
  </motion.div>
);

export default SectionHeading;
