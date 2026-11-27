"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Award,
  Github,
  Linkedin,
  MapPin,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import {
  PROFILE,
  SKILL_GROUPS,
  PROJECTS,
  EDUCATION,
  VIRTUAL_INTERNSHIPS,
  CERTIFICATIONS,
} from "@/data/portfolio";
import { Navbar } from "./Navbar";
import { GitHubActivity } from "./GitHubActivity";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" as const } },
};

export function PortfolioView() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#08101e] text-slate-100">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 1. HERO */}
        <section className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-sky-400">
              {PROFILE.headline} · CGPA {PROFILE.cgpa}
            </p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.name}
            </h1>
            <p className="mt-3 text-xl font-medium text-slate-300">
              {PROFILE.role}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/60 hover:text-sky-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm text-slate-300 transition-colors hover:text-sky-400"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-sm text-slate-300 transition-colors hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        {/* 2. ABOUT */}
        <section id="about" className="border-t border-slate-800/80 py-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-widest text-sky-400">01 / About</p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                Engineering Focus
              </h2>
            </div>
            <div className="space-y-4 text-slate-300 lg:col-span-8">
              <p className="leading-relaxed">
                I am a B.Tech Computer Science and Engineering student at{" "}
                <span className="font-medium text-white">{PROFILE.institution}</span> (Class of{" "}
                {PROFILE.graduation}, CGPA {PROFILE.cgpa}). I enjoy designing end-to-end systems
                where backend correctness, security boundaries, and clean user interfaces work
                together.
              </p>
              <p className="leading-relaxed text-slate-400">
                Across my projects, I prioritize verifiable engineering habits: automated unit and
                integration tests, zero-error linting, GitHub Actions CI pipelines, strict
                role-based access control, and honest documentation of system capabilities and
                tradeoffs.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {PROFILE.careerTargets.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. SKILLS */}
        <section id="skills" className="border-t border-slate-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">02 / Skills</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Technical Stack
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Categorized transparently by verified project and coursework usage.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-slate-800 bg-[#0f172a] p-5"
              >
                <h3 className="text-sm font-semibold text-white">{group.category}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-2 text-sm"
                    >
                      <span className="text-slate-200">{item.name}</span>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-[11px] ${
                          item.level === "Core"
                            ? "bg-sky-500/15 text-sky-300"
                            : item.level === "Working Knowledge"
                              ? "bg-slate-800 text-slate-300"
                              : "bg-slate-800/60 text-slate-400"
                        }`}
                      >
                        {item.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* 4. FEATURED PROJECTS */}
        <section id="projects" className="border-t border-slate-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            03 / Projects
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Featured Engineering Work
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            All four repositories are public, MIT-licensed, documented, and verified with GitHub
            Actions CI.
          </p>

          <div className="mt-10 space-y-8">
            {PROJECTS.map((project) => (
              <motion.article
                key={project.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0f172a]"
              >
                <div className="grid gap-6 lg:grid-cols-12">
                  <div className="relative flex items-center justify-center bg-[#0b1322] p-4 lg:col-span-5">
                    {project.screenshot ? (
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-slate-800">
                        <Image
                          src={project.screenshot}
                          alt={project.screenshotAlt || project.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] w-full flex-col justify-between rounded-lg border border-slate-800 bg-[#08101e] p-5 font-mono text-xs text-slate-300">
                        <div className="flex items-center gap-2 text-sky-400">
                          <Terminal className="h-4 w-4" />
                          <span>javac &amp;&amp; java -ea</span>
                        </div>
                        <div className="space-y-1.5 text-slate-400">
                          <p>01-arrays · 02-strings · 03-searching · 04-sorting</p>
                          <p>05-linked-lists · 06-stacks · 07-queues · 08-trees</p>
                          <p>09-bst · 10-graphs · 11-dp · 12-recursion · 13-backtracking</p>
                          <p>14-greedy · 15-hashing · 16-heaps · 17-bits · 18-window · 19-2ptr · 20-tries</p>
                        </div>
                        <p className="text-emerald-400">
                          ✓ 51 / 51 solutions compiled &amp; passed assertions
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-sky-400">{project.language}</span>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 hover:text-sky-300"
                        >
                          View on GitHub
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>

                      <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
                      <p className="text-sm font-medium text-slate-300">{project.tagline}</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-400">
                        {project.description}
                      </p>

                      <ul className="mt-4 space-y-1.5">
                        {project.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-sm text-slate-300">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-slate-800/90 px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 5. EDUCATION & VERIFIED TRAINING */}
        <section id="education" className="border-t border-slate-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            04 / Credentials
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Education, Virtual Internships &amp; Certifications
          </h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <GraduationCap className="h-4 w-4 text-sky-400" />
                Education
              </div>
              {EDUCATION.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-xl border border-slate-800 bg-[#0f172a] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-white">{edu.institution}</h3>
                    <span className="font-mono text-xs text-slate-400">{edu.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-sky-300">{edu.degree}</p>
                  <p className="mt-1 font-mono text-xs text-emerald-400">{edu.score}</p>
                  <p className="mt-2 text-sm text-slate-400">{edu.details}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Briefcase className="h-4 w-4 text-sky-400" />
                Virtual Internships &amp; Certifications
              </div>
              {VIRTUAL_INTERNSHIPS.map((intern) => (
                <div
                  key={intern.title}
                  className="rounded-xl border border-slate-800 bg-[#0f172a] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-white">{intern.title}</h3>
                    <span className="font-mono text-xs text-slate-400">{intern.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-sky-300">{intern.organization}</p>
                  <p className="mt-2 text-sm text-slate-400">{intern.summary}</p>
                </div>
              ))}
              <div className="rounded-xl border border-slate-800 bg-[#0f172a] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Award className="h-4 w-4 text-sky-400" />
                  Certifications
                </div>
                <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                  {CERTIFICATIONS.map((cert) => (
                    <li key={cert}>• {cert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 6. GITHUB ACTIVITY */}
        <section id="github" className="border-t border-slate-800/80 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            05 / Open Source &amp; CI
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">GitHub Activity</h2>
          <p className="mt-2 text-sm text-slate-400">
            Live repository metadata from GitHub with graceful offline fallback.
          </p>
          <div className="mt-8">
            <GitHubActivity />
          </div>
        </section>

        {/* 7. RESUME & 8. CONTACT */}
        <section id="contact" className="border-t border-slate-800/80 py-16">
          <div className="rounded-2xl border border-slate-800 bg-[#0f172a] p-8 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
                  06 / Resume &amp; Contact
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Let&apos;s Connect for 2027 Engineering Roles
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  Actively preparing for Software Engineer, Full-Stack Developer, and Java
                  Developer internships and 2027 campus placements. Reach out on LinkedIn or inspect
                  my work directly on GitHub.
                </p>
                <div className="mt-4 flex items-center gap-2 text-sm text-slate-300">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={PROFILE.resumePath}
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                  <Download className="h-4 w-4" />
                  Download ATS Resume (PDF)
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/60 hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4" />
                  linkedin.com/in/dileep-kumar4321
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/60 hover:text-sky-300"
                >
                  <Github className="h-4 w-4" />
                  github.com/Dileep-4321
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js, TypeScript, and Tailwind
        CSS.
      </footer>
    </div>
  );
}
