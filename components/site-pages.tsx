"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import {
  profile,
  publications,
  projects,
  type Project,
  type Publication,
} from "@/lib/profile";
import { useSite } from "./site-shell";
import ResearchArt from "./research-art";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="page-intro">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      {children ? <div className="page-lead">{children}</div> : null}
    </div>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? "↗" : "→"}</span>;
}

function ContactBand() {
  const { lang } = useSite();
  return (
    <section className="contact-band" aria-labelledby="contact-band-title">
      <div>
        <p className="eyebrow">
          {lang === "en" ? "KEEP THE CONVERSATION GOING" : "让交流继续"}
        </p>
        <h2 id="contact-band-title">
          {lang === "en"
            ? "An idea worth exploring?"
            : "有什么值得一起探索的想法？"}
        </h2>
        <p>
          {lang === "en"
            ? "I’m always glad to hear about thoughtful research, collaborations, and interesting questions."
            : "欢迎交流研究想法、合作机会，也欢迎分享一个有趣的问题。"}
        </p>
      </div>
      <a href={`mailto:${profile.email}`} className="text-link">
        {profile.email} <Arrow diagonal />
      </a>
    </section>
  );
}

export { default as HomePage } from "./home-page";

function AuthorList({ authors }: { authors: string }) {
  const fragments = authors.split(profile.name);
  return (
    <>
      {fragments.map((fragment, index) => (
        <span key={index}>
          {fragment}
          {index < fragments.length - 1 ? <strong>{profile.name}</strong> : null}
        </span>
      ))}
    </>
  );
}

function Citation({ publication }: { publication: Publication }) {
  const { lang } = useSite();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">(
    "idle",
  );
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  if (!publication.bibtex) return null;

  async function copy() {
    try {
      if (!navigator.clipboard?.writeText)
        throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(publication.bibtex);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
      window.setTimeout(() => {
        fieldRef.current?.focus();
        fieldRef.current?.select();
      }, 0);
    }
  }

  return (
    <details className="citation">
      <summary>
        BibTeX <span aria-hidden="true">+</span>
      </summary>
      <div>
        <pre tabIndex={0}>{publication.bibtex}</pre>
        <button type="button" className="small-link" onClick={copy}>
          {copyState === "copied"
            ? lang === "en"
              ? "Copied ✓"
              : "已复制 ✓"
            : lang === "en"
              ? "Copy citation"
              : "复制引用"}
        </button>
        <p
          aria-live="polite"
          className={copyState === "manual" ? "editorial-note" : "sr-only"}
        >
          {copyState === "manual"
            ? lang === "en"
              ? "Select and copy the citation below. Your browser did not allow clipboard access."
              : "浏览器未允许直接复制，请选中下方引用后手动复制。"
            : copyState === "copied"
              ? lang === "en"
                ? "Citation copied to clipboard."
                : "引用已复制到剪贴板。"
              : ""}
        </p>
        {copyState === "manual" ? (
          <textarea
            ref={fieldRef}
            readOnly
            value={publication.bibtex}
            rows={8}
            aria-label={
              lang === "en"
                ? "BibTeX citation to copy manually"
                : "可手动复制的 BibTeX 引用"
            }
            onFocus={(event) => event.currentTarget.select()}
          />
        ) : null}
      </div>
    </details>
  );
}

