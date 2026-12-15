import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { LinkedinIcon, GithubIcon } from './Icons';

export default function ContactSection({ lang = 'en', contactData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('https://formsubmit.co/ajax/nimarounaghi11@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || 'New Portfolio Project Inquiry',
          message: formData.message,
          _subject: `New Portfolio Inquiry from ${formData.name}`,
          _template: 'table',
          _captcha: 'false'
        })
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error('Network response not ok');
      }
    } catch (err) {
      const mailtoUri = `mailto:nimarounaghi11@gmail.com?subject=${encodeURIComponent(
        formData.subject || 'Project Inquiry from Portfolio'
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      window.open(mailtoUri, '_blank');
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 border-b border-white/10 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Side: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#D48A3A] block mb-2">
                {lang === 'fa' ? '۰۵ // شروع همکاری و ارتباط' : '05 // DIRECT CHANNELS'}
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#F2EFE9] tracking-tight">
                {contactData.title}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-3 leading-relaxed">
                {contactData.subtitle}
              </p>
            </div>

            <div className="border border-white/10 rounded-xl overflow-hidden bg-[#0F0F12] divide-y divide-white/10">
              <a
                href={`mailto:${contactData.email}`}
                className="p-4 hover:bg-[#141418] flex items-center gap-3.5 transition-colors text-xs sm:text-sm text-zinc-200 hover:text-white"
              >
                <div className="w-9 h-9 rounded-lg bg-[#16161B] border border-white/10 flex items-center justify-center text-[#D48A3A] flex-shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase text-zinc-500">Email</span>
                  <span className="font-bold truncate block">{contactData.email}</span>
                </div>
              </a>

              <a
                href={`tel:${contactData.phone}`}
                className="p-4 hover:bg-[#141418] flex items-center gap-3.5 transition-colors text-xs sm:text-sm text-zinc-200 hover:text-white"
              >
                <div className="w-9 h-9 rounded-lg bg-[#16161B] border border-white/10 flex items-center justify-center text-[#D48A3A] flex-shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase text-zinc-500">Phone</span>
                  <span className="font-mono font-bold block" dir="ltr">{contactData.phone}</span>
                </div>
              </a>

              <a
                href="https://t.me/lxlnimalxl"
                target="_blank"
                rel="noreferrer"
                className="p-4 hover:bg-[#141418] flex items-center gap-3.5 transition-colors text-xs sm:text-sm text-zinc-200 hover:text-white"
              >
                <div className="w-9 h-9 rounded-lg bg-[#16161B] border border-white/10 flex items-center justify-center text-[#D48A3A] flex-shrink-0">
                  <Send size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase text-zinc-500">Telegram</span>
                  <span className="font-bold truncate block">{contactData.telegram}</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/nima-rounaghi/"
                target="_blank"
                rel="noreferrer"
                className="p-4 hover:bg-[#141418] flex items-center gap-3.5 transition-colors text-xs sm:text-sm text-zinc-200 hover:text-white"
              >
                <div className="w-9 h-9 rounded-lg bg-[#16161B] border border-white/10 flex items-center justify-center text-[#D48A3A] flex-shrink-0">
                  <LinkedinIcon size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase text-zinc-500">LinkedIn</span>
                  <span className="font-bold truncate block">linkedin.com/in/nima-rounaghi</span>
                </div>
              </a>

              <a
                href="https://github.com/lxlnimalxl"
                target="_blank"
                rel="noreferrer"
                className="p-4 hover:bg-[#141418] flex items-center gap-3.5 transition-colors text-xs sm:text-sm text-zinc-200 hover:text-white"
              >
                <div className="w-9 h-9 rounded-lg bg-[#16161B] border border-white/10 flex items-center justify-center text-[#D48A3A] flex-shrink-0">
                  <GithubIcon size={16} />
                </div>
                <div className="min-w-0">
                  <span className="block text-[10px] font-mono uppercase text-zinc-500">GitHub</span>
                  <span className="font-bold truncate block">github.com/lxlnimalxl</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Side: Direct Inquiry Form */}
          <div className="lg:col-span-7 bg-[#0F0F12] border border-white/10 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-white/10">
              <h3 className="font-bold text-base sm:text-lg text-[#F2EFE9]">
                {lang === 'fa' ? 'ارسال مستقیم پیام به ایمیل' : 'Direct Project Brief'}
              </h3>
              <span className="text-[11px] font-mono text-[#D48A3A] bg-[#D48A3A]/10 px-2.5 py-1 rounded border border-[#D48A3A]/20">
                nimarounaghi11@gmail.com
              </span>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-lg bg-[#D48A3A]/15 text-[#D48A3A] flex items-center justify-center mx-auto border border-[#D48A3A]/30">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="font-bold text-base text-[#F2EFE9]">
                  {contactData.form.successMsg}
                </h4>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-lg bg-[#F2EFE9] text-[#09090B] text-xs font-bold hover:bg-white cursor-pointer"
                >
                  {lang === 'fa' ? 'ارسال پیام جدید' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-zinc-400 font-medium block mb-1.5">
                      {contactData.form.nameLabel} <span className="text-[#D48A3A]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'fa' ? 'نام یا نام مجموعه' : 'Name or Company'}
                      className="w-full bg-[#16161B] border border-white/10 rounded-lg px-4 py-3 text-[#F2EFE9] focus:outline-none focus:border-[#D48A3A] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-zinc-400 font-medium block mb-1.5">
                      {contactData.form.emailLabel} <span className="text-[#D48A3A]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full bg-[#16161B] border border-white/10 rounded-lg px-4 py-3 text-[#F2EFE9] focus:outline-none focus:border-[#D48A3A] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-zinc-400 font-medium block mb-1.5">
                    {contactData.form.subjectLabel}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder={lang === 'fa' ? 'پلتفرم وب، نرم‌افزار ویندوز، فروشگاه وردپرس، ربات یا امنیت' : 'Full-Stack Platform, Desktop App, WordPress Store, Bot or Security'}
                    className="w-full bg-[#16161B] border border-white/10 rounded-lg px-4 py-3 text-[#F2EFE9] focus:outline-none focus:border-[#D48A3A] transition-colors"
                  />
                </div>

                <div>
                  <label className="text-zinc-400 font-medium block mb-1.5">
                    {contactData.form.messageLabel} <span className="text-[#D48A3A]">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={lang === 'fa' ? 'شرح پروژه، امکانات مورد نیاز و زمان‌بندی...' : 'Briefly describe your scope, deliverables, and timeline...'}
                    className="w-full bg-[#16161B] border border-white/10 rounded-lg p-4 text-[#F2EFE9] focus:outline-none focus:border-[#D48A3A] transition-colors resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-lg bg-[#D48A3A] text-[#09090B] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-[#e19b4d] transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>{contactData.form.submittingBtn}</span>
                    </>
                  ) : (
                    <>
                      <span>{contactData.form.submitBtn}</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
