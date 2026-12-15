import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TelegramIcon } from './Icons';

export default function Footer({ lang = 'en', footerData, contactData }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 bg-[#09090B] text-zinc-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/10">
          
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#141418] border border-white/15 flex items-center justify-center text-[#D48A3A] font-mono font-bold text-xs">
              NR
            </div>
            <div>
              <span className="font-bold text-[#F2EFE9] text-sm block">
                {lang === 'fa' ? 'سید نیما رونقی' : 'Seyyed Nima Rounaghi'}
              </span>
              <span className="text-[11px] font-mono text-zinc-500">
                Full-Stack Engineer &bull; Win32 Desktop &bull; UI/UX
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="https://github.com/lxlnimalxl"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-[#111114] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#F2EFE9] hover:border-[#D48A3A]/50 transition-colors"
              title="GitHub"
            >
              <GithubIcon size={15} />
            </a>
            <a
              href="https://www.linkedin.com/in/nima-rounaghi/"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-[#111114] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#F2EFE9] hover:border-[#D48A3A]/50 transition-colors"
              title="LinkedIn"
            >
              <LinkedinIcon size={15} />
            </a>
            <a
              href="https://t.me/lxlnimalxl"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-lg bg-[#111114] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#F2EFE9] hover:border-[#D48A3A]/50 transition-colors"
              title="Telegram"
            >
              <TelegramIcon size={15} />
            </a>
            <a
              href={`mailto:${contactData.email}`}
              className="w-9 h-9 rounded-lg bg-[#111114] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-[#F2EFE9] hover:border-[#D48A3A]/50 transition-colors"
              title="Email"
            >
              <Mail size={15} />
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111114] border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 transition-colors cursor-pointer font-mono text-[11px]"
          >
            <span>{lang === 'fa' ? 'بازگشت به بالا' : 'TOP'}</span>
            <ArrowUp size={13} />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-start text-zinc-500 text-[11px]">
          <p>{footerData.copyright}</p>
          <p className="font-mono">{footerData.notice}</p>
        </div>
      </div>
    </footer>
  );
}
