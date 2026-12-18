import CursorSystem from '@/components/CursorSystem';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import LearningSection from '@/components/LearningSection';
import ProjectsSection from '@/components/ProjectsSection';
import CertificationsSection from '@/components/CertificationsSection';
import EducationSection from '@/components/EducationSection';
import SkillsSection from '@/components/SkillsSection';
import AboutSection from '@/components/AboutSection';
import EventsSection from '@/components/EventsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import DyeWhorl from '@/components/ui/dye-whorl';
import content from '@/data/cms.json';
import type { SiteContent } from '@/types/content';

const data = content as SiteContent;

export default function Page() {
  return (
    <div className="base-site">
      <CursorSystem />
      <Navbar data={data.hero} />
      <main className="flex-1 w-full flex flex-col">
        <HeroSection data={data.hero} />
        <DyeWhorl className="site-dye-background" density={0.9} stir={0.7}>
          <div className="site-dye-content">
        <ExperienceSection data={data.experience} />
        <LearningSection data={data.learningExperiences} />
        <ProjectsSection data={data.projects} />
        <CertificationsSection data={data.certifications} />
        <EducationSection data={data.education ?? []} />
        <SkillsSection data={data.skills} />
        <AboutSection data={data.about ?? null} />
        <EventsSection data={data.events} />
        <ContactSection data={data.contact ?? null} />
          </div>
        </DyeWhorl>
      </main>
      <Footer data={data.hero} />
    </div>
  );
}
