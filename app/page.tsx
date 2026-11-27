
"use client";

import { useState, type ReactNode } from "react";

import {
  Mail,
  Phone,
  GraduationCap,
  Languages,
  Code2,
  ExternalLink,
  FileText,
  Sparkles,
  ArrowUpLeft,
  Terminal,
} from "lucide-react";

import {
  SiHtml5,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiGithub,
} from "react-icons/si";

import { FaLinkedin } from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
];

const projects = [
  {
    title: "منوی دیجیتال کافه",
    en: "Digital Cafe Menu",
    url: "https://hamix1.netlify.app/",
    number: "01",
    type: "CAFE",
  },
  {
    title: "وب‌سایت کافه",
    en: "Cafe Website",
    url: "https://hamix2.netlify.app/",
    number: "02",
    type: "CAFE",
  },
  {
    title: "وب‌سایت رستوران",
    en: "Restaurant Website",
    url: "https://hamix3.netlify.app/",
    number: "03",
    type: "RESTAURANT",
  },
  {
    title: "فروشگاه آنلاین مواد غذایی",
    en: "Online Grocery Store",
    url: "https://hamix4.netlify.app/",
    number: "04",
    type: "E-COMMERCE",
  },
  {
    title: "فروشگاه پوشاک زنانه",
    en: "Women's Clothing Store",
    url: "https://hamix5.netlify.app/",
    number: "05",
    type: "FASHION",
  },
  {
    title: "فروشگاه پوشاک مردانه",
    en: "Men's Clothing Store",
    url: "https://hamix6.netlify.app/",
    number: "06",
    type: "FASHION",
  },
  {
    title: "وب‌سایت قنادی",
    en: "Confectionery Website",
    url: "https://hamix7.netlify.app/",
    number: "07",
    type: "BAKERY",
  },
  {
    title: "پروژه دوم قنادی",
    en: "Confectionery Website 02",
    url: "https://hamix8.netlify.app/",
    number: "08",
    type: "BAKERY",
  },
  {
    title: "وب‌سایت مجموعه گیمینگ",
    en: "Gaming Website",
    url: "https://hamix9.netlify.app/",
    number: "09",
    type: "GAMING",
  },
  {
    title: "وب‌سایت آتلیه عکاسی",
    en: "Photography Studio",
    url: "https://hamix10.netlify.app/",
    number: "10",
    type: "PHOTOGRAPHY",
  },
];

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      className="contact-item"
      target="_blank"
      rel="noreferrer"
    >
      <span className="contact-icon">{icon}</span>
      <span className="contact-info">
        <small>{label}</small>
        <span>{value}</span>
      </span>
      <ExternalLink className="contact-arrow" size={13} />
    </a>
  );
}

function SectionTitle({
  icon,
  children,
  label,
}: {
  icon: ReactNode;
  children: ReactNode;
  label: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-icon">{icon}</div>
      <div className="section-heading-text">
        <span>{label}</span>
        <h2>{children}</h2>
      </div>
      <div className="section-heading-line" />
    </div>
  );
}

