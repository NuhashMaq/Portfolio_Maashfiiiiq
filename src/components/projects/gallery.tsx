'use client';
import {
  ArrowUpRight,
  ArrowRight,
  X,
  Plus,
  Minus,
  Github,
  Expand,
} from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import { projects, ranking, sourceLink, type Project } from '@/data/projects';

function Cover({ project: p }: { project: Project }) {
  if (p.id === 'ranking')
    return (
      <div className="score">
        <div className="score-label">
          NDCG@5 <span>{ranking.heldOut} held-out queries</span>
        </div>
        <div>
          LambdaRank <b>{ranking.reranked}</b>
        </div>
        <i style={{ width: Number(ranking.reranked) * 100 + '%' }} />
        <div>
          BM25 <b>{ranking.baseline}</b>
        </div>
        <i style={{ width: Number(ranking.baseline) * 100 + '%' }} />
      </div>
    );
  return (
    <div className="window">
      <div className="dots">
        <i />
        <i />
        <i />
      </div>
      <Image
        width={1440}
        height={900}
        src={'/projects/' + p.media[0][0]}
        alt={p.media[0][1]}
        sizes="(max-width:740px) 90vw, 520px"
        unoptimized
      />
    </div>
  );
}
export function ProjectCard({
  project: p,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const source = sourceLink(p);
  return (
    <article className={compact ? 'project condensed' : 'project'}>
      <button
        className="project-button"
        onClick={() => ref.current?.showModal()}
        aria-haspopup="dialog"
        aria-label={'View ' + p.name}
      >
        {!compact && (
          <div className={'cover ' + p.id}>
            <Cover project={p} />
          </div>
        )}
        <div className="p-heading">
          <div>
            <span className="eyebrow">{p.field}</span>
            <h3>{p.name}</h3>
          </div>
          <span className="up">
            <ArrowUpRight size={21} />
          </span>
        </div>
        {!compact && <p>{p.summary}</p>}
      </button>
      <dialog
        ref={ref}
        className="case"
        aria-label={p.name}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <div className="case-inner">
          <div className="case-bar">
            <span className="eyebrow">{p.field}</span>
            <button
              className="plain"
              onClick={() => ref.current?.close()}
              aria-label="Close project"
            >
              <X />
            </button>
          </div>
          <h2>{p.name}</h2>
          <p>{p.summary}</p>
          <ul className="stack">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          {p.media.map(([file, description]) => (
            <figure key={file}>
              <a
                href={'/projects/' + file}
                target="_blank"
                rel="noreferrer"
                title="Open full size"
              >
                <Image
                  src={'/projects/' + file}
                  alt={description}
                  width={1440}
                  height={900}
                  unoptimized
                  loading="lazy"
                />
                <Expand size={18} />
              </a>
              <figcaption>{description}</figcaption>
            </figure>
          ))}
          <h3>How it works</h3>
          <p>{p.method}</p>
          <h3>Results & evidence</h3>
          <p>{p.evidence}</p>
          <h3>Scope</h3>
          <p>{p.scope}</p>
          {source && (
            <a className="solid" target="_blank" rel="noreferrer" href={source}>
              <Github size={18} /> View source <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </dialog>
    </article>
  );
}
export default function Gallery() {
  const [all, setAll] = useState(false);
  return (
    <section className="block-section" id="work">
      <div className="section-head">
        <h2>
          {all ? 'All projects' : 'Selected work'}
          <em>.</em>
        </h2>
        <button
          className="text-action"
          aria-expanded={all}
          aria-controls="collection"
          onClick={() => setAll(!all)}
        >
          {all ? 'Show featured' : 'View all ' + projects.length + ' projects'}{' '}
          <ArrowRight size={18} />
        </button>
      </div>
      <div className="tiles" id="collection">
        {projects.slice(0, all ? projects.length : 4).map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
      <button
        className="show-more outline"
        aria-expanded={all}
        aria-controls="collection"
        onClick={() => {
          setAll(!all);
          if (all) document.getElementById('work')?.scrollIntoView();
        }}
      >
        {all ? (
          <>
            <Minus size={18} /> Show fewer
          </>
        ) : (
          <>
            <Plus size={18} /> Show {projects.length - 4} more projects
          </>
        )}
      </button>
    </section>
  );
}
