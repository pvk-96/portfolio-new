import type { Hero } from '@/types/content';
import WordmarkFooter from './ui/wordmark-footer';

export default function Footer({ data }: { data: Hero }) {
  const currentYear = new Date().getFullYear();
  return <WordmarkFooter
    name="PVK"
    legalName={data.name}
    year={currentYear}
    description="AI, Linux infrastructure and cybersecurity — building useful systems with precision and intent."
    email="praneethvarmakopperla@gmail.com"
    status="Open to work"
    columns={[
      { title: 'Explore', links: [{ label: 'Selected work', href: '/#projects' }, { label: 'Experience', href: '/#experience' }] },
      { title: 'Connect', links: [{ label: 'About', href: '/#about' }, { label: 'Contact', href: '/#contact' }, { label: 'GitHub', href: 'https://github.com/pvk-96' }] },
    ]}
    credit={{ label: 'Back to top ↑', href: '/#hero' }}
    className="base-wordmark-footer border-t border-[rgba(241,239,232,.2)]"
  />;
}
