import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';

const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Studio', to: '/studio' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#282820]/15 bg-[#F4F0E8] text-[#282820]">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-editorial text-2xl font-normal tracking-[0.28em] uppercase"
            >
              AUREL
            </Link>
            <p className="mt-3 text-sm tracking-[0.12em] text-[#282820]/70 uppercase">
              Spaces with intention.
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#282820]/70">
              An editorial exploration of quiet architectural luxury, tactile natural materials, and
              calm spatial proportion.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="md:col-span-4">
            <p className="text-[0.6875rem] tracking-[0.2em] text-[#282820]/75 uppercase">
              Navigation
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#282820]/80 transition-colors duration-300 hover:text-[#A38D73]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start md:col-span-3 md:items-end">
            <button
              type="button"
              onClick={scrollToTop}
              className="group inline-flex items-center gap-3 border border-[#282820]/25 px-5 py-3 text-xs tracking-[0.16em] text-[#282820] uppercase transition-colors duration-300 hover:border-[#282820] hover:bg-[#282820] hover:text-[#F4F0E8]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[#282820]/10 pt-8 text-xs text-[#282820]/75 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} AUREL. All rights reserved.</p>
          <div className="flex flex-col gap-2 sm:items-end sm:text-right">
            <p className="tracking-wide">
              Independent architectural &amp; interior design concept created for portfolio
              demonstration.
            </p>
            <a
              href="mailto:aurel.queries@gmail.com"
              className="inline-block border-b border-[#282820]/30 pb-0.5 text-[#282820]/85 transition-colors duration-300 hover:border-[#282820] hover:text-[#282820]"
            >
              Interested in a website like this?
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
