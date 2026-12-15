import React from 'react';
import { Layout, Palette, Bot, Globe2, ShieldAlert, Cpu } from 'lucide-react';

export default function ServicesSection({ lang = 'en', servicesData }) {
  const icons = {
    'platform-dev': Layout,
    'uiux-branding': Palette,
    'bot-automation': Bot,
    'wordpress-opt': Globe2,
    'security-audit': ShieldAlert,
    'hardware-iot': Cpu
  };

  return (
    <section id="services" className="py-16 sm:py-20 border-b border-white/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D48A3A] block mb-2">
              {lang === 'fa' ? '۰۱ // تخصص‌ها و خدمات اجرایی' : '01 // CAPABILITIES & EXECUTION'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F2EFE9] tracking-tight">
              {servicesData.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
            {servicesData.subtitle}
          </p>
        </div>

        {/* Architectural Hairline Ledger Grid (No rounded SaaS card clichés) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-white/10 rounded-xl overflow-hidden bg-[#0F0F12]">
          {servicesData.items.map((srv) => {
            const Icon = icons[srv.id] || Layout;

            return (
              <div
                key={srv.id}
                className="p-6 sm:p-7 border-b md:border-e border-white/10 hover:bg-[#141418] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-[#D48A3A] tracking-wider">
                      {srv.code}
                    </span>
                    <Icon size={18} className="text-zinc-400" />
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-[#F2EFE9] leading-snug">
                    {srv.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className={`pt-4 border-t border-white/8 text-[11px] text-zinc-500 ${lang === 'fa' ? 'font-medium' : 'font-mono'}`}>
                  {lang === 'fa' ? 'اجرای کامل پروداکشن' : 'PRODUCTION READY'}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