function PublicationEntry({
  publication,
  index,
}: {
  publication: Publication;
  index: number;
}) {
  const { lang } = useSite();
  const hasLinks = Boolean(publication.url || publication.codeUrl);
  return (
    <article className="publication" id={publication.id}>
      <div className="publication-side">
        <span className="eyebrow">{publication.year}</span>
        <ResearchArt kind={publication.artKind} />
        <span className="figure-label">
          FIG. {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="publication-main">
        <div className="publication-meta">
          <span>{publication.tag}</span>
          <span
            className={`status-pill ${
              publication.statusTone === "accepted" ? "is-accepted" : "is-review"
            }`}
          >
            {publication.venue[lang]}
          </span>
        </div>
        <h2>{publication.title}</h2>
        {publication.authors ? (
          <p className="authors">
            <AuthorList authors={publication.authors} />
          </p>
        ) : null}
        <p className="author-role">{publication.role[lang]}</p>
        <p>{publication.abstract[lang]}</p>
        <details className="contribution">
          <summary>
            {lang === "en" ? "My contribution" : "我的贡献"}{" "}
            <span aria-hidden="true">+</span>
          </summary>
          <p>{publication.contribution[lang]}</p>
        </details>
        {hasLinks ? (
          <div className="publication-links">
            {publication.url ? (
              <a
                href={publication.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                {lang === "en" ? "Read the paper (arXiv)" : "阅读论文（arXiv）"}{" "}
                <Arrow diagonal />
              </a>
            ) : null}
            {publication.codeUrl ? (
              <a
                href={publication.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link secondary-link"
              >
                {lang === "en" ? "Code (GitHub)" : "开源代码（GitHub）"}{" "}
                <Arrow diagonal />
              </a>
            ) : null}
          </div>
        ) : null}
        <Citation publication={publication} />
      </div>
    </article>
  );
}

export function ResearchPage() {
  const { lang } = useSite();
  const [filter, setFilter] = useState("all");
  const filters = Array.from(
    new Map(
      publications.map((publication) => [publication.tag, publication.tagLabel]),
    ).entries(),
  );
  const filtered = publications.filter(
    (publication) => filter === "all" || publication.tag === filter,
  );
  return (
    <div className="page-width">
      <PageIntro
        eyebrow={lang === "en" ? "01 / RESEARCH" : "01 / 研究"}
        title={
          lang === "en"
            ? "Model training and evaluation"
            : "模型训练与评测"
        }
      >
        {lang === "en"
          ? "I’m working with Zhipu on medical LLM post-training, from data synthesis and reinforcement learning to evaluation across medical benchmarks. My papers cover CAD generation metrics, language model safety and efficient inference."
          : "我正与智谱合作开展医疗大模型后训练，重点关注数据合成、强化学习与多医疗基准评测。下方论文涵盖 CAD 生成模型评测指标、大模型安全与高效推理。"}
        <p>
          <Link className="text-link" href="/projects#med-env-scaling">
            {lang === "en" ? "Med Env Scaling project" : "查看 Med Env Scaling 项目"} <Arrow />
          </Link>
        </p>
      </PageIntro>
      <div
        className="filter-tabs"
        role="group"
        aria-label={lang === "en" ? "Filter research by topic" : "按研究主题筛选"}
      >
        <button
          type="button"
          className={filter === "all" ? "selected" : ""}
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
        >
          {lang === "en" ? "All work" : "全部研究"}
          <span>{publications.length}</span>
        </button>
        {filters.map(([tag, tagLabel]) => (
          <button
            key={tag}
            type="button"
            className={filter === tag ? "selected" : ""}
            aria-pressed={filter === tag}
            onClick={() => setFilter(tag)}
          >
            {lang === "en" ? tag : tagLabel.zh}
            <span>
              {publications.filter((publication) => publication.tag === tag).length}
            </span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {lang === "en"
          ? `${filtered.length} research entries shown`
          : `显示 ${filtered.length} 项研究`}
      </p>
      <div className="publications">
        {filtered.map((publication) => (
          <PublicationEntry
            key={publication.id}
            publication={publication}
            index={publications.indexOf(publication)}
          />
        ))}
      </div>
      <div className="editorial-note">
        <p>
          {lang === "en"
            ? "My engineering work includes a medical insurance review agent and Paseo plugins."
            : "工程项目包括医保特药审核智能体和 Paseo 开发者插件。"}
        </p>
        <Link href="/projects" className="text-link">
          {lang === "en" ? "Explore projects" : "浏览项目"}{" "}
          <Arrow />
        </Link>
      </div>
      <ContactBand />
    </div>
  );
}

export function ProjectsPage() {
  const { lang } = useSite();
  const activeProjects = projects.filter((p) => p.stage === "active");
  const groups: { stage: Project["stage"]; title: string }[] = [
    { stage: "engineering", title: lang === "en" ? "Engineering & open source" : "工程交付与开源" },
    { stage: "archived", title: lang === "en" ? "Past research experience" : "过往科研经历" },
    { stage: "graduated", title: lang === "en" ? "Research papers" : "论文项目" },
  ];
  const conjectures = projects.filter((p) => p.stage === "conjecture");

  return (
    <div className="page-width">
      <PageIntro
        eyebrow={lang === "en" ? "02 / PROJECTS" : "02 / 项目"}
        title={lang === "en" ? "AI systems and tools" : "AI 系统与工具"}
      >
        {lang === "en"
          ? "My current focus is medical LLM post-training. I also build agents for healthcare workflows and open-source tools for developers."
          : "当前重点是医疗大模型后训练。我也关注智能体如何融入医疗工作流程，并为开发者构建开源工具。"}
      </PageIntro>

      <section className="project-group" aria-labelledby="active-projects-heading">
        <div className="project-group__header">
          <p className="eyebrow" id="active-projects-heading">
            {lang === "en" ? "Current focus" : "当前重点"}
          </p>
        </div>
        <div className="project-list">
          {activeProjects.map((project) => (
            <article className="project-item" id={project.id} key={project.id}>
              <figure className="project-image">
                <ResearchArt
                  kind={project.kind}
                  className="project-plate"
                  label={project.subtitle[lang]}
                />
                <figcaption className="figure-caption">
                  <span>PLATE {project.number}</span>
                  <span>{project.subtitle[lang]}</span>
                </figcaption>
              </figure>
              <div className="project-text">
                <div className="publication-meta">
                  <span>
                    {project.number} /{" "}
                    {lang === "en" ? "LLM POST-TRAINING" : "大模型后训练"}
                  </span>
                  <span className="status-label is-active">
                    {project.status[lang]}
                  </span>
                </div>
                <h2>{project.title[lang]}</h2>
                <p className="muted project-subtitle">
                  {project.subtitle[lang]}
                </p>
                <p>{project.description[lang]}</p>
                {project.milestones ? (
                  <ol className="project-milestones">
                    {project.milestones.map((m, idx) => (
                      <li key={m.phase.en}>
                        <span className="milestone-num">0{idx + 1}</span>
                        <div>
                          <strong>{m.phase[lang]}</strong>
                          <p>{m.text[lang]}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                ) : null}
                <ul
                  className="tags"
                  aria-label={lang === "en" ? "Project topics" : "项目主题"}
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <a
                  className="small-link"
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    project.subtitle.en,
                  )}`}
                >
                  {lang === "en" ? "Discuss this project" : "交流这个项目"}{" "}
                  <Arrow diagonal />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {groups.map(({ stage, title }) => (
        <section className="project-group" key={stage} aria-labelledby={`${stage}-heading`}>
          <div className="project-group__header">
            <h2 className="eyebrow" id={`${stage}-heading`}>{title}</h2>
          </div>
          <div className="graduated-list">
            {projects.filter((project) => project.stage === stage).map((project) => (
              <article
                className="graduated-card"
                id={project.id}
                key={project.id}
              >
                <div className="graduated-card__art">
                  <ResearchArt kind={project.kind} />
                </div>
                <div className="graduated-card__body">
                  <div className="publication-meta">
                    <span>
                      {project.number} / {project.experience?.period ?? project.subtitle[lang]}
                    </span>
                    <span className="status-label is-graduated">
                      {project.status[lang]}
                    </span>
                  </div>
                  <h3>{project.title[lang]}</h3>
                  {stage !== "engineering" && <p>{project.description[lang]}</p>}
                  <p>{project.details[lang]}</p>
                  <ul
                    className="tags"
                    aria-label={lang === "en" ? "Project topics" : "项目主题"}
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  {project.links ? (
                    <div className="graduated-links">
                      {project.links.map((link) =>
                        link.external ? (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="small-link"
                          >
                            {link.label[lang]} <Arrow diagonal />
                          </a>
                        ) : (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="small-link is-primary"
                          >
                            {link.label[lang]} <Arrow />
                          </Link>
                        ),
                      )}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {conjectures.length > 0 ? (
        <section
          className="project-group conjecture-group"
          aria-labelledby="conjectures-heading"
        >
          <div className="project-group__header">
            <p className="eyebrow" id="conjectures-heading">
              {lang === "en" ? "OPEN CONJECTURES" : "开放猜想"}
            </p>
            <span>
              {lang === "en"
                ? "Recorded intuitions — not currently under active investment"
                : "仅作猜想记录 · 目前暂未投入实验资源"}
            </span>
          </div>
          <div className="conjecture-list">
            {conjectures.map((project) => (
              <article
                className="conjecture-card"
                id={project.id}
                key={project.id}
              >
                <div className="conjecture-card__art">
                  <ResearchArt kind="loops" label={project.subtitle[lang]} />
                </div>
                <div className="conjecture-card__body">
                  <div className="publication-meta">
                    <span>
                      {project.number} /{" "}
                      {lang === "en" ? "CONJECTURE NOTE" : "研究猜想"}
                    </span>
                    <span className="status-label is-conjecture">
                      {project.status[lang]}
                    </span>
                  </div>
                  <h3>{project.title[lang]}</h3>
                  <p className="muted project-subtitle">
                    {project.subtitle[lang]}
                  </p>
                  <p>{project.description[lang]}</p>
                  <p className="conjecture-detail">{project.details[lang]}</p>
                  <ul
                    className="tags"
                    aria-label={lang === "en" ? "Conjecture topics" : "猜想主题"}
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <ContactBand />
    </div>
  );
}

function EducationTimeline() {
  const { lang } = useSite();
  return (
    <>
      <div className="timeline-row">
        <span>{profile.education.period}</span>
        <div>
          <h3>{profile.education.school[lang]}</h3>
          <p>{profile.education.detail[lang]}</p>
          <p className="muted">{profile.education.note[lang]}</p>
        </div>
      </div>
      {projects.map((project) => project.experience && (
        <div className="timeline-row" key={project.id}>
          <span>
            {project.experience.period}
            <small>{project.status[lang]}</small>
          </span>
          <div>
            <h3>
              <Link href={`/projects#${project.id}`}>{project.experience.role[lang]} <Arrow /></Link>
            </h3>
            <p>{project.stage === "archived" ? project.description[lang] : project.details[lang]}</p>
          </div>
        </div>
      ))}
    </>
  );
}

export function AboutPage() {
  const { lang } = useSite();
  return (
    <div className="page-width">
      <PageIntro
        eyebrow={lang === "en" ? "04 / ABOUT" : "04 / 关于"}
        title={lang === "en" ? "Hello, I’m Shiteng." : "你好，我是路仕腾。"}
      >
        {lang === "en"
          ? "I work on LLM post-training and build AI tools for healthcare and software development."
          : "我专注于大模型后训练，也为医保审核人员和软件开发者构建 AI 工具。"}
      </PageIntro>
      <div className="about-grid">
        <figure className="about-photo">
          <img
            src="/images/shiteng-hiking.png"
            alt={
              lang === "en"
                ? "Shiteng Lu hiking among trees and misty mountains"
                : "路仕腾在林木与云雾环绕的山间徒步"
            }
            width="1086"
            height="1448"
          />
          <figcaption className="figure-caption">
            {lang === "en"
              ? "A moment outside the notebook."
              : "手记之外，山野之间。"}
          </figcaption>
        </figure>
        <div className="about-text">
          <p className="eyebrow">
            {profile.name} / {profile.nameZh}
          </p>
          <h2>
            {lang === "en"
              ? "How does a model fit into a workflow?"
              : "模型如何融入日常工作？"}
          </h2>
          <p>{profile.bio[lang]}</p>
          <p>
            {lang === "en"
              ? "At Huaxi Shuyi, I built a workbench for reviewing specialty drug coverage. My current work with Zhipu looks at what models need to learn to support clinical decisions and patient conversations."
              : "在华西数医，我为审核人员开发了医保特药审核工作台。在与智谱合作的项目中，我关注模型需要学会什么，才能更好地支持临床决策与患者交互。"}
          </p>
          <div className="interest-block">
            <h3>
              {lang === "en" ? "Areas of interest" : "正在关注的方向"}
            </h3>
            <ul className="tags">
              {profile.interests.map((interest) => (
                <li key={interest.en}>{interest[lang]}</li>
              ))}
            </ul>
            <p>
              {lang === "en"
                ? "I also develop Paseo plugins for coordinating agents and switching providers, and contribute to CC Switch."
                : "我也为 Paseo 开发多智能体协作与模型服务商切换插件，也参与了开源项目 CC Switch。"}
              {" "}<Link className="small-link" href="/projects#paseo">Paseo <Arrow /></Link>
            </p>
          </div>
          <div className="about-contact">
            <a className="text-link" href={`mailto:${profile.email}`}>
              {profile.email} <Arrow diagonal />
            </a>
            <Link className="text-link" href="/cv">
              {lang === "en" ? "Curriculum vitae" : "个人简历"} <Arrow />
            </Link>
            {profile.socialLinks.map((link) => (
              <a
                key={link.url}
                className="text-link"
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <Arrow diagonal />
              </a>
            ))}
          </div>
        </div>
      </div>
      <section
        className="education-section"
        aria-labelledby="about-education-title"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">{lang === "en" ? "THE PATH SO FAR" : "求学与实践"}</p>
            <h2 id="about-education-title">
              {lang === "en" ? "Education & experience" : "教育与经历"}
            </h2>
          </div>
          <Link href="/cv" className="small-link">
            {lang === "en" ? "View full CV" : "查看完整简历"} <Arrow />
          </Link>
        </div>
        <EducationTimeline />
      </section>
      <ContactBand />
    </div>
  );
}

export function CvPage() {
  const { lang } = useSite();
  const cvProjects = projects.filter((project) => project.stage === "engineering" && !project.experience);
  return (
    <div className="page-width cv-page">
      <div className="cv-toolbar">
        <p>
          {lang === "en"
            ? "Education, AI engineering experience, research papers and open-source work."
            : "教育背景、AI 工程与科研经历、论文及开源贡献。"}
        </p>
        <button
          type="button"
          className="button outline"
          onClick={() => window.print()}
        >
          {lang === "en" ? "Print / Save PDF" : "打印 / 保存 PDF"}{" "}
          <span aria-hidden="true">↓</span>
        </button>
      </div>
      <article className="cv-paper">
        <header className="cv-heading">
          <p className="eyebrow">CURRICULUM VITAE</p>
          <h1>
            {profile.name}{" "}
            <span className="chinese-name">{profile.nameZh}</span>
          </h1>
          <p className="cv-role">{profile.role[lang]}</p>
          <div className="cv-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span aria-hidden="true">·</span>
            <a href={profile.siteUrl} target="_blank" rel="noopener noreferrer">
              uestc-simon.github.io
            </a>
            {profile.socialLinks.map((link) => (
              <span className="cv-link-item" key={link.url}>
                <span aria-hidden="true">·</span>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </header>

        <section aria-labelledby="cv-interests">
          <h2 id="cv-interests">
            {lang === "en" ? "Engineering & research focus" : "工程与研究方向"}
          </h2>
          <p>{profile.interests.map((interest) => interest[lang]).join(" · ")}</p>
        </section>

        <section aria-labelledby="cv-education">
          <h2 id="cv-education">
            {lang === "en" ? "Education & experience" : "教育与经历"}
          </h2>
          <EducationTimeline />
        </section>

        <section aria-labelledby="cv-publications">
          <h2 id="cv-publications">
            {lang === "en" ? "Publications & manuscripts" : "论文与研究稿件"}
          </h2>
          {publications.map((publication) => (
            <div key={publication.id} className="timeline-row">
              <span>{publication.year}</span>
              <div>
                <h3>{publication.title}</h3>
                {publication.authors ? (
                  <p>
                    <AuthorList authors={publication.authors} />
                  </p>
                ) : null}
                <p className="author-role">
                  {publication.venue[lang]} · {publication.role[lang]}
                </p>
                <p>{publication.contribution[lang]}</p>
                {publication.url || publication.codeUrl ? (
                  <div className="cv-pub-links">
                    {publication.url ? (
                      <a
                        className="small-link"
                        href={publication.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {lang === "en" ? "Paper (arXiv)" : "论文（arXiv）"}{" "}
                        <Arrow diagonal />
                      </a>
                    ) : null}
                    {publication.codeUrl ? (
                      <a
                        className="small-link"
                        href={publication.codeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {lang === "en" ? "Code (GitHub)" : "代码（GitHub）"}{" "}
                        <Arrow diagonal />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="cv-projects">
          <h2 id="cv-projects">
            {lang === "en"
              ? "Open-source contributions"
              : "开源贡献"}
          </h2>
          {cvProjects.map((project) => (
            <div className="timeline-row" key={project.id}>
              <span>{project.status[lang]}</span>
              <div>
                <h3><Link href={`/projects#${project.id}`}>{project.title[lang]} <Arrow /></Link></h3>
                <p>{project.details[lang]}</p>
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="cv-awards">
          <h2 id="cv-awards">
            {lang === "en" ? "Selected awards" : "所获奖励"}
          </h2>
          {profile.awards.map((award) => (
            <div className="award-row" key={`${award.year}-${award.title.en}`}>
              <span>{award.year}</span>
              <div>
                <strong>{award.title[lang]}</strong>
                <span className="muted">{award.org[lang]}</span>
              </div>
            </div>
          ))}
        </section>

        <section aria-labelledby="cv-skills">
          <h2 id="cv-skills">
            {lang === "en" ? "Tools & skills" : "工具与技能"}
          </h2>
          <p>{profile.skills.join(" · ")}</p>
        </section>

        <p className="cv-updated">
          {lang === "en" ? "Last updated" : "最近更新"}: {profile.updated}
        </p>
      </article>
    </div>
  );
}

export function NotFoundPage() {
  const { lang } = useSite();
  return (
    <div className="page-width not-found">
      <p className="eyebrow">
        404 / {lang === "en" ? "A MISSING PAGE" : "暂未找到"}
      </p>
      <h1>
        {lang === "en" ? "An uncharted page." : "这一页，还未被写下。"}
      </h1>
      <p>
        {lang === "en"
          ? "This page may have moved, or the address may be incomplete. There are still plenty of questions to explore."
          : "页面可能已经移动，或者地址尚不完整。还有许多问题，值得继续探索。"}
      </p>
      <div className="hero-actions">
        <Link href="/" className="button primary">
          {lang === "en" ? "Back to home" : "返回首页"} <Arrow />
        </Link>
        <Link href="/research" className="button outline">
          {lang === "en" ? "Explore research" : "查看研究"} <Arrow />
        </Link>
      </div>
    </div>
  );
}
