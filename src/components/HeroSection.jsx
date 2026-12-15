import React from 'react';
import { ArrowDown, Download, ArrowUpRight, ShieldCheck, Layers } from 'lucide-react';
import nimaProfileImg from '../assets/nima-profile.png';

export default function HeroSection({
  lang = 'en',
  heroData,
  metaData,
  onExploreProjects,
  onDownloadPdf
}) {
  const liveVentures = [
    { label: 'farsibebin.ir', href: 'https://farsibebin.ir/' },
    { label: 'megabytesystem.com', href: 'https://megabytesystem.com/' },
    { label: 'boghcheh.com', href: 'https://boghcheh.com/' },
    { label: 'tv.nooshabsanat.com', href: 'https://tv.nooshabsanat.com/' },
    { label: 'janagem.ir', href: 'https://janagem.ir/' }
  ];

  return (
    <section id="hero" className="relative pt-8 pb-14 md:pt-14 md:pb-20 border-b border-white/10 bg-arch-grid scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Architectural Metadata Bar */}
        <div className={`flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-white/10 text-[11px] ${lang === 'fa' ? 'font-medium' : 'font-mono'} text-zinc-400`}>
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-[#D48A3A] inline-block" />
            <span className="text-[#F2EFE9] font-semibold">{heroData.greeting}</span>
            <span className="hidden sm:inline text-zinc-600">/</span>
            <span className="hidden sm:inline font-mono text-zinc-400" dir="ltr">{heroData.indexTag}</span>
          </div>
          <div className="text-zinc-400">
            <span>{metaData.status}</span>
          </div>
        </div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Editorial Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-start">
            <div className="space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-[#D48A3A]">
                {metaData.role} &mdash; {metaData.subrole}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#F2EFE9] tracking-[-0.025em] leading-[1.16]">
                {heroData.headline}
              </h1>
            </div>

            {/* Structured Value Statement Box */}
            <div className="bg-[#0F0F12] border border-white/10 rounded-xl p-5 sm:p-6">
              <p className="text-xs sm:text-sm md:text-[15px] text-zinc-300 leading-[1.8]">
                {heroData.subheadline}
              </p>
            </div>

            {/* Primary Actions & Direct 3-Edition PDF Exports */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExploreProjects}
                className="px-6 py-3.5 rounded-lg bg-[#F2EFE9] text-[#09090B] font-extrabold text-xs sm:text-sm hover:bg-white transition-colors flex items-center gap-2 cursor-pointer"
              >
                <span>{heroData.ctaPrimary}</span>
                <ArrowDown size={15} />
              </button>

              <button
                type="button"
                onClick={() => onDownloadPdf('fa')}
                className="px-5 py-3.5 rounded-lg bg-[#D48A3A] text-[#09090B] font-extrabold text-xs sm:text-sm hover:bg-[#e19b4d] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Download size={15} />
                <span>{lang === 'fa' ? 'دانلود PDF رزومه فارسی' : 'Persian PDF Resume'}</span>
              </button>

              <button
                type="button"
                onClick={() => onDownloadPdf('en')}
                className="px-4 py-3.5 rounded-lg bg-[#141418] border border-white/15 text-[#F2EFE9] font-bold text-xs sm:text-sm hover:border-white/35 transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Download size={15} />
                <span>{lang === 'fa' ? 'PDF انگلیسی' : 'English PDF'}</span>
              </button>
            </div>

            {/* Live Production Domains Strip */}
            <div className="pt-2 space-y-2.5">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                {lang === 'fa' ? 'پلتفرم‌ها و دامنه‌های فعال آنلاین' : 'Live Production Domains'}
              </span>
              <div className="flex flex-wrap gap-2">
                {liveVentures.map((v) => (
                  <a
                    key={v.label}
                    href={v.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#111114] border border-white/10 hover:border-[#D48A3A]/60 text-xs font-mono text-zinc-300 hover:text-[#F2EFE9] transition-colors"
                  >
                    <span>{v.label}</span>
                    <ArrowUpRight size={12} className="text-[#D48A3A]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Studio Portrait Frame */}
          <div className="lg:col-span-5 order-first lg:order-last">
            <div className="bg-[#0F0F12] border border-white/12 rounded-xl overflow-hidden shadow-2xl max-w-md mx-auto lg:max-w-none">
              {/* Top Frame Strip */}
              <div className="px-4 py-2.5 bg-[#141418] border-b border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span>ID // NIMA-ROUNAGHI</span>
                <span className="text-[#D48A3A]">LPIC-1 / B.SC. COMP.ENG</span>
              </div>

              {/* Studio Portrait Plate */}
              <div className="relative aspect-[4/4.6] sm:aspect-[4/4.4] bg-[#0B0B0E] flex items-end justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(212,138,58,0.06)_0%,rgba(9,9,11,0.92)_100%)] pointer-events-none" />
                <img
                  src={nimaProfileImg}
                  alt="Seyyed Nima Rounaghi"
                  className="relative z-10 w-[88%] h-[96%] object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
                  loading="eager"
                />
              </div>

              {/* Bottom Telemetry Ledger */}
              <div className="p-4 bg-[#111114] border-t border-white/10 grid grid-cols-2 gap-3 text-xs">
                <div className="flex items-center gap-2 text-zinc-300">
                  <ShieldCheck size={15} className="text-[#D48A3A] flex-shrink-0" />
                  <span className="truncate font-medium">
                    {lang === 'fa' ? 'امنیت OWASP & لینوکس' : 'OWASP & Linux Sec'}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-zinc-300">
                  <Layers size={15} className="text-[#D48A3A] flex-shrink-0" />
                  <span className="truncate font-medium">
                    {lang === 'fa' ? 'وب + دسکتاپ + فیگما' : 'Web + Win32 + Figma'}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Hairline 4-Column Metric Ledger */}
        <div className="mt-12 sm:mt-14 border border-white/10 rounded-xl bg-[#0F0F12] grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-x-reverse lg:divide-x-reverse rtl:lg:divide-x-reverse border-collapse overflow-hidden">
          {heroData.stats.map((st, i) => (
            <div key={i} className="p-5 sm:p-6 border-white/10 flex flex-col justify-between">
              <span className="text-2xl sm:text-3xl font-black text-[#F2EFE9] font-mono tracking-tight">
                {st.value}
              </span>
              <span className="text-xs text-zinc-400 font-medium mt-1.5">
                {st.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
