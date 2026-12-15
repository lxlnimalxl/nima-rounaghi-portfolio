import React from 'react';
import {
  Download,
  Briefcase,
  GraduationCap,
  Award,
  Quote,
  Mail,
  Phone,
  Send,
  MapPin
} from 'lucide-react';
import nimaProfileImg from '../assets/nima-profile.png';

export default function ResumeView({
  lang = 'en',
  resumeData,
  metaData,
  contactData,
  onDownloadPdf
}) {
  return (
    <section id="resume" className="py-16 sm:py-20 border-b border-white/10 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header + Multi-Edition PDF Export Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D48A3A] block mb-2">
              {lang === 'fa' ? '۰۴ // کارنامه و رزومه رسمی' : '04 // EXECUTIVE CURRICULUM VITAE'}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F2EFE9] tracking-tight">
              {resumeData.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 mt-2">
              {resumeData.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onDownloadPdf('fa')}
              className="px-4 py-2.5 rounded-lg bg-[#D48A3A] text-[#09090B] font-extrabold text-xs flex items-center gap-1.5 hover:bg-[#e19b4d] transition-colors cursor-pointer"
            >
              <Download size={14} />
              <span>{lang === 'fa' ? 'PDF رزومه فارسی' : 'Persian PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => onDownloadPdf('en')}
              className="px-4 py-2.5 rounded-lg bg-[#F2EFE9] text-[#09090B] font-extrabold text-xs flex items-center gap-1.5 hover:bg-white transition-colors cursor-pointer"
            >
              <Download size={14} />
              <span>{lang === 'fa' ? 'PDF رزومه انگلیسی' : 'English PDF'}</span>
            </button>
            <button
              type="button"
              onClick={() => onDownloadPdf('dual')}
              className="px-4 py-2.5 rounded-lg bg-[#141418] border border-white/15 text-[#F2EFE9] font-bold text-xs flex items-center gap-1.5 hover:border-white/35 transition-colors cursor-pointer"
            >
              <Download size={14} />
              <span>{lang === 'fa' ? 'PDF دوزبانه (۴ صفحه)' : 'Bilingual 4-Page PDF'}</span>
            </button>
          </div>
        </div>

        {/* Executive Dossier Card */}
        <div className="bg-[#0F0F12] border border-white/10 rounded-xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-white/10">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#16161B] border border-white/15 overflow-hidden flex-shrink-0">
              <img
                src={nimaProfileImg}
                alt="Seyyed Nima Rounaghi"
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="space-y-1.5 text-center sm:text-start flex-1 min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h3 className="font-black text-xl sm:text-2xl text-[#F2EFE9] tracking-tight">
                  {lang === 'fa' ? 'سید نیما رونقی' : 'Seyyed Nima Rounaghi'}
                </h3>
                <span className="px-2.5 py-1 rounded bg-[#D48A3A]/15 text-[#D48A3A] border border-[#D48A3A]/30 text-[11px] font-mono font-bold">
                  {metaData.experienceYears}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-zinc-200">
                {metaData.role}
              </p>
              <p className="text-xs text-zinc-400">
                {metaData.subrole}
              </p>
            </div>
          </div>

          <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-zinc-300">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail size={15} className="text-[#D48A3A] flex-shrink-0" />
              <a href={`mailto:${contactData.email}`} className="truncate hover:text-white font-medium">
                {contactData.email}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone size={15} className="text-[#D48A3A] flex-shrink-0" />
              <a href={`tel:${contactData.phone}`} className="font-mono font-bold hover:text-white">
                {contactData.phone}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Send size={15} className="text-[#D48A3A] flex-shrink-0" />
              <a href="https://t.me/lxlnimalxl" target="_blank" rel="noreferrer" className="hover:text-white font-medium">
                {contactData.telegram}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin size={15} className="text-[#D48A3A] flex-shrink-0" />
              <span>{metaData.location}</span>
            </div>
          </div>
        </div>

        {/* Philosophy Statement */}
        <div className="bg-[#0F0F12] border border-white/10 rounded-xl p-6 sm:p-7 flex items-start gap-4">
          <Quote size={20} className="text-[#D48A3A] flex-shrink-0 mt-1" />
          <p className="text-xs sm:text-sm md:text-base text-zinc-200 font-medium leading-relaxed">
            {resumeData.philosophyText}
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-[#F2EFE9] border-b border-white/10 pb-4">
            <Briefcase size={18} className="text-[#D48A3A]" />
            <h3 className="text-lg sm:text-xl font-bold tracking-tight">
              {resumeData.sections.experience}
            </h3>
          </div>

          <div className="space-y-6">
            {resumeData.experienceList.map((exp, idx) => (
              <div
                key={idx}
                className="bg-[#0F0F12] border border-white/10 rounded-xl p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h4 className="font-bold text-base sm:text-lg text-[#F2EFE9]">
                      {exp.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#D48A3A] mt-0.5">
                      {exp.company} &bull; <span className="text-zinc-400">{exp.location}</span>
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-zinc-300 bg-[#16161B] px-3 py-1 rounded border border-white/10 self-start">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-2 pt-2 border-t border-white/8 text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {exp.achievements.map((ach, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-[#D48A3A] mt-2 flex-shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Education & Certifications Side by Side */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-[#F2EFE9] border-b border-white/10 pb-3">
              <GraduationCap size={18} className="text-[#D48A3A]" />
              <h3 className="text-lg font-bold tracking-tight">
                {resumeData.sections.education}
              </h3>
            </div>
            <div className="space-y-4">
              {resumeData.educationList.map((edu, idx) => (
                <div
                  key={idx}
                  className="bg-[#0F0F12] border border-white/10 rounded-xl p-5 space-y-2"
                >
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-sm text-[#F2EFE9]">
                      {edu.degree}
                    </h4>
                    <span className="text-[10px] font-mono font-bold text-zinc-400 bg-[#16161B] px-2 py-0.5 rounded border border-white/8 flex-shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#D48A3A]">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-[#F2EFE9] border-b border-white/10 pb-3">
              <Award size={18} className="text-[#D48A3A]" />
              <h3 className="text-lg font-bold tracking-tight">
                {resumeData.sections.certifications}
              </h3>
            </div>
            <div className="space-y-4">
              {resumeData.certificationsList.map((cert, idx) => (
                <div
                  key={idx}
                  className="bg-[#0F0F12] border border-white/10 rounded-xl p-5 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-sm text-[#F2EFE9]">
                      {cert.name}
                    </h4>
                    <span className="px-2 py-0.5 rounded bg-[#D48A3A]/15 text-[#D48A3A] border border-[#D48A3A]/30 text-[10px] font-mono font-bold">
                      VERIFIED
                    </span>
                  </div>
                  <p className="text-xs font-bold text-zinc-300">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
