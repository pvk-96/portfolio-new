'use client';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Hero } from '@/types/content';

const LINKS: Array<{ label: string; hash?: string; href?: string }> = [{ label: 'Work', hash: '#projects' }, { label: 'Experience', hash: '#experience' }, { label: 'Learning', hash: '#learning' }, { label: 'Events', hash: '#events' }, { label: 'About', hash: '#about' }, { label: 'Contact', hash: '#contact' }];

export default function Navbar({ data }: { data: Hero }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const profileCloseRef = useRef<HTMLButtonElement>(null);
  const profileWasOpen = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const [activeHash, setActiveHash] = useState('#hero');
  const isHome = pathname === '/';
  const resolve = (hash?: string, href?: string): string => href ?? (isHome ? hash ?? '#hero' : hash ? `/${hash}` : '/');
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', close);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', close); };
  }, [open]);
  useEffect(() => {
    if (!isHome) return;
    const sections = ['hero', 'projects', 'experience', 'learning', 'certifications', 'events', 'about', 'contact'].map((id) => document.getElementById(id)).filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveHash(`#${visible.target.id}`);
    }, { rootMargin: '-42% 0px -48% 0px', threshold: [0, .25, .6] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);
  useEffect(() => {
    if (!profileOpen) {
      if (profileWasOpen.current) profileButtonRef.current?.focus({ preventScroll: true });
      profileWasOpen.current = false;
      return;
    }
    profileWasOpen.current = true;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    profileCloseRef.current?.focus();
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setProfileOpen(false); };
    document.addEventListener('keydown', close);
    return () => { document.body.style.overflow = previous; document.removeEventListener('keydown', close); };
  }, [profileOpen]);
  return <header className="base-nav">
    <div className="base-nav-identity"><button ref={profileButtonRef} type="button" className="base-profile-button" aria-label="Open profile photo" onClick={() => setProfileOpen(true)}><Image src="/pfp.jpg" alt="Praneeth Varma Kopperla" width={64} height={64} className="base-profile-thumb" /></button><Link href={isHome ? '#hero' : '/'} className="base-mark" aria-label={`${data.name} — home`}><span className="base-mark-index">PVK<span className="base-mark-dot">.</span></span><span className="base-mark-name">{data.name}</span></Link></div>
    <nav className="base-nav-links" aria-label="Primary navigation">{LINKS.map((link) => <Link key={link.label} className={link.hash && activeHash === link.hash ? 'is-active' : ''} aria-current={link.hash && activeHash === link.hash ? 'page' : undefined} href={resolve(link.hash, link.href)}>{link.label}</Link>)}</nav>
    <button className={`base-menu-button ${open ? 'is-open' : ''}`} type="button" aria-expanded={open} aria-controls="base-mobile-nav" onClick={() => setOpen(!open)}><span>{open ? 'Close' : 'Menu'}</span><i aria-hidden="true" /></button>
    <AnimatePresence>{open && <motion.nav id="base-mobile-nav" className="base-mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>{LINKS.map((link, index) => <Link key={link.label} href={resolve(link.hash, link.href)} onClick={() => setOpen(false)}><small>0{index + 1}</small>{link.label}</Link>)}</motion.nav>}</AnimatePresence>
    <AnimatePresence>{profileOpen && <motion.div className="base-profile-lightbox" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: prefersReducedMotion ? 0 : .2 }} onClick={() => setProfileOpen(false)}><motion.div className="base-profile-dialog" role="dialog" aria-modal="true" aria-label="Profile photo" initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : .96 }} transition={{ duration: prefersReducedMotion ? 0 : .2 }} onClick={(event) => event.stopPropagation()}><button ref={profileCloseRef} type="button" className="base-profile-close" aria-label="Close profile photo" onClick={() => setProfileOpen(false)}>×</button><Image src="/pfp.jpg" alt="Praneeth Varma Kopperla" width={1200} height={1200} className="base-profile-image" /></motion.div></motion.div>}</AnimatePresence>
  </header>;
}
