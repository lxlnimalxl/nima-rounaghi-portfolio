import React from 'react';

export default function StackSection({ lang = 'en', stackData }) {
  return (
    <section id="stack" className="py-16 sm:py-20 border-b border-white/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D48A3A] block mb-2">
              {lang === 'fa' ? '۰۳ // ابزارها و فناوری‌های مهندسی' : '03 // ENGINEERING TOOLKIT'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F2EFE9] tracking-tight">
              {stackData.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
            {stackData.subtitle}
          </p>
        </div>

        {/* Structured Technical Matrix Rows */}
        <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0F0F12] divide-y divide-white/10">
          {stackData.categories.map((cat) => (
            <div
              key={cat.name}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#131317] transition-colors"
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span className="font-mono text-xs font-bold text-[#D48A3A] bg-[#D48A3A]/10 border border-[#D48A3A]/20 px-2 py-0.5 rounded">
                  {cat.code}
                </span>
                <h3 className="font-bold text-sm sm:text-base text-[#F2EFE9]">
                  {cat.name}
                </h3>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {cat.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-md bg-[#16161B] border border-white/8 text-xs font-medium text-zinc-300 hover:border-white/25 hover:text-white transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
