import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { PrintButton } from "@/components/PrintButton";
import { resume } from "@/content/resume";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "Mithun Raju’s résumé: Senior UX Designer in Bengaluru with 11 years across consumer apps, commerce and enterprise platforms, at Walmart Global Tech, bigbasket, Hike and CREO.",
};

export default function ResumePage() {
  return (
    <div className="resume-wrap mx-auto w-full max-w-[56rem] px-5 py-14 md:px-8 md:py-20">
      <Reveal>
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">Résumé</p>
          <div className="flex flex-wrap gap-3">
            <a href="/Mithun-Raju-Resume.pdf" download className="button button-primary">
              Download PDF
            </a>
            <PrintButton />
            <a href="mailto:mithraj14@gmail.com" className="button button-secondary">
              Email me
            </a>
          </div>
        </div>
      </Reveal>

      <article className="resume-paper">
        <header className="resume-head">
          <h1 className="resume-name">{resume.name}</h1>
          <p className="resume-title">{resume.headline}</p>
          <p className="resume-contact">
            {resume.contact.map((c, i) => (
              <span key={c.label}>
                {c.href ? <a href={c.href}>{c.label}</a> : c.label}
                {i < resume.contact.length - 1 ? <span aria-hidden> · </span> : null}
              </span>
            ))}
          </p>
        </header>

        <p className="resume-summary">{resume.summary}</p>

        <section>
          <h2 className="resume-h">Experience</h2>
          {resume.roles.map((r) => (
            <div key={r.org} className="resume-role">
              <div className="resume-role-head">
                <p className="resume-org">
                  {r.org}
                  <span className="resume-place">, {r.place}</span>
                </p>
              </div>
              {r.titles.map((t) => (
                <p key={t.title} className="resume-titleline">
                  <span>{t.title}</span>
                  <span className="resume-dates">{t.dates}</span>
                </p>
              ))}
              {r.scope ? <p className="resume-scope">{r.scope}</p> : null}
              <ul className="resume-bullets">
                {r.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
          <p className="resume-earlier">
            <strong>Earlier.</strong>{" "}
            {resume.earlier.map((e) => `${e.title}, ${e.org} (${e.dates})`).join("; ")}.
          </p>
        </section>

        <div className="resume-cols">
          <section>
            <h2 className="resume-h">Education</h2>
            {resume.education.map((e) => (
              <p key={e.what} className="resume-line">
                <strong>{e.what}</strong>, {e.where} <span className="resume-dates resume-dates-inline">{e.dates}</span>
              </p>
            ))}
          </section>
          <section>
            <h2 className="resume-h">Skills</h2>
            <ul className="resume-plain">
              {resume.skills.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className="resume-h">Certifications</h2>
            <ul className="resume-plain">
              {resume.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <h2 className="resume-h">Languages</h2>
            <p className="resume-line">{resume.languages}</p>
          </section>
        </div>

      </article>
    </div>
  );
}
