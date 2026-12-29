import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  Phone,
  Terminal,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CopyButton } from "@/components/CopyButton";
import { RetroWindow } from "@/components/RetroWindow";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { TrackedResumeLink } from "@/components/TrackedResumeLink";
import { getPortfolioData, type PortfolioVariant } from "@/data/portfolio";

export function PortfolioView({ variant }: { variant: PortfolioVariant }) {
  const data = getPortfolioData(variant);

  return (
    <div
      data-theme={variant}
      className="relative min-h-screen overflow-x-hidden bg-[var(--bg-page)] text-[var(--text-primary)]"
    >
      {/* Theme-Aware Grid + Ambient Glow + CRT Texture */}
      <div className="pointer-events-none fixed inset-0 retro-grid" />
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[480px] retro-glow" />
      <div className="pointer-events-none fixed inset-0 crt-scanlines opacity-20" />

      <Navbar variant={variant} />

      <main className="relative mx-auto max-w-6xl px-3.5 pb-20 pt-6 sm:px-6 sm:pb-24 sm:pt-14">
        {/* Top Boot Status Strip */}
        <div className="mb-6 flex flex-col gap-2 border border-[var(--accent-primary)]/35 bg-[var(--bg-surface)] px-3.5 py-2.5 text-[11px] sm:mb-8 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:text-xs">
          <div className="flex items-start gap-2 text-[var(--accent-bright)] sm:items-center sm:gap-2.5">
            <span className="mt-1 inline-block h-2 w-2 shrink-0 animate-pulse bg-[var(--accent-primary)] sm:mt-0" />
            <span className="font-bold leading-snug tracking-wide sm:tracking-wider">
              SYS.STATUS: ONLINE {"//"} {data.statusBanner}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[var(--text-muted)]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
            <span className="leading-snug">{data.location}</span>
          </div>
        </div>

        {/* Hero Section */}
        <section
          id="about"
          className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8"
        >
          <div className="min-w-0 lg:col-span-7">
            <RetroWindow
              title={`C:\\USERS\\NITHISH\\${variant.toUpperCase()}\\ABOUT.EXE`}
              accent="gold"
              badge={variant === "abroad" ? "EU / ABROAD" : "INDIA"}
            >
              <div className="p-4 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-secondary)] sm:text-xs">
                  &gt; WHOAMI
                </p>
                <h1 className="font-pixel mt-2.5 break-words text-base leading-relaxed text-[var(--accent-bright)] sm:mt-3 sm:text-2xl lg:text-3xl">
                  {data.name}
                </h1>
                <p className="mt-3 border-l-2 border-[var(--accent-primary)] pl-3 text-xs font-semibold leading-relaxed text-[var(--text-primary)] sm:pl-3.5 sm:text-base">
                  {data.role} · {data.tagline}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:mt-5 sm:text-sm">
                  {data.summary}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <a
                    href="#projects"
                    className="retro-btn col-span-2 inline-flex items-center justify-center gap-2 border border-[var(--text-primary)]/30 bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-page)] hover:bg-[var(--accent-bright)] sm:col-span-1"
                  >
                    VIEW PROJECTS
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <TrackedResumeLink
                    href={data.resumePath}
                    variant={variant}
                    location="hero"
                    className="retro-btn col-span-2 inline-flex items-center justify-center gap-2 border border-[var(--accent-primary)]/60 bg-[var(--accent-primary)]/10 px-4 py-2.5 text-xs font-bold text-[var(--accent-bright)] hover:bg-[var(--accent-primary)]/20 sm:col-span-1"
                  >
                    <Download className="h-4 w-4" />
                    RESUME.PDF
                  </TrackedResumeLink>
                  <a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn inline-flex items-center justify-center gap-2 border border-[var(--text-secondary)]/30 bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)]"
                  >
                    <GitHubIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                    GITHUB
                  </a>
                  <a
                    href={data.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn inline-flex items-center justify-center gap-2 border border-[var(--text-secondary)]/30 bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)]"
                  >
                    <LinkedInIcon className="h-4 w-4 text-[var(--accent-primary)]" />
                    LINKEDIN
                  </a>
                </div>
              </div>
            </RetroWindow>
          </div>

          {/* Terminal Profile & Direct Contact Card */}
          <div className="min-w-0 lg:col-span-5">
            <RetroWindow
              title="TERMINAL // PROFILE.JSON"
              accent="secondary"
              badge="UTF-8"
            >
              <div className="p-4 sm:p-5">
                <pre className="max-w-full overflow-x-auto text-[11px] leading-5 text-[var(--text-secondary)] sm:text-xs sm:leading-6">
                  <code>
                    <span className="text-[var(--text-muted)]">{"{"}</span>
                    {"\n  "}
                    <span className="text-[var(--accent-bright)]">
                      &quot;name&quot;
                    </span>
                    :{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;{data.name}&quot;
                    </span>
                    ,{"\n  "}
                    <span className="text-[var(--accent-bright)]">
                      &quot;target&quot;
                    </span>
                    :{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;{data.terminalTarget}&quot;
                    </span>
                    ,{"\n  "}
                    <span className="text-[var(--accent-bright)]">
                      &quot;stack&quot;
                    </span>
                    : [{"\n    "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Java 21&quot;
                    </span>
                    ,{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Spring Boot 4&quot;
                    </span>
                    ,{"\n    "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Python / FastAPI&quot;
                    </span>
                    ,{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Kafka&quot;
                    </span>
                    {"\n  "}],{"\n  "}
                    <span className="text-[var(--accent-bright)]">
                      &quot;cloud&quot;
                    </span>
                    : [
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Azure AKS&quot;
                    </span>
                    ,{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Kubernetes&quot;
                    </span>
                    ,{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;Docker&quot;
                    </span>
                    ],{"\n  "}
                    <span className="text-[var(--accent-bright)]">
                      &quot;email&quot;
                    </span>
                    :{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;{data.email}&quot;
                    </span>
                    ,{"\n  "}
                    <span className="text-[var(--accent-bright)]">
                      &quot;phone&quot;
                    </span>
                    :{" "}
                    <span className="text-[var(--accent-secondary)]">
                      &quot;{data.phone}&quot;
                    </span>
                    {data.ielts && (
                      <>
                        ,{"\n  "}
                        <span className="text-[var(--accent-bright)]">
                          &quot;ielts&quot;
                        </span>
                        :{" "}
                        <span className="text-[var(--accent-secondary)]">
                          &quot;{data.ielts.score} ({data.ielts.year})&quot;
                        </span>
                      </>
                    )}
                    {"\n"}
                    <span className="text-[var(--text-muted)]">{"}"}</span>
                  </code>
                </pre>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--accent-primary)]/25 pt-4 sm:flex sm:flex-wrap">
                  <a
                    href={`mailto:${data.email}`}
                    className="retro-btn inline-flex items-center justify-center gap-1.5 border border-[var(--accent-bright)] bg-[var(--accent-primary)] px-3 py-2 text-xs font-bold text-[var(--bg-page)] hover:bg-[var(--accent-bright)]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    EMAIL ME
                  </a>
                  <a
                    href={`tel:${data.phone.replace(/\s+/g, "")}`}
                    className="retro-btn inline-flex items-center justify-center gap-1.5 border border-[var(--accent-primary)]/45 bg-[var(--bg-elevated)] px-3 py-2 text-xs font-bold text-[var(--accent-bright)]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    CALL
                  </a>
                </div>
              </div>
            </RetroWindow>
          </div>
        </section>

        {/* System Benchmarks / Metrics */}
        <section className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {data.metrics.map((metric) => (
            <div
              key={metric.label}
              className="retro-shadow min-w-0 border border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] p-4 transition hover:border-[var(--accent-bright)] sm:p-5"
            >
              <div className="font-pixel text-base text-[var(--accent-bright)] sm:text-xl">
                {metric.value}
              </div>
              <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[var(--accent-secondary)] sm:mt-2.5 sm:text-xs">
                {metric.label}
              </div>
              <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)] sm:mt-1.5 sm:text-xs">
                {metric.detail}
              </p>
            </div>
          ))}
        </section>

        {/* Experience Section */}
        <section id="experience" className="mt-14 scroll-mt-20 sm:mt-16">
          <div className="mb-5 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--accent-primary)] sm:h-5 sm:w-5" />
            <h2 className="font-pixel text-sm text-[var(--accent-bright)] sm:text-lg">
              EXPERIENCE.DIR
            </h2>
          </div>

          <div className="space-y-5 sm:space-y-6">
            {data.experience.map((exp) => (
              <RetroWindow
                key={exp.company}
                title={`ROLE // ${exp.company.toUpperCase()}`}
                accent="ivory"
                badge={exp.period}
              >
                <div className="p-4 sm:p-6">
                  <h3 className="text-base font-bold text-[var(--accent-bright)] sm:text-lg">
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--accent-secondary)]">
                    @ {exp.company}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="shrink-0 font-bold text-[var(--accent-primary)]">
                          &gt;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--accent-primary)]/35 bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-bright)] sm:px-2.5 sm:py-1"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </RetroWindow>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="mt-14 scroll-mt-20 sm:mt-16">
          <div className="mb-5 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--accent-secondary)] sm:h-5 sm:w-5" />
            <h2 className="font-pixel text-sm text-[var(--accent-bright)] sm:text-lg">
              PROJECTS/
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {data.projects.map((project) => (
              <RetroWindow
                key={project.title}
                title={`${project.title.toUpperCase().replace(/\s+/g, "_")}.APP`}
                accent="gold"
                badge={project.category}
                className="flex flex-col"
              >
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="text-base font-bold text-[var(--accent-bright)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[var(--accent-secondary)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-primary)]">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text-muted)]">
                      {project.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="shrink-0 text-[var(--accent-primary)]">
                            *
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 space-y-4 border-t border-[var(--accent-primary)]/25 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[var(--text-secondary)]/25 bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-btn inline-flex items-center gap-1.5 border border-[var(--accent-primary)]/50 bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-bold text-[var(--accent-bright)] hover:border-[var(--accent-bright)]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        VIEW REPO
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </RetroWindow>
            ))}
          </div>
        </section>

        {/* Skills & Education */}
        <section id="skills" className="mt-14 scroll-mt-20 sm:mt-16">
          <div className="mb-5 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--accent-primary)] sm:h-5 sm:w-5" />
            <h2 className="font-pixel text-sm text-[var(--accent-bright)] sm:text-lg">
              TECH_STACK.CFG
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {data.skills.map((group) => (
              <RetroWindow
                key={group.category}
                title={group.category.toUpperCase()}
                accent="ivory"
              >
                <div className="flex flex-wrap gap-1.5 p-4 sm:gap-2 sm:p-5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-[var(--text-secondary)]/25 bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)] sm:text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </RetroWindow>
            ))}
          </div>

          <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
            <RetroWindow
              title="EDUCATION.TXT"
              accent="secondary"
              badge={`CGPA ${data.education.cgpa}`}
            >
              <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
                <div>
                  <h3 className="text-sm font-bold text-[var(--accent-bright)] sm:text-base">
                    {data.education.degree}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {data.education.institution}
                  </p>
                </div>
                <span className="w-fit border border-[var(--accent-primary)]/40 bg-[var(--bg-elevated)] px-3 py-1 text-xs font-bold text-[var(--accent-bright)]">
                  {data.education.period}
                </span>
              </div>
            </RetroWindow>

            {data.ielts && (
              <RetroWindow
                title="ENGLISH_PROFICIENCY.TXT"
                accent="gold"
                badge={data.ielts.score}
              >
                <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--accent-bright)] sm:text-base">
                      {data.ielts.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      Overall Score: {data.ielts.score}
                    </p>
                  </div>
                  <span className="w-fit border border-[var(--accent-primary)]/40 bg-[var(--bg-elevated)] px-3 py-1 text-xs font-bold text-[var(--accent-bright)]">
                    Taken: {data.ielts.year}
                  </span>
                </div>
              </RetroWindow>
            )}
          </div>
        </section>

        {/* Contact & Websites Section */}
        <section id="contact" className="mt-14 scroll-mt-20 sm:mt-16">
          <div className="mb-5 flex items-center gap-2.5 sm:mb-6 sm:gap-3">
            <Terminal className="h-4 w-4 shrink-0 text-[var(--accent-primary)] sm:h-5 sm:w-5" />
            <h2 className="font-pixel text-sm text-[var(--accent-bright)] sm:text-lg">
              CONTACT_ME.SH
            </h2>
          </div>

          <RetroWindow
            title={`C:\\USERS\\NITHISH\\${variant.toUpperCase()}\\CONTACT_TERMINAL.SH`}
            accent="gold"
            badge="READY"
          >
            <div className="grid gap-6 p-4 sm:gap-8 sm:p-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--accent-secondary)] sm:text-xs">
                  &gt; ESTABLISH CONNECTION
                </p>
                <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {data.contactHeadline}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {data.contactDescription}
                </p>

                <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-3">
                  <a
                    href={`mailto:${data.email}`}
                    className="retro-btn inline-flex w-full items-center justify-center gap-2 border border-[var(--accent-bright)] bg-[var(--accent-primary)] px-4 py-2.5 text-xs font-bold text-[var(--bg-page)] hover:bg-[var(--accent-bright)] sm:w-auto"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    SEND EMAIL
                  </a>
                  <CopyButton
                    value={data.email}
                    label={`COPY: ${data.email}`}
                    className="w-full sm:w-auto"
                  />
                  <CopyButton
                    value={data.phone}
                    label={`CALL: ${data.phone}`}
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>

              {/* Websites & Direct Channels */}
              <div className="min-w-0 space-y-3 border-t border-[var(--accent-primary)]/25 pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-bright)]">
                  WEBSITES &amp; CHANNELS
                </p>

                <a
                  href={data.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-btn flex items-center justify-between gap-2 border border-[var(--text-secondary)]/30 bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span className="truncate">github.com/codewithnithish</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={data.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="retro-btn flex items-center justify-between gap-2 border border-[var(--text-secondary)]/30 bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-bright)]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <LinkedInIcon className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                    <span className="truncate">linkedin.com/in/nithishanand</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                <a
                  href={`tel:${data.phone.replace(/\s+/g, "")}`}
                  className="retro-btn flex items-center justify-between gap-2 border border-[var(--text-secondary)]/30 bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                    <span className="truncate">{data.phone}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>

                <TrackedResumeLink
                  href={data.resumePath}
                  variant={variant}
                  location="contact"
                  className="retro-btn flex items-center justify-between gap-2 border border-[var(--accent-primary)]/50 bg-[var(--accent-primary)]/10 px-3.5 py-2.5 text-xs font-bold text-[var(--accent-bright)] hover:bg-[var(--accent-primary)]/20"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <Download className="h-4 w-4 shrink-0" />
                    <span className="truncate">Download Resume (PDF)</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </TrackedResumeLink>
              </div>
            </div>
          </RetroWindow>
        </section>
      </main>

      <footer className="relative border-t border-[var(--accent-primary)]/30 bg-[var(--bg-header)] py-6 text-center text-[11px] text-[var(--text-muted)] sm:text-xs">
        <div className="mx-auto max-w-6xl px-4">
          [ © 2026 {data.name.toUpperCase()} {"//"} {variant.toUpperCase()}{" "}
          EDITION {"//"} BUILT WITH NEXT.JS &amp; TAILWIND CSS ]
        </div>
      </footer>
    </div>
  );
}
