import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowUpRight,
  MapPin,
  BriefcaseBusiness,
  Code2,
  BookOpen,
  Sparkles,
} from 'lucide-react';
import { Navigation, Ask } from '@/components/navigation';
import Gallery from '@/components/projects/gallery';
import {
  Experience,
  About,
  Research,
  Skills,
  Credentials,
  Contact,
  Resume,
} from '@/components/profile-sections';
import { profile } from '@/data/profile';

export default function Home() {
  return (
    <div id="top">
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Navigation />
      <main className="wrap">
        <section className="hero">
          <div className="intro">
            <div className="status">
              <i />
              {profile.availability}
              <span /> {profile.title}
            </div>
            <h1>
              Hi, I’m <em>Mashfiq.</em>
            </h1>
            <p>{profile.intro}</p>
            <div className="conversation">
              <Ask />
              <div className="prompts">
                <Link href="/chat?query=Show+me+your+projects">
                  <Code2 /> Projects
                </Link>
                <Link href="/chat?query=What+is+your+work+experience">
                  <BriefcaseBusiness /> Experience
                </Link>
                <Link href="/chat?query=Tell+me+about+your+research">
                  <BookOpen /> Research
                </Link>
              </div>
            </div>
            <Link href="/recruiter" className="text-action recruiter-link">
              <Sparkles size={16} /> Recruiter overview{' '}
              <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="portrait">
            <div className="portrait-frame">
              <Image
                src="/ProfilePic1.jpg"
                width={1071}
                height={1071}
                alt="Mashfiq Naushad"
                priority
                sizes="(max-width:740px) 78vw, 450px"
              />
              <div className="place">
                <MapPin size={15} />
                {profile.location}
              </div>
            </div>
            <svg aria-hidden="true" className="burst" viewBox="0 0 100 100">
              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d="M50 2V49"
                  stroke="currentColor"
                  strokeWidth="9"
                  transform={'rotate(' + i * 30 + ' 50 50)'}
                />
              ))}
            </svg>
          </div>
        </section>
        <Gallery />
        <Experience />
        <Research />
        <About />
        <Skills />
        <Credentials />
        <Resume />
      </main>
      <Contact />
    </div>
  );
}
