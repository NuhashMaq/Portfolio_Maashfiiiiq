import {
  experience,
  research,
  conference,
  leadership,
  event,
  certifications,
  profile,
  resume,
  skills,
} from '@/data';
import {
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Instagram,
  Download,
  BadgeCheck,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export function Experience() {
  return (
    <section className="block-section split" id="experience">
      <div>
        <h2>
          Experience<em>.</em>
        </h2>
        <p className="aside-text">{profile.goal}</p>
        <Link
          href="/chat?query=What+kind+of+role+are+you+looking+for"
          className="text-action"
        >
          Ask about my goals <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="roles">
        {experience.map((e) => (
          <article key={e.company}>
            <div className="job">
              <h3>{e.company}</h3>
              <span>{e.dates}</span>
            </div>
            <b>{e.role}</b>
            <p>
              {e.description} {e.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Research() {
  return (
    <section className="block-section" id="research">
      <div className="section-head">
        <h2>
          Research<em>.</em>
        </h2>
        <span className="eyebrow">First author · ICACE 2026</span>
      </div>
      <div className="tiles">
        {research.map((r, i) => (
          <article className="study" key={r.title}>
            <div className="eyebrow">
              0{i + 1} / {r.area}
            </div>
            <h3>{r.title}</h3>
            <p>{r.method}</p>
            <p>{r.result}</p>
          </article>
        ))}
      </div>
      <p className="venue">{conference}</p>
    </section>
  );
}
export function About() {
  return (
    <section className="block-section split" id="about">
      <div>
        <h2>
          About me<em>.</em>
        </h2>
        <p className="aside-text">{profile.interests}</p>
        <h3>Education</h3>
        <p>
          {profile.education}
          <br />
          {profile.university}
          <br />
          {profile.studyPeriod}
        </p>
        <p>{profile.school}</p>
        <h3>Languages</h3>
        <p>{profile.languages}</p>
      </div>
      <div>
        <h3>Campus leadership</h3>
        {leadership.map(({ role, club, organization }, i) => (
          <div className="club" key={club}>
            <strong>
              {role} · {club}
            </strong>
            <p>{organization}</p>
            {i === 0 && (
              <article className="event">
                <span className="eyebrow">{event.date}</span>
                <h4 lang="bn">{event.title}</h4>
                <p>
                  {event.description} {event.venues}
                </p>
              </article>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
export function Skills() {
  return (
    <section className="block-section split" id="skills">
      <div>
        <h2>
          Skills<em>.</em>
        </h2>
        <p className="aside-text">
          Tools I use to build, test and ship AI applications.
        </p>
      </div>
      <div>
        {Object.entries(skills).map(([name, items]) => (
          <div className="skill" key={name}>
            <strong>{name}</strong>
            <p>{items.join(' · ')}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Credentials() {
  return (
    <section className="block-section" id="certifications">
      <h2>
        Certificates & training<em>.</em>
      </h2>
      <div className="credentials">
        {certifications.map((c) => (
          <article key={c.name}>
            <BadgeCheck size={21} />
            <div>
              <strong>{c.name}</strong>
              <p>
                {c.issuer}
                {c.note && (
                  <>
                    <br />
                    {c.note}
                  </>
                )}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Resume() {
  return (
    <section className="block-section split" id="resume">
      <div>
        <h2>
          Résumé<em>.</em>
        </h2>
        <p className="aside-text">
          AI Engineer · {resume.pages} pages · {resume.updated}
        </p>
        <div className="resume-links">
          <a className="solid" href={resume.url} download>
            <Download size={17} /> Download PDF
          </a>
          <a
            className="text-action"
            href={resume.url}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
      <a className="preview" href={resume.url} target="_blank" rel="noreferrer">
        <Image
          width={580}
          height={820}
          sizes="(max-width:740px) 90vw, 580px"
          src={resume.preview}
          alt="Preview of Mashfiq’s résumé. Open the complete PDF."
        />
      </a>
    </section>
  );
}
export function Contact() {
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="section-head">
          <h2>
            Let’s talk<em>.</em>
          </h2>
          <a className="email" href={'mailto:' + profile.email}>
            {profile.email}
            <ArrowUpRight />
          </a>
        </div>
        <div className="social">
          <a href={profile.github}>
            <Github size={18} />
            GitHub
          </a>
          <a href={profile.linkedin}>
            <Linkedin size={18} />
            LinkedIn
          </a>
          <a href={profile.instagram}>
            <Instagram size={18} />
            Instagram
          </a>
          <a href="#top" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
