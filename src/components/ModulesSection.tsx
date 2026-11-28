import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import SectionLabel from "./SectionLabel";
import BlurText from "./BlurText";


/* ── Brand icons (Simple Icons via react-icons) ── */
import {
  SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiFramer, SiThreedotjs,
  SiNodedotjs, SiExpress, SiPostgresql, SiPrisma, SiRedis, SiGraphql,
  SiGithub, SiPostman, SiFigma, SiShopify, SiOpenai,
  SiDocker, SiKubernetes, SiGithubactions, SiNginx, SiSentry,
} from "react-icons/si";

/* ── Generic icons (lucide — already installed) ── */
import { Paintbrush, Globe, Cpu, Cloud, Code2 } from "lucide-react";

/* ── Icon map keyed by skill name ── */
const iconMap: Record<string, ReactNode> = {
  // Frontend
  "TypeScript":               <SiTypescript />,
  "React":                    <SiReact />,
  "Next.js":                  <SiNextdotjs />,
  "Tailwind CSS":             <SiTailwindcss />,
  "Framer Motion":            <SiFramer />,
  "UI/UX Design Principles":  <Paintbrush size={15} strokeWidth={1.5} />,
  "Three.js / WebGL":         <SiThreedotjs />,

  // Backend
  "Node.js":                  <SiNodedotjs />,
  "Express.js":               <SiExpress />,
  "PostgreSQL":               <SiPostgresql />,
  "Prisma":                   <SiPrisma />,
  "Redis":                    <SiRedis />,
  "GraphQL APIs":             <SiGraphql />,
  "REST API Design":          <Globe size={15} strokeWidth={1.5} />,

  // Tools
  "Git & GitHub":                     <SiGithub />,
  "Postman":                          <SiPostman />,
  "Figma (UI/UX)":                    <SiFigma />,
  "Shopify":                          <SiShopify />,
  "MCP (Model Context Protocol)":     <Cpu size={15} strokeWidth={1.5} />,
  "AI Agents (LangChain, OpenAI)":    <SiOpenai />,
  "VS Code + Extensions":             <Code2 size={15} strokeWidth={1.5} />,

  // DevOps
  "Docker":                   <SiDocker />,
  "Kubernetes":               <SiKubernetes />,
  "CI/CD (GitHub Actions)":   <SiGithubactions />,
  "AWS / GCP":                <Cloud size={15} strokeWidth={1.5} />,
  "Nginx":                    <SiNginx />,
  "Monitoring (Sentry)":      <SiSentry />,
};

/* ── Brand colours shown on hover; omitted = monochrome brand, falls back to bold text ── */
const brandColor: Record<string, string> = {
  "TypeScript": "#3178C6",
  "React": "#61DAFB",
  "Tailwind CSS": "#06B6D4",
  "Framer Motion": "#0055FF",
  "UI/UX Design Principles": "#A259FF",
  "Node.js": "#5FA04E",
  "PostgreSQL": "#4169E1",
  "Redis": "#FF4438",
  "GraphQL APIs": "#E10098",
  "REST API Design": "#0EA5E9",
  "Postman": "#FF6C37",
  "Figma (UI/UX)": "#F24E1E",
  "Shopify": "#7AB55C",
  "AI Agents (LangChain, OpenAI)": "#10A37F",
  "VS Code + Extensions": "#007ACC",
  "Docker": "#2496ED",
  "Kubernetes": "#326CE5",
  "CI/CD (GitHub Actions)": "#2088FF",
  "AWS / GCP": "#FF9900",
  "Nginx": "#009639",
  "Monitoring (Sentry)": "#7553FF",
};

const categories = [
  {
    title: "FRONTEND",
    version: "v3.2",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "UI/UX Design Principles",
      "Three.js / WebGL",
    ],
  },
  {
    title: "BACKEND",
    version: "v4.0",
    skills: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Redis",
      "GraphQL APIs",
      "REST API Design",
    ],
  },
  {
    title: "TOOLS",
    version: "v2.5",
    skills: [
      "Git & GitHub",
      "Postman",
      "Figma (UI/UX)",
      "Shopify",
      "MCP (Model Context Protocol)",
      "AI Agents (LangChain, OpenAI)",
      "VS Code + Extensions",
    ],
  },
  {
    title: "DEVOPS",
    version: "v2.1",
    skills: [
      "Docker",
      "Kubernetes",
      "CI/CD (GitHub Actions)",
      "AWS / GCP",
      "Nginx",
      "Monitoring (Sentry)",
    ],
  },
];

function CategoryCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
      animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="terminal-border p-6 flex flex-col card-hover"
    >
      {/* Header row */}
      <div className="flex items-baseline justify-between mb-6 pb-4" style={{ borderBottom: "1px solid var(--theme-border-dim)" }}>
        <h3
          className="font-mono font-bold tracking-[0.12em]"
          style={{ fontSize: "18px", color: "var(--theme-text-bold)" }}
        >
          <BlurText text={category.title} trigger={isInView} delay={index * 100 + 150} />
        </h3>
        <span
          className="font-mono tracking-[0.15em]"
          style={{ fontSize: "12px", color: "var(--theme-text-faint)" }}
        >
          {category.version}
        </span>
      </div>

      {/* Skill rows */}
      <div className="flex flex-col gap-[14px]">
        {category.skills.map((skill) => (
          <div key={skill} className="skill-row flex items-center gap-3 min-w-0" style={{ "--brand": brandColor[skill] } as React.CSSProperties}>
            <span
              className="skill-row__icon shrink-0 flex items-center justify-center"
              style={{
                width: "16px",
                height: "16px",
                color: "var(--theme-text-dim)",
                fontSize: "15px",
              }}
            >
              {iconMap[skill] ?? null}
            </span>
            <span
              className="skill-row__name font-mono truncate"
              style={{ fontSize: "15px", color: "var(--theme-text-mid)" }}
            >
              {skill}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function ModulesSection() {
  return (
    <section id="modules" className="relative pt-24 pb-12 px-6 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <SectionLabel text="SEQ_02 // SKILLS" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.title} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
