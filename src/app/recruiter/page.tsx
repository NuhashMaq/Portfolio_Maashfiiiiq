import type { Metadata } from 'next';
import { Navigation } from '@/components/navigation';
import { ProjectCard } from '@/components/projects/gallery';
import {
  Experience,
  About,
  Research,
  Skills,
  Credentials,
  Contact,
} from '@/components/profile-sections';
import { profile, projects, resume } from '@/data';
export const metadata: Metadata = {
  title: 'Recruiter overview · ' + profile.name,
};
export default function Recruiter() {
  return (
    <div id="top">
      <Navigation />
      <main className="wrap recruiter">
        <section className="overview">
          <div className="status">
            <i />
            {profile.availability}
            <span />
            {profile.location}
          </div>
          <h1>
            {profile.name}
            <em>.</em>
          </h1>
          <p>
            {profile.title} · {profile.education}, RUET · Expected 2027
          </p>
          <p>{profile.intro}</p>
          <div className="resume-links">
            <a className="solid" href={'mailto:' + profile.email}>
              Email me
            </a>
            <a className="text-action" href={resume.url}>
              Read résumé
            </a>
            <a className="text-action" href={profile.github}>
              GitHub
            </a>
            <a className="text-action" href={profile.linkedin}>
              LinkedIn
            </a>
          </div>
        </section>
        <section className="block-section" id="work">
          <h2>
            Project evidence<em>.</em>
          </h2>
          <div className="tiles overview-list">
            {projects.slice(0, 6).map((p) => (
              <div key={p.id}>
                <ProjectCard project={p} compact />
                <p>
                  {p.evidence} {p.id === 'ranking' && p.scope}
                </p>
              </div>
            ))}
          </div>
        </section>
        <Experience />
        <Research />
        <Skills />
        <About />
        <Credentials />
      </main>
      <Contact />
    </div>
  );
}
