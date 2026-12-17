import CursorSystem from '@/components/CursorSystem';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ExperienceSection from '@/components/ExperienceSection';
import ProjectsSection from '@/components/ProjectsSection';
import CertificationsSection from '@/components/CertificationsSection';
import EducationSection from '@/components/EducationSection';
import SkillsSection from '@/components/SkillsSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import content from '@/data/cms.json';
import type { SiteContent } from '@/types/content';

const data = content as SiteContent;

export default function Page() {
  return (
    <>
      <CursorSystem />
      <Navbar data={data.hero} />
      <main className="flex-1 w-full flex flex-col">
        <HeroSection data={data.hero} />
        <ExperienceSection data={data.experience} />
        <ProjectsSection data={data.projects} />
        <CertificationsSection data={data.certifications} />
        <EducationSection data={data.education ?? []} />
        <SkillsSection data={data.skills} />
        <AboutSection data={data.about ?? null} />
        <ContactSection data={data.contact ?? null} />
      </main>
      <Footer data={data.hero} />
    </>
  );
}
