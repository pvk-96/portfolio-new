'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { OrganizedEvent } from '@/types/content';

export default function EventsSection({ data }: { data: OrganizedEvent[] }) {
  if (!data?.length) return null;
  return <section id="events" className="editorial-events-section"><div className="editorial-section-heading"><p className="base-eyebrow">07 / ORGANISING</p><h2>Events<br /><em>Organized</em></h2><p>Creating the conditions for other people to build, collaborate and ship.</p></div><div className="editorial-events-grid">{data.map((event, index) => <motion.article className={`editorial-event-card ${event.status === 'Upcoming' ? 'is-upcoming' : ''}`} key={event.name} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: .5, delay: index * .08 }}>{event.image && <Image src={event.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" /> }<div className="editorial-event-number">0{index + 1}</div><div className="editorial-event-status">{event.status}</div><h3>{event.name}</h3><dl><div><dt>Dates</dt><dd>{event.dates}</dd></div><div><dt>Format</dt><dd>{event.format}</dd></div><div><dt>Role</dt><dd>{event.role} · {event.venue}</dd></div></dl>{event.link && <a href={event.link} target="_blank" rel="noreferrer">Event website ↗</a>}</motion.article>)}</div></section>;
}
