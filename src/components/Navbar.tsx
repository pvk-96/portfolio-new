'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import type { Hero } from '@/types/content';

const LINKS: { label: string; hash?: string; href?: string }[] = [
  { label: 'Experience', hash: '#experience' },
  { label: 'Projects', hash: '#projects' },
  { label: 'Certifications', hash: '#certifications' },
  { label: 'Skills', hash: '#skills' },
  { label: 'Roadmap', href: '/roadmap' },
  { label: 'About', hash: '#about' },
  { label: 'Contact', hash: '#contact' },
];

const SECTION_IDS = ['hero', 'experience', 'projects', 'certifications', 'education', 'skills', 'about', 'contact'];

export default function Navbar({ data }: { data: Hero }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#hero');
  const [showPfp, setShowPfp] = useState(false);

  const isHome = pathname === '/';
  const homeHref = isHome ? '#hero' : '/';

  useEffect(() => {
    if (!isHome) return;
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHash(`#${visible.target.id}`);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        setShowPfp(false);
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  const resolveHref = (hash?: string, href?: string) => {
    if (href) return href;
    if (!hash) return '#hero';
    return isHome ? hash : `/${hash}`;
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[clamp(1.5rem,5vw,3.5rem)] h-[60px] bg-[#0e0c0a]/90 backdrop-blur-[18px] border-b border-[var(--color-border-main)]">
        <div className="flex items-center gap-[6px]">
          <Link
            href={homeHref}
            className="flex items-center gap-[11px] text-[var(--color-text-main)] no-underline hover-target"
            aria-label={isHome ? 'Back to top' : `${data.name} — home`}
          >
            {data.photoUrl ? (
              <Image
                src={data.photoUrl}
                alt=""
                width={36}
                height={36}
                priority
                className="w-[36px] h-[36px] rounded-full border-[1.5px] border-[var(--color-cyan)] object-cover flex-shrink-0"
                style={{ boxShadow: '0 0 10px var(--color-cyan-glow)' }}
              />
            ) : (
              <span className="w-[36px] h-[36px] rounded-full border-[1.5px] border-[var(--color-cyan)] flex items-center justify-center bg-[var(--color-cyan-dim)] text-[var(--color-cyan)] text-xs font-mono">
                PK
              </span>
            )}
            <span className="font-mono text-[0.78rem] tracking-[0.06em] hidden sm:inline">
              {data.name}
            </span>
          </Link>
          {data.photoUrl && (
            <button
              type="button"
              onClick={() => setShowPfp(true)}
              aria-label="View profile photo"
              className="p-[6px] text-[var(--color-text-muted)] hover:text-[var(--color-cyan)] transition-colors hover-target"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </button>
          )}
        </div>

        <ul className="hidden md:flex items-center gap-[clamp(1rem,3vw,2.5rem)] list-none m-0 p-0">
          {LINKS.map((link) => {
            const href = resolveHref(link.hash, link.href);
            const isActive = isHome && link.hash ? activeHash === link.hash : pathname === link.href;
            return (
              <li key={link.label}>
                <Link
                  href={href}
                  onClick={() => link.hash && setActiveHash(link.hash)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-mono text-[0.68rem] tracking-[0.1em] uppercase no-underline transition-colors duration-250 relative pb-1 hover-target group ${
                    isActive ? 'text-[var(--color-cyan)]' : 'text-[var(--color-text-muted)] hover:text-[var(--color-cyan)]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--color-cyan)] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className="md:hidden flex flex-col gap-[5px] bg-transparent border-none p-1 z-50 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`block w-[22px] h-[1px] bg-[var(--color-text-muted)] transition-transform ${isOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
          <span className={`block w-[22px] h-[1px] bg-[var(--color-text-muted)] transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-[22px] h-[1px] bg-[var(--color-text-muted)] transition-transform ${isOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[60px] bg-[#0e0c0a]/95 z-[900] flex flex-col items-center justify-center gap-10 backdrop-blur-[20px] md:hidden"
          >
            {LINKS.map((link) => (
              <Link
                key={link.label}
                href={resolveHref(link.hash, link.href)}
                className="font-script italic text-3xl text-[var(--color-text-muted)] no-underline transition-colors hover:text-[var(--color-cyan)]"
                onClick={() => {
                  setIsOpen(false);
                  if (link.hash) setActiveHash(link.hash);
                }}
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPfp && data.photoUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99998] bg-[#0e0c0a]/80 backdrop-blur-[5px] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Profile photo"
            onClick={() => setShowPfp(false)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="relative"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={data.photoUrl}
                alt={`${data.name} portrait`}
                width={640}
                height={640}
                className="max-w-[90vw] max-h-[80vh] w-auto h-auto rounded-[12px] border-2 border-[var(--color-cyan)] object-cover"
                style={{ boxShadow: '0 0 60px var(--color-cyan-glow)' }}
              />
              <button
                type="button"
                onClick={() => setShowPfp(false)}
                aria-label="Close profile photo"
                className="absolute -top-3 -right-3 w-8 h-8 bg-[var(--color-bg)] border-2 border-[var(--color-cyan)] rounded-full text-[var(--color-cyan)] flex items-center justify-center text-lg hover:bg-[var(--color-bg2)] transition-colors"
                style={{ boxShadow: '0 0 10px var(--color-cyan-glow)' }}
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
