import CursorSystem from '@/components/CursorSystem';
import BackgroundAnimation from '@/components/BackgroundAnimation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RoadmapTimeline from '@/components/RoadmapTimeline';
import SectionLabel from '@/components/SectionLabel';
import content from '@/data/cms.json';
import milestonesData from '@/data/milestones.json';
import type { Hero } from '@/types/content';
import type { Milestone } from '@/types/roadmap';

export const metadata = {
  title: 'Career Roadmap',
  description:
    'Internships, certifications, projects and milestones in Praneeth Varma Kopperla’s career so far.',
  alternates: { canonical: '/roadmap' },
};

export default function RoadmapPage() {
  const hero = content.hero as Hero;
  const milestones = milestonesData.milestones as Milestone[];

  return (
    <>
      <BackgroundAnimation />
      <CursorSystem />
      <Navbar data={hero} />
      <main className="flex-1 w-full flex flex-col">
        <section className="py-[clamp(4rem,10vh,7rem)] px-[clamp(1.5rem,6vw,6rem)] max-w-[1200px] mx-auto w-full">
          <SectionLabel label="Career" title="My" titleEm="Roadmap" />

          <div className="mt-[3rem]">
            {milestones.length === 0 ? (
              <p className="font-mono text-[var(--color-text-dim)] py-20 text-center">
                No milestones yet. Check back soon!
              </p>
            ) : (
              <RoadmapTimeline milestones={milestones} />
            )}
          </div>
        </section>
      </main>
      <Footer data={hero} />
    </>
  );
}
