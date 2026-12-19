'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import {
  ArrowDownToLine,
  Gamepad2,
  Menu,
  X,
  Sun,
  Moon,
  ArrowUp,
  Square,
} from 'lucide-react';
import GamesExplorer from './chat/games-explorer';
import { profile, resume } from '@/data';

export function Navigation() {
  const [menu, setMenu] = useState(false);
  const [games, setGames] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const close = () => setMenu(false);
  return (
    <header className="topbar">
      <div className="wrap bar">
        <Link className="brand" href="/" onClick={close}>
          <Image src="/logo.png" width={40} height={36} alt="" />
          {profile.name}
        </Link>
        <nav
          className={menu ? 'links expanded' : 'links'}
          id="navigation"
          aria-label="Main"
          onKeyDown={(e) => {
            if (e.key === 'Escape') close();
          }}
        >
          <Link onClick={close} href="/#work">
            Projects
          </Link>
          <Link onClick={close} href="/#experience">
            Experience
          </Link>
          <Link onClick={close} href="/#research">
            Research
          </Link>
          <Link onClick={close} href="/#about">
            About
          </Link>
          <Link onClick={close} href="/#contact">
            Contact
          </Link>
        </nav>
        <div className="actions">
          <button
            className="plain games"
            title="Play a game"
            aria-label="Play a game"
            onClick={() => {
              close();
              setGames(true);
            }}
          >
            <Gamepad2 />
          </button>
          <button
            className="plain theme"
            title="Switch theme"
            aria-label="Switch theme"
            onClick={() =>
              setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }
          >
            <Sun />
            <Moon />
          </button>
          <a className="solid" href={resume.url} download>
            Résumé <ArrowDownToLine size={16} />
          </a>
          <button
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="navigation"
            className="plain burger"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <GamesExplorer open={games} onClose={() => setGames(false)} />
      </div>
    </header>
  );
}

export function Ask({
  onAsk,
  busy = false,
  stop,
}: {
  onAsk?: (query: string) => void;
  busy?: boolean;
  stop?: () => void;
}) {
  return (
    <form
      action="/chat"
      className="ask"
      onSubmit={(e) => {
        const field = e.currentTarget.elements.namedItem(
          'query'
        ) as HTMLInputElement;
        const query = field.value.trim();
        if (!query || busy || onAsk) e.preventDefault();
        if (query && !busy && onAsk) {
          onAsk(query);
          field.value = '';
        }
      }}
    >
      <Image
        src="/landing-memojis.png"
        width={50}
        height={52}
        alt=""
        priority
      />
      <input
        autoComplete="off"
        type="text"
        name="query"
        aria-label="Ask Mashfiq’s AI"
        placeholder="Ask my AI about my work…"
        required
        maxLength={700}
      />
      {busy ? (
        <button type="button" onClick={stop} aria-label="Stop response">
          <Square size={17} />
        </button>
      ) : (
        <button type="submit" aria-label="Send question">
          <ArrowUp size={25} />
        </button>
      )}
    </form>
  );
}
