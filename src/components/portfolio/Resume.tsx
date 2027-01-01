import { motion } from "framer-motion";
import { Cloud, Code2, Download, FileText } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "./Section";

type ResumeOption = {
  title: string;
  filename: string;
  href: string;
  description: string;
  buttonLabel: string;
  Icon: LucideIcon;
  accent: string;
  gradient: string;
};

const resumes: ResumeOption[] = [
  {
    title: "Software Engineer | Full Stack Developer",
    filename: "Riya_Kumari_Software_Engineer_Resume.pdf",
    href: "/resumes/Riya_Kumari_Software_Engineer_Resume.pdf",
    description:
      "Explore my software engineering skills, full-stack projects, programming knowledge, DSA and problem-solving experience.",
    buttonLabel: "Download Software Engineer Resume",
    Icon: Code2,
    accent: "#06B6D4",
    gradient: "linear-gradient(135deg,#06B6D4,#3B82F6)",
  },
  {
    title: "Cloud & DevOps Engineer",
    filename: "Riya_Kumari_Cloud_DevOps_Resume.pdf",
    href: "/resumes/Riya_Kumari_Cloud_DevOps_Resume.pdf",
    description:
      "Explore my AWS cloud projects, infrastructure automation, CI/CD pipelines, Docker, Kubernetes and DevOps experience.",
    buttonLabel: "Download Cloud & DevOps Resume",
    Icon: Cloud,
    accent: "#8B5CF6",
    gradient: "linear-gradient(135deg,#3B82F6,#8B5CF6)",
  },
];

export function Resume() {
  return (
    <Section
      id="resume"
      eyebrow="Resume"
      title="Download my |resume"
      description="Choose the version tailored to the role you're hiring for."
    >
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {resumes.map((r, i) => (
          <motion.article
            key={r.filename}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.08 }}
            className="glass group relative flex flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:shadow-[0_16px_40px_-16px_rgba(59,130,246,0.35)] sm:p-7"
          >
            <div
              className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full opacity-10 blur-3xl transition-opacity duration-300 group-hover:opacity-30"
              style={{ background: r.accent }}
            />

            <div className="relative flex items-start justify-between gap-4">
              <div
                className="grid size-12 shrink-0 place-items-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                style={{ background: `${r.accent}22`, color: r.accent }}
              >
                <r.Icon className="size-6" />
              </div>
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                <FileText className="size-3" /> PDF
              </span>
            </div>

            <h3 className="relative mt-5 font-display text-xl font-semibold leading-snug">
              {r.title}
            </h3>

            <p className="relative mb-6 mt-3 text-sm leading-relaxed text-muted-foreground">
              {r.description}
            </p>

            <a
              href={r.href}
              download={r.filename}
              className="relative mt-auto inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_-8px_rgba(59,130,246,0.5)] transition-transform duration-200 hover:scale-[1.02]"
              style={{ background: r.gradient }}
            >
              <Download className="size-4 shrink-0" />
              <span>{r.buttonLabel}</span>
            </a>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
