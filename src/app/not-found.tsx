import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Dithered404 } from '@/components/ui/dithered-404';
import content from '@/data/cms.json';
import type { Hero } from '@/types/content';

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

const hero = content.hero as Hero;

export default function NotFound() {
  return (
    <div className="base-site min-h-screen">
      <Navbar data={hero} />
      <main className="flex-1 w-full flex flex-col pt-[76px]">
        <section className="flex-1 flex flex-col justify-center px-[clamp(1.5rem,6vw,6rem)] py-[clamp(2rem,6vh,4rem)] max-w-[1100px] mx-auto w-full">
          <p className="base-eyebrow mb-[0.8rem]">
            Error 404
          </p>

          <h1 className="font-brutal text-[clamp(2.4rem,6vw,4rem)] leading-none text-[var(--base-ink)] mb-[0.8rem]">
            This page went{' '}
            <em className="font-script italic text-[var(--base-vermilion)] text-[1.1em]">up in smoke</em>
          </h1>

          <p className="text-[0.92rem] text-[var(--base-muted)] leading-[1.8] max-w-[560px] mb-[clamp(1.5rem,4vh,2.5rem)]">
            The link is broken or the page has moved. Hover the numerals to scorch them — the
            rest of the site is still standing.
          </p>

          <div className="relative w-full h-[clamp(280px,44vh,440px)] rounded-[4px] border border-[var(--base-line)] bg-[var(--base-soft)] overflow-hidden">
            <Dithered404 theme="light" brush={32} color="#20211F" />
          </div>

          <div className="flex flex-wrap items-center gap-[1rem] mt-[clamp(1.5rem,4vh,2rem)]">
            <Link
              href="/"
              className="inline-flex items-center gap-[10px] px-[24px] py-[12px] bg-[var(--base-vermilion)] text-[var(--base-paper)] font-mono text-[0.72rem] tracking-[0.12em] uppercase no-underline rounded-[2px] transition-all duration-300 hover:brightness-110 hover-target"
            >
              Back to home
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/#projects"
              className="inline-flex items-center gap-[10px] px-[24px] py-[12px] border border-[var(--base-ink)] text-[var(--base-ink)] font-mono text-[0.72rem] tracking-[0.12em] uppercase no-underline rounded-[2px] transition-all duration-300 hover:border-[var(--base-vermilion)] hover:text-[var(--base-vermilion)] hover-target"
            >
              View projects
            </Link>

            <Link
              href="/#contact"
              className="inline-flex items-center gap-[10px] px-[24px] py-[12px] border border-[var(--base-line)] text-[var(--base-muted)] font-mono text-[0.72rem] tracking-[0.12em] uppercase no-underline rounded-[2px] transition-all duration-300 hover:border-[var(--base-vermilion)] hover:text-[var(--base-vermilion)] hover-target"
            >
              Get in touch
            </Link>
          </div>
        </section>
      </main>
      <Footer data={hero} />
    </div>
  );
}
