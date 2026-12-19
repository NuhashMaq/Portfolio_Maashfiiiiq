'use client';
import { useChat } from '@ai-sdk/react';
import { useSearchParams } from 'next/navigation';
import { useCallback, useRef, useEffect } from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { type UIMessage } from 'ai';
import { Ask, Navigation } from '../navigation';
import { ProjectCard } from '../projects/gallery';
import { projects } from '@/data/projects';
import { findProject } from '@/data/answers';

const messageText = (m?: UIMessage) =>
  m?.parts
    .filter((p) => p.type === 'text')
    .map((p) => p.text)
    .join('') ?? '';
const prompts = [
  'Projects',
  'Experience',
  'Research',
  'Leadership',
  'Skills',
  'Résumé',
  'Contact',
];
export default function Chat() {
  const query = (useSearchParams().get('query') ?? '').slice(0, 700).trim();
  const { messages, sendMessage, status, stop, regenerate, error } = useChat();
  const busy = status === 'streaming' || status === 'submitted';
  const initial = useRef('');
  const bottom = useRef<HTMLDivElement>(null);
  const send = useCallback(
    (text: string) => {
      void sendMessage({ text });
    },
    [sendMessage]
  );
  useEffect(() => {
    if (query && initial.current !== query) {
      initial.current = query;
      send(query);
    }
  }, [query, send]);
  useEffect(() => {
    if (messages.length > 2 || status === 'submitted')
      bottom.current?.scrollIntoView({ behavior: 'instant', block: 'nearest' });
  }, [messages, status]);
  return (
    <div id="top" className="chat-page">
      <Navigation />
      <main className="thread">
        <Link href="/" className="text-action">
          <ArrowLeft size={16} /> Back to portfolio
        </Link>
        <section aria-label="Conversation" aria-live="polite">
          {!messages.length && (
            <div className="greeting">
              <Image
                src="/landing-memojis.png"
                width={92}
                height={100}
                alt=""
              />
              <h1>
                Ask me anything<em>.</em>
              </h1>
              <p>
                Explore my projects, experience and research with my AI
                assistant.
              </p>
            </div>
          )}
          {messages.map((m, i) => {
            const text = messageText(m);
            if (m.role === 'user')
              return (
                <div className="bubble" key={m.id}>
                  {text}
                </div>
              );
            if (!text) return null;
            const question = messageText(messages[i - 1]);
            const project = findProject(question);
            return (
              <div className="assistant" key={m.id}>
                <Image
                  src="/landing-memojis.png"
                  width={50}
                  height={54}
                  alt="Mashfiq’s AI"
                />
                <div className="answer">
                  <Markdown
                    remarkPlugins={[remarkGfm]}
                    skipHtml
                    components={{ img: () => null }}
                  >
                    {text}
                  </Markdown>
                  {project ? (
                    <ProjectCard project={project} compact />
                  ) : (
                    /projects?|show me your work/i.test(question) && (
                      <div className="answer-projects">
                        {projects.map((p) => (
                          <ProjectCard key={p.id} project={p} compact />
                        ))}
                      </div>
                    )
                  )}
                </div>
              </div>
            );
          })}
          {status === 'submitted' || (busy && !messageText(messages.at(-1))) ? (
            <p role="status">Looking through my portfolio…</p>
          ) : null}
          {error && (
            <div role="alert">
              The connection was interrupted.
              <button className="text-action" onClick={() => void regenerate()}>
                <RotateCcw size={15} /> Try again
              </button>
            </div>
          )}
          <div ref={bottom} className="chat-end" />
        </section>
        <div className="chat-controls">
          <div className="prompts">
            {prompts.map((q) => (
              <button disabled={busy} key={q} onClick={() => send(q)}>
                {q}
              </button>
            ))}
          </div>
          <Ask onAsk={send} busy={busy} stop={stop} />
          <p>
            AI answers may contain errors.{' '}
            <Link href="/recruiter">Check the recruiter overview</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
