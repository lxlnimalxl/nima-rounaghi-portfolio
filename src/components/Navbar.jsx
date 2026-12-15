import React, { useState } from 'react';
import { Globe, Menu, X, Download } from 'lucide-react';
import nimaProfileImg from '../assets/nima-profile.png';

export default function Navbar({
  lang = 'en',
  onToggleLang,
  viewMode = 'portfolio',
  onToggleViewMode,
  navData,
  onDownloadPdf,
  onNavigate
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(targetId);
    } else {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#09090B]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        
        {/* Brand Identity */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center gap-3 group cursor-pointer min-w-0"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#141418] border border-white/15 overflow-hidden flex-shrink-0 group-hover:border-[#D48A3A]/70 transition-colors">
            <img
              src={nimaProfileImg}
              alt="Seyyed Nima Rounaghi"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-sm sm:text-[15px] text-[#F2EFE9] tracking-tight block truncate">
              {lang === 'fa' ? 'سید نیما رونقی' : 'Seyyed Nima Rounaghi'}
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 block truncate">
              {lang === 'fa' ? 'مهندس نرم‌افزار و طراح UI/UX' : 'ENG // UI/UX // SEC'}
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-semibold text-zinc-400">
          {[
            { id: 'services', label: navData.services },
            { id: 'projects', label: navData.projects },
            { id: 'stack', label: navData.stack },
            { id: 'resume', label: navData.resume },
            { id: 'contact', label: navData.contact }
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="px-3.5 py-2 rounded-md hover:text-[#F2EFE9] hover:bg-white/[0.05] transition-colors cursor-pointer whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action Controls */}
        <div className="hidden sm:flex items-center gap-2.5 flex-shrink-0">
          {/* Mode Switch */}
          <div className="bg-[#111114] border border-white/10 rounded-lg p-0.5 flex items-center text-xs font-semibold">
            <button
              type="button"
              onClick={() => onToggleViewMode('portfolio')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'portfolio'
                  ? 'bg-[#F2EFE9] text-[#09090B] font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {navData.portfolio}
            </button>
            <button
              type="button"
              onClick={() => onToggleViewMode('resume')}
              className={`px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                viewMode === 'resume'
                  ? 'bg-[#F2EFE9] text-[#09090B] font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {navData.resumeView}
            </button>
          </div>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            className="px-3 py-2 rounded-lg bg-[#111114] border border-white/10 hover:border-[#D48A3A]/50 text-xs font-bold text-[#F2EFE9] flex items-center gap-1.5 transition-colors cursor-pointer"
            title="Toggle Language / تغییر زبان"
          >
            <Globe size={13} className="text-[#D48A3A]" />
            <span>{lang === 'en' ? 'فارسی' : 'EN'}</span>
          </button>

          {/* Direct PDF Button */}
          <button
            type="button"
            onClick={() => onDownloadPdf(lang === 'fa' ? 'fa' : 'en')}
            className="px-3.5 py-2 rounded-lg bg-[#D48A3A] text-[#09090B] hover:bg-[#e19b4d] text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download size={13} />
            <span>{lang === 'fa' ? 'PDF رزومه فارسی' : 'PDF Resume'}</span>
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex sm:hidden items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="px-2.5 py-1.5 rounded-lg bg-[#111114] border border-white/12 text-xs font-bold text-[#F2EFE9] cursor-pointer"
          >
            {lang === 'en' ? 'FA' : 'EN'}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg bg-[#111114] border border-white/12 text-[#F2EFE9] cursor-pointer"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#09090B] border-b border-white/12 px-4 sm:px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            {[
              { id: 'services', label: navData.services },
              { id: 'projects', label: navData.projects },
              { id: 'stack', label: navData.stack },
              { id: 'resume', label: navData.resume },
              { id: 'contact', label: navData.contact }
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className="px-3 py-2.5 rounded-lg bg-[#111114] border border-white/8 text-zinc-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <div className="flex rounded-lg bg-[#111114] p-1 border border-white/10">
              <button
                type="button"
                onClick={() => {
                  onToggleViewMode('portfolio');
                  setMobileOpen(false);
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-md cursor-pointer ${
                  viewMode === 'portfolio' ? 'bg-[#F2EFE9] text-[#09090B]' : 'text-zinc-400'
                }`}
              >
                {navData.portfolio}
              </button>
              <button
                type="button"
                onClick={() => {
                  onToggleViewMode('resume');
                  setMobileOpen(false);
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-md cursor-pointer ${
                  viewMode === 'resume' ? 'bg-[#F2EFE9] text-[#09090B]' : 'text-zinc-400'
                }`}
              >
                {navData.resumeView}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  onDownloadPdf('fa');
                  setMobileOpen(false);
                }}
                className="py-2.5 px-3 rounded-lg bg-[#D48A3A] text-[#09090B] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download size={13} />
                <span>{lang === 'fa' ? 'PDF فارسی' : 'Persian PDF'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onDownloadPdf('en');
                  setMobileOpen(false);
                }}
                className="py-2.5 px-3 rounded-lg bg-[#141418] border border-white/15 text-[#F2EFE9] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download size={13} />
                <span>{lang === 'fa' ? 'PDF انگلیسی' : 'English PDF'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
