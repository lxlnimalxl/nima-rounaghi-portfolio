import React, { useState } from 'react';
import { ExternalLink, Code2, Cpu, X, CheckCircle2 } from 'lucide-react';

export default function ProjectsSection({ lang = 'en', projectsData }) {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filterTabs = [
    { key: 'all', label: projectsData.filterAll },
    { key: 'platforms', label: projectsData.filterPlatforms },
    { key: 'wordpress', label: projectsData.filterWordPress },
    { key: 'fullstack', label: projectsData.filterFullStack },
    { key: 'interactive', label: projectsData.filterInteractive },
    { key: 'design', label: projectsData.filterDesign }
  ];

  const filteredItems = projectsData.items.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <section id="projects" className="py-16 sm:py-20 border-b border-white/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D48A3A] block mb-2">
              {lang === 'fa' ? '۰۲ // سامانه‌های اجرایی و نمونه‌کارها' : '02 // SHIPPED SYSTEMS & WORK'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F2EFE9] tracking-tight">
              {projectsData.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2.5 leading-relaxed">
              {projectsData.subtitle}
            </p>
          </div>
        </div>

        {/* Filter Pills - Responsive Horizontal Wrap */}
        <div className="flex flex-wrap gap-2 mb-10 pb-4 border-b border-white/10">
          {filterTabs.map((tab) => {
            const count =
              tab.key === 'all'
                ? projectsData.items.length
                : projectsData.items.filter((i) => i.category === tab.key).length;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-2 border ${
                  filter === tab.key
                    ? 'bg-[#F2EFE9] text-[#09090B] border-[#F2EFE9]'
                    : 'bg-[#111114] text-zinc-400 border-white/10 hover:text-[#F2EFE9] hover:border-white/25'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                  filter === tab.key ? 'bg-[#09090B]/15 text-[#09090B]' : 'bg-white/5 text-zinc-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              className="group bg-[#0F0F12] rounded-xl border border-white/10 hover:border-[#D48A3A]/50 overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                {/* Viewport Frame */}
                <div className="relative aspect-video w-full overflow-hidden bg-[#141418] border-b border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md bg-[#09090B]/88 backdrop-blur-sm text-[10px] font-bold text-[#F2EFE9] border border-white/15">
                      {item.categoryLabel}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#09090B]/80 font-mono text-[10px] text-zinc-400 border border-white/10">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6 space-y-3">
                  <h3 className="font-bold text-base sm:text-[17px] text-[#F2EFE9] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-[#16161B] border border-white/8 text-[11px] font-mono text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions Footer */}
              <div className="p-5 pt-0 flex flex-wrap items-center gap-2">
                {item.architecture && (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="py-2.5 px-3 rounded-lg bg-[#D48A3A]/12 border border-[#D48A3A]/35 text-[#D48A3A] hover:bg-[#D48A3A] hover:text-[#09090B] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Cpu size={13} />
                    <span>{projectsData.inspectArch}</span>
                  </button>
                )}

                <a
                  href={item.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 px-3.5 rounded-lg bg-[#F2EFE9] text-[#09090B] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-white transition-colors"
                >
                  <span>{projectsData.viewDemo}</span>
                  <ExternalLink size={12} />
                </a>

                <a
                  href={item.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-[#16161B] border border-white/10 text-zinc-300 hover:text-white font-semibold text-xs flex items-center justify-center gap-1.5 hover:border-white/25 transition-colors"
                  title={projectsData.viewCode}
                >
                  <Code2 size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Enterprise Systems Engineering Index (E:\works & F:\works) */}
        {projectsData.engineeringIndex && (
          <div className="mt-16 pt-12 border-t border-white/10">
            <div className="mb-8">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#D48A3A] block mb-2">
                SYS.INDEX // E:\WORKS &amp; F:\WORKS
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-[#F2EFE9] tracking-tight">
                {projectsData.engineeringIndexTitle}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-1.5">
                {projectsData.engineeringIndexSubtitle}
              </p>
            </div>

            <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0F0F12] divide-y divide-white/10">
              {projectsData.engineeringIndex.map((sys) => (
                <div
                  key={sys.code}
                  className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start hover:bg-[#141418] transition-colors"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-bold text-[#D48A3A] bg-[#D48A3A]/10 border border-[#D48A3A]/20 px-2 py-0.5 rounded">
                        {sys.code}
                      </span>
                      <span className="text-[11px] font-mono text-zinc-400">
                        {sys.domain}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm sm:text-base text-[#F2EFE9] pt-1">
                      {sys.name}
                    </h4>
                  </div>

                  <div className="lg:col-span-4">
                    <span className="block text-[10px] font-mono uppercase text-zinc-500 mb-1">
                      {lang === 'fa' ? 'پشته فنی' : 'Architecture Stack'}
                    </span>
                    <p className="text-xs font-mono text-zinc-300 leading-relaxed">
                      {sys.stack}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <span className="block text-[10px] font-mono uppercase text-zinc-500 mb-1">
                      {lang === 'fa' ? 'شرح عملکرد' : 'Core Scope'}
                    </span>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {sys.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Case Study Architecture Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#0F0F12] border border-white/15 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Strip */}
            <div className="sticky top-0 z-10 bg-[#141418] border-b border-white/10 px-5 py-4 flex items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-[#D48A3A] uppercase tracking-wider block">
                  {projectsData.modalTitle}
                </span>
                <h3 className="font-bold text-base sm:text-lg text-[#F2EFE9]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white cursor-pointer"
                aria-label={projectsData.modalClose}
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* Visual Showcase (1 or 2 images) */}
              <div className={`grid gap-4 ${selectedProject.secondaryImage ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
                <div className="rounded-lg overflow-hidden border border-white/10 bg-[#141418]">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-48 sm:h-56 object-cover object-top"
                  />
                </div>
                {selectedProject.secondaryImage && (
                  <div className="rounded-lg overflow-hidden border border-white/10 bg-[#141418] flex flex-col">
                    <img
                      src={selectedProject.secondaryImage}
                      alt={selectedProject.secondaryCaption || selectedProject.title}
                      className="w-full h-48 sm:h-56 object-cover object-center"
                    />
                    {selectedProject.secondaryCaption && (
                      <div className="px-3 py-1.5 bg-[#16161B] text-[10px] text-zinc-400 border-t border-white/8">
                        {selectedProject.secondaryCaption}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Architecture Breakdown */}
              {selectedProject.architecture && (
                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-[#D48A3A]">
                    {lang === 'fa' ? 'اجزای کلیدی و معماری' : 'Architectural Pillars'}
                  </h4>
                  <ul className="space-y-2.5 bg-[#141418] border border-white/10 rounded-lg p-4">
                    {selectedProject.architecture.map((line, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-zinc-300 leading-relaxed">
                        <CheckCircle2 size={14} className="text-[#D48A3A] mt-0.5 flex-shrink-0" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags + Action */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag, i) => (
                    <span key={i} className="px-2.5 py-1 rounded bg-[#16161B] border border-white/10 text-[11px] font-mono text-zinc-300">
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-lg bg-[#D48A3A] text-[#09090B] font-bold text-xs flex items-center gap-1.5 hover:bg-[#e19b4d]"
                >
                  <span>{projectsData.viewDemo}</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