export default function ResumePage() {
  const [english, setEnglish] = useState(false);

  const t = english
    ? {
        role: "Junior Software Developer",
        subtitle: "Computer Engineering Student",
        contact: "CONTACT",
        education: "EDUCATION",
        degree: "Computer Engineering",
        student: "University Student",
        skills: "TECH STACK",
        profile: "ABOUT ME",
        profileLabel: "01 / INTRODUCTION",
        summary:
          "Computer Engineering student interested in software development, with practical experience building independent web projects. Familiar with modern web technologies and creating responsive user interfaces. Passionate about learning, solving problems, and growing as a software developer in a professional environment.",
        experience: "PRACTICAL EXPERIENCE",
        experienceLabel: "02 / EXPERIENCE",
        experienceTitle: "Independent Projects",
        experienceDescription:
          "Designed and developed multiple independent projects across different business domains, including cafes, restaurants, online stores, fashion, confectionery, gaming, and photography.",
        projects: "SELECTED PROJECTS",
        projectsLabel: "03 / PORTFOLIO",
        projectsDescription:
          "A selection of personal projects designed and published online.",
        technologies: "CORE TECHNOLOGIES",
        technologiesLabel: "04 / TECHNOLOGIES",
        footer: "DESIGNED BY HAMI PARSA",
        switch: "فارسی",
        open: "VIEW PROJECT",
        studentStatus: "CURRENTLY STUDYING",
      }
    : {
        role: "توسعه‌دهنده نرم‌افزار جونیور",
        subtitle: "دانشجوی مهندسی کامپیوتر",
        contact: "راه‌های ارتباطی",
        education: "تحصیلات",
        degree: "مهندسی کامپیوتر",
        student: "دانشجو",
        skills: "تکنولوژی‌ها",
        profile: "درباره من",
        profileLabel: "۰۱ / معرفی",
        summary:
          "دانشجوی مهندسی کامپیوتر با علاقه به توسعه نرم‌افزار و تجربه عملی در طراحی و پیاده‌سازی پروژه‌های مستقل وب. آشنا با فناوری‌های مدرن توسعه وب و ساخت رابط‌های کاربری واکنش‌گرا. علاقه‌مند به یادگیری مستمر، حل مسئله و رشد در مسیر حرفه‌ای توسعه نرم‌افزار.",
        experience: "تجربه عملی",
        experienceLabel: "۰۲ / تجربه",
        experienceTitle: "توسعه پروژه‌های شخصی",
        experienceDescription:
          "طراحی و پیاده‌سازی چندین پروژه مستقل در حوزه‌های مختلف از جمله کافه، رستوران، فروشگاه اینترنتی، پوشاک، قنادی، گیمینگ و آتلیه عکاسی.",
        projects: "پروژه‌های منتخب",
        projectsLabel: "۰۳ / نمونه‌کارها",
        projectsDescription:
          "مجموعه‌ای از پروژه‌های شخصی طراحی و پیاده‌سازی‌شده که به‌صورت آنلاین منتشر شده‌اند.",
        technologies: "فناوری‌های اصلی",
        technologiesLabel: "۰۴ / تکنولوژی‌ها",
        footer: "طراحی و توسعه توسط حامی پارسا",
        switch: "English",
        open: "مشاهده پروژه",
        studentStatus: "در حال تحصیل",
      };

  return (
    <main
      dir={english ? "ltr" : "rtl"}
      lang={english ? "en" : "fa"}
      className={`resume-page ${english ? "english" : "persian"}`}
    >
      <div className="top-controls">
        <div className="top-brand">
          <span className="brand-dot" />
          <span>PERSONAL PROFILE</span>
        </div>

        <button
          className="language-button"
          onClick={() => setEnglish(!english)}
        >
          <Languages size={17} />
          <span>{t.switch}</span>
        </button>
      </div>

      <article className="resume-sheet">
        <aside className="sidebar">
          <div className="sidebar-glow" />

          <div className="profile-block">
            <div className="avatar-frame">
              <div className="avatar-inner">HP</div>
              <span className="avatar-status" />
            </div>

            <div className="profile-name">
              <span className="profile-overline">HELLO, IM</span>
              <h1>{english ? "Hami Parsa" : "حامی پارسا"}</h1>
              <p>{t.role}</p>
            </div>

            <div className="profile-badge">
              <Sparkles size={13} />
              <span>{english ? "OPEN TO OPPORTUNITIES" : "آماده فرصت‌های جدید"}</span>
            </div>
          </div>

          <div className="sidebar-separator">
            <span />
          </div>

          <section className="sidebar-section">
            <div className="sidebar-title">
              <span className="sidebar-title-icon">
                <Code2 size={16} />
              </span>
              <h3>{t.skills}</h3>
            </div>

            <div className="skills-grid">
              {skills.map(({ name, icon: Icon, color }) => (
                <div className="skill-card" key={name}>
                  <Icon
                    className="skill-logo"
                    size={21}
                    style={{ color }}
                  />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="sidebar-separator">
            <span />
          </div>

          <section className="sidebar-section">
            <div className="sidebar-title">
              <span className="sidebar-title-icon">
                <GraduationCap size={17} />
              </span>
              <h3>{t.education}</h3>
            </div>

            <div className="education-card">
              <div className="education-symbol">
                <GraduationCap size={21} />
              </div>
              <div>
                <strong>{t.degree}</strong>
                <span>{t.subtitle}</span>
                <small>
                  <span className="education-dot" />
                  {t.studentStatus}
                </small>
              </div>
            </div>
          </section>

          <div className="sidebar-separator">
            <span />
          </div>

          <section className="sidebar-section">
            <div className="sidebar-title">
              <span className="sidebar-title-icon">
                <Mail size={16} />
              </span>
              <h3>{t.contact}</h3>
            </div>

            <div className="contact-list">
              <ContactItem
                icon={<Mail size={16} />}
                label="EMAIL"
                value="parsa.developer001@gmail.com"
                href="mailto:parsa.developer001@gmail.com"
              />

              <ContactItem
                icon={<Phone size={16} />}
                label={english ? "PHONE" : "تلفن"}
                value="09030345051"
                href="tel:09030345051"
              />

              <ContactItem
                icon={<FaLinkedin size={16} />}
                label="LINKEDIN"
                value="hamiparsa"
                href="https://www.linkedin.com/in/hamiparsa"
              />

              <ContactItem
                icon={<SiGithub size={16} />}
                label="GITHUB"
                value="hamiparsa"
                href="https://github.com/hamiparsa"
              />
            </div>
          </section>

          <div className="sidebar-footer">
            <Terminal size={14} />
            <span>BUILDING THE FUTURE</span>
          </div>
        </aside>

        <section className="main-content">
          <header className="main-header">
            <div>
              <span className="main-header-label">
                {english ? "SOFTWARE DEVELOPER" : "SOFTWARE DEVELOPER"}
              </span>
              <h2>{english ? "Hami Parsa" : "حامی پارسا"}</h2>
              <p>{t.subtitle}</p>
            </div>

            <div className="header-decoration">
              <Code2 size={31} />
              <span>01</span>
            </div>
          </header>

          <section className="content-section">
            <SectionTitle
              icon={<FileText size={17} />}
              label={t.profileLabel}
            >
              {t.profile}
            </SectionTitle>

            <div className="summary-card">
              <div className="summary-accent" />
              <p>{t.summary}</p>
            </div>
          </section>

          <section className="content-section">
            <SectionTitle
              icon={<Code2 size={17} />}
              label={t.experienceLabel}
            >
              {t.experience}
            </SectionTitle>

            <div className="experience-card">
              <div className="experience-card-top">
                <div className="experience-symbol">
                  <Code2 size={22} />
                </div>
                <div className="experience-heading">
                  <h3>{t.experienceTitle}</h3>
                  <span>
                    {english ? "INDEPENDENT DEVELOPMENT" : "توسعه مستقل"}
                  </span>
                </div>
                <span className="experience-number">01</span>
              </div>

              <p>{t.experienceDescription}</p>

              <div className="experience-tags">
                <span>Next.js</span>
                <span>TypeScript</span>
                <span>Tailwind CSS</span>
              </div>
            </div>
          </section>

          <section className="content-section">
            <SectionTitle
              icon={<ExternalLink size={17} />}
              label={t.projectsLabel}
            >
              {t.projects}
            </SectionTitle>

            <p className="projects-description">
              {t.projectsDescription}
            </p>

            <div className="projects-grid">
              {projects.map((project) => (
                <a
                  key={project.number}
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="project-card"
                >
                  <div className="project-number">
                    {project.number}
                  </div>

                  <div className="project-content">
                    <span className="project-type">{project.type}</span>
                    <h3>{english ? project.en : project.title}</h3>
                    <span className="project-url">
                      {project.url.replace("https://", "")}
                    </span>
                  </div>

                  <div className="project-action">
                    <ArrowUpLeft size={15} />
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section className="content-section">
            <SectionTitle
              icon={<Sparkles size={17} />}
              label={t.technologiesLabel}
            >
              {t.technologies}
            </SectionTitle>

            <div className="featured-technologies">
              <div className="featured-tech">
                <SiNextdotjs size={22} />
                <span>Next.js</span>
              </div>
              <div className="featured-tech">
                <SiTypescript size={22} />
                <span>TypeScript</span>
              </div>
              <div className="featured-tech">
                <SiTailwindcss size={22} />
                <span>Tailwind CSS</span>
              </div>
            </div>
          </section>

          <footer className="main-footer">
            <div className="footer-line" />
            <span>{t.footer}</span>
            <span className="footer-signature">HP.</span>
          </footer>
        </section>
      </article>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap");

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          background: #e8edf5;
          font-family: "Vazirmatn", sans-serif;
        }

        .resume-page {
          --navy: #101c30;
          --navy-light: #172941;
          --blue: #4c9dff;
          --cyan: #57d5e8;
          --text: #19283c;
          --muted: #78869a;
          min-height: 100vh;
          padding: 32px 18px 55px;
          font-family: "Vazirmatn", sans-serif;
        }

        .resume-page.english {
          font-family: Arial, sans-serif;
        }

        .top-controls {
          width: 210mm;
          max-width: 100%;
          margin: 0 auto 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .top-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          color: #64748b;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .brand-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #2389ef;
          box-shadow: 0 0 12px #2389ef;
        }

        .language-button {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 15px;
          border: 1px solid #d5deeb;
          border-radius: 9px;
          background: white;
          color: #243a56;
          font-family: inherit;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.25s;
        }

        .language-button:hover {
          background: #132943;
          color: white;
          border-color: #132943;
          transform: translateY(-2px);
        }

        .resume-sheet {
          width: 210mm;
          min-height: 297mm;
          margin: auto;
          display: grid;
          grid-template-columns: 67mm 1fr;
          direction: inherit;
          background: white;
          overflow: hidden;
          border-radius: 13px;
          box-shadow: 0 25px 80px rgba(23, 42, 68, 0.16);
        }

        .sidebar {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 30px 21px 22px;
          background:
            radial-gradient(
              circle at 10% 12%,
              rgba(56, 139, 231, 0.2),
              transparent 30%
            ),
            radial-gradient(
              circle at 90% 60%,
              rgba(35, 183, 210, 0.1),
              transparent 30%
            ),
            linear-gradient(155deg, #14253d, #0d192b 80%);
          color: white;
          min-width: 0;
          display: flex;
          flex-direction: column;
        }

        .sidebar-glow {
          position: absolute;
          z-index: -1;
          width: 180px;
          height: 180px;
          top: 20%;
          left: -100px;
          border-radius: 50%;
          background: #287cdd;
          filter: blur(100px);
          opacity: 0.22;
        }

        .profile-block {
          text-align: center;
          position: relative;
        }

        .avatar-frame {
          width: 91px;
          height: 91px;
          padding: 4px;
          margin: 0 auto 18px;
          border-radius: 27px;
          background: linear-gradient(135deg, #69d7ee, #3286ee, #a68aff);
          transform: rotate(-5deg);
          box-shadow: 0 10px 35px rgba(53, 144, 255, 0.25);
          position: relative;
        }

        .avatar-inner {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 24px;
          background: #12243b;
          color: white;
          font-family: Arial, sans-serif;
          font-size: 30px;
          font-weight: 900;
          letter-spacing: -3px;
          transform: rotate(5deg);
        }

        .avatar-status {
          position: absolute;
          width: 13px;
          height: 13px;
          right: -3px;
          bottom: 8px;
          border: 3px solid #14253d;
          border-radius: 50%;
          background: #55d6a5;
        }

        .profile-overline {
          display: block;
          margin-bottom: 7px;
          color: #7fb8ef;
          font-family: Arial, sans-serif;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 3px;
        }

        .profile-name h1 {
          margin: 0;
          color: white;
          font-size: 24px;
          font-weight: 900;
        }

        .profile-name p {
          margin: 7px 0 0;
          color: #b7c8dd;
          font-size: 11px;
          font-weight: 500;
        }

        .profile-badge {
          width: fit-content;
          max-width: 100%;
          margin: 17px auto 0;
          padding: 8px 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          border: 1px solid rgba(115, 182, 255, 0.2);
          border-radius: 30px;
          background: rgba(67, 144, 228, 0.12);
          color: #9dcaff;
          font-size: 9px;
          font-weight: 700;
        }

        .sidebar-separator {
          height: 1px;
          margin: 22px 0;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(147, 186, 226, 0.28),
            transparent
          );
        }

        .sidebar-title {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 15px;
        }

        .sidebar-title-icon {
          width: 29px;
          height: 29px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(104, 173, 245, 0.22);
          border-radius: 8px;
          background: rgba(66, 140, 222, 0.15);
          color: #75b9ff;
        }

        .sidebar-title h3 {
          margin: 0;
          color: #e9f2ff;
          font-size: 12px;
          font-weight: 800;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 8px;
        }

        .skill-card {
          min-height: 59px;
          padding: 8px 3px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          border: 1px solid rgba(146, 184, 224, 0.12);
          border-radius: 9px;
          background: rgba(255, 255, 255, 0.045);
          transition: 0.25s;
        }

        .skill-card:hover {
          transform: translateY(-3px);
          background: rgba(72, 143, 226, 0.16);
          border-color: rgba(103, 176, 255, 0.38);
        }

        .skill-card span {
          color: #d3e1f1;
          font-family: Arial, sans-serif;
          font-size: 8px;
          font-weight: 700;
          white-space: nowrap;
        }

        .education-card {
          display: flex;
          align-items: flex-start;
          gap: 11px;
          padding: 13px 10px;
          border: 1px solid rgba(142, 179, 216, 0.14);
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.045);
        }

        .education-symbol {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 9px;
          background: rgba(75, 148, 230, 0.18);
          color: #82bdff;
        }

        .education-card > div:last-child {
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .education-card strong {
          color: white;
          font-size: 11px;
        }

        .education-card span {
          color: #a9bed5;
          font-size: 9px;
        }

        .education-card small {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #6fdaa9;
          font-size: 8px;
        }

        .education-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #55d6a5;
        }

        .contact-list {
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 9px;
          min-width: 0;
          padding: 9px 8px;
          border: 1px solid transparent;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.035);
          text-decoration: none;
          direction: ltr;
          text-align: left;
          transition: 0.2s;
        }

        .contact-item:hover {
          border-color: rgba(106, 175, 247, 0.22);
          background: rgba(65, 139, 221, 0.13);
        }

        .contact-icon {
          width: 29px;
          height: 29px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border-radius: 8px;
          background: rgba(90, 158, 232, 0.14);
          color: #89c4ff;
        }

        .contact-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .contact-info small {
          color: #8ba7c5;
          font-family: Arial, sans-serif;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .contact-info > span {
          color: #eaf3ff;
          font-family: Arial, sans-serif;
          font-size: 9px;
          overflow-wrap: anywhere;
        }

        .contact-arrow {
          flex-shrink: 0;
          color: #718eae;
        }

        .sidebar-footer {
          margin-top: auto;
          padding-top: 23px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #6483a5;
          font-family: Arial, sans-serif;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 1.6px;
          direction: ltr;
        }

        .main-content {
          min-width: 0;
          padding: 31px 27px 22px;
          background:
            radial-gradient(
              circle at 95% 0%,
              rgba(80, 153, 241, 0.055),
              transparent 24%
            ),
            #fff;
        }

        .main-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 4px 0 23px;
          margin-bottom: 25px;
          border-bottom: 1px solid #e8edf4;
        }

        .main-header-label {
          display: block;
          margin-bottom: 8px;
          color: #4b91d8;
          font-family: Arial, sans-serif;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .main-header h2 {
          margin: 0;
          color: #14283f;
          font-size: 25px;
          font-weight: 900;
        }

        .main-header p {
          margin: 6px 0 0;
          color: #8593a6;
          font-size: 11px;
        }

        .header-decoration {
          width: 62px;
          height: 62px;
          flex-shrink: 0;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid #e0eaf5;
          border-radius: 17px;
          background: linear-gradient(145deg, #f3f8ff, #eaf2fc);
          color: #347bc0;
        }

        .header-decoration span {
          position: absolute;
          bottom: -7px;
          right: -7px;
          padding: 3px 6px;
          border-radius: 5px;
          background: #1d4167;
          color: white;
          font-family: Arial, sans-serif;
          font-size: 8px;
        }

        .content-section {
          margin-bottom: 24px;
        }

        .section-heading {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 13px;
        }

        .section-heading-icon {
          width: 34px;
          height: 34px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: #edf5ff;
          color: #327fc8;
        }

        .section-heading-text {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .section-heading-text > span {
          color: #8a9ab0;
          font-family: Arial, sans-serif;
          font-size: 8px;
          font-weight: 700;
          letter-spacing: 1.4px;
        }

        .section-heading-text h2 {
          margin: 0;
          color: #1b2e46;
          font-size: 13px;
          font-weight: 900;
        }

        .section-heading-line {
          height: 1px;
          flex: 1;
          margin-inline-start: 5px;
          background: linear-gradient(90deg, #e4ebf3, transparent);
        }

        .summary-card {
          position: relative;
          padding: 14px 15px;
          border: 1px solid #e5edf6;
          border-radius: 10px;
          background: linear-gradient(120deg, #f9fbfe, #f5f9ff);
          overflow: hidden;
        }

        .summary-accent {
          position: absolute;
          top: 0;
          bottom: 0;
          right: 0;
          width: 3px;
          background: linear-gradient(#398ee6, #55d5e8);
        }

        .english .summary-accent {
          right: auto;
          left: 0;
        }

        .summary-card p {
          margin: 0;
          color: #596a7e;
          font-size: 10.5px;
          line-height: 2.15;
          text-align: justify;
        }

        .experience-card {
          padding: 15px;
          border: 1px solid #e3ebf5;
          border-radius: 11px;
          background: linear-gradient(135deg, #fbfdff, #f4f8fd);
        }

        .experience-card-top {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .experience-symbol {
          width: 38px;
          height: 38px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          background: #e4f1ff;
          color: #347fc9;
        }

        .experience-heading {
          flex: 1;
          min-width: 0;
        }

        .experience-heading h3 {
          margin: 0;
          color: #263d58;
          font-size: 12px;
          font-weight: 800;
        }

        .experience-heading span {
          display: block;
          margin-top: 5px;
          color: #8b9bb0;
          font-family: Arial, sans-serif;
          font-size: 8px;
          letter-spacing: 1px;
        }

        .experience-number {
          color: #d1dce9;
          font-family: Arial, sans-serif;
          font-size: 23px;
          font-weight: 900;
        }

        .experience-card > p {
          margin: 13px 0;
          color: #647489;
          font-size: 10px;
          line-height: 2;
          text-align: justify;
        }

        .experience-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 7px;
          direction: ltr;
          justify-content: flex-start;
        }

        .experience-tags span {
          padding: 6px 9px;
          border: 1px solid #dfeaf7;
          border-radius: 6px;
          background: #edf5ff;
          color: #3879b6;
          font-family: Arial, sans-serif;
          font-size: 8px;
          font-weight: 700;
        }

        .projects-description {
          margin: -4px 0 12px;
          color: #8a98a9;
          font-size: 9.5px;
        }

        .projects-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9px;
        }

        .project-card {
          min-width: 0;
          min-height: 65px;
          padding: 9px;
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1px solid #e6edf5;
          border-radius: 9px;
          background: white;
          text-decoration: none;
          transition: 0.25s;
        }

        .project-card:hover {
          border-color: #9bc5ee;
          background: #f7fbff;
          transform: translateY(-3px);
          box-shadow: 0 7px 18px rgba(47, 105, 164, 0.08);
        }

        .project-number {
          width: 29px;
          height: 29px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: #edf4fc;
          color: #397bb9;
          font-family: Arial, sans-serif;
          font-size: 10px;
          font-weight: 900;
        }

        .project-content {
          flex: 1;
          min-width: 0;
        }

        .project-type {
          display: block;
          margin-bottom: 4px;
          color: #8ea5be;
          font-family: Arial, sans-serif;
          font-size: 7px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .project-content h3 {
          margin: 0 0 4px;
          color: #30455f;
          font-size: 9.5px;
          font-weight: 800;
          line-height: 1.6;
        }

        .project-url {
          display: block;
          color: #9aa8b8;
          font-family: Arial, sans-serif;
          font-size: 7.5px;
          direction: ltr;
          text-align: left;
          overflow-wrap: anywhere;
        }

        .project-action {
          width: 23px;
          height: 23px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          background: #f0f5fb;
          color: #5a91c6;
          transition: 0.2s;
        }

        .project-card:hover .project-action {
          background: #2e79bd;
          color: white;
        }

        .featured-technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .featured-tech {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 9px 12px;
          border: 1px solid #e4ebf3;
          border-radius: 8px;
          background: #fafcff;
          color: #3b536d;
          font-family: Arial, sans-serif;
          font-size: 9px;
          font-weight: 700;
          direction: ltr;
        }

        .featured-tech:nth-child(1) svg {
          color: #111827;
        }

        .featured-tech:nth-child(2) svg {
          color: #3178c6;
        }

        .featured-tech:nth-child(3) svg {
          color: #06b6d4;
        }

        .main-footer {
          margin-top: 25px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: #9aa8b8;
          font-size: 8px;
        }

        .footer-line {
          flex: 1;
          height: 1px;
          background: #e5ebf2;
        }

        .footer-signature {
          color: #3b81c5;
          font-family: Arial, sans-serif;
          font-size: 17px;
          font-weight: 900;
        }

        .english .main-header,
        .english .section-heading {
          direction: ltr;
        }

        .english .summary-card p,
        .english .experience-card > p {
          text-align: left;
        }

        .english .main-footer {
          direction: ltr;
        }

        @media (max-width: 760px) {
          .resume-page {
            padding: 14px 8px 28px;
          }

          .resume-sheet {
            width: 100%;
            min-height: auto;
            grid-template-columns: 1fr;
            border-radius: 10px;
          }

          .sidebar {
            padding: 28px 20px;
          }

          .skills-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }

          .sidebar-footer {
            margin-top: 25px;
          }

          .main-content {
            padding: 25px 17px;
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 390px) {
          .skills-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }

          .main-header h2 {
            font-size: 21px;
          }

          .header-decoration {
            width: 50px;
            height: 50px;
          }
        }
      `}</style>
    </main>
  );
}
