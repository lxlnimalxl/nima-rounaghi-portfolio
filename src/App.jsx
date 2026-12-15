import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import StackSection from './components/StackSection';
import ResumeView from './components/ResumeView';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PrintResumeDocument from './components/PrintResumeDocument';
import { content } from './data/content';

export default function App() {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('nima_lang') || 'en';
  });

  const [viewMode, setViewMode] = useState('portfolio'); // 'portfolio' | 'resume'

  // Update HTML tag direction & lang
  useEffect(() => {
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('nima_lang', lang);
  }, [lang]);

  const currentContent = content[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'fa' : 'en'));
  };

  const handleDownloadPdf = (edition = 'fa') => {
    let pdfUrl = './Seyyed_Nima_Rounaghi_Resume_FA.pdf';
    let filename = 'Seyyed_Nima_Rounaghi_Resume_FA.pdf';

    if (edition === 'en') {
      pdfUrl = './Seyyed_Nima_Rounaghi_Resume_EN.pdf';
      filename = 'Seyyed_Nima_Rounaghi_Resume_EN.pdf';
    } else if (edition === 'dual') {
      pdfUrl = './Seyyed_Nima_Rounaghi_Resume.pdf';
      filename = 'Seyyed_Nima_Rounaghi_Resume.pdf';
    }

    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNavigate = (sectionId) => {
    if (viewMode !== 'portfolio') {
      setViewMode('portfolio');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className={`min-h-screen bg-[#09090B] text-[#F2EFE9] flex flex-col ${lang === 'fa' ? 'font-farsi' : 'font-sans'}`}>
      {/* Interactive Web Portfolio */}
      <div className="no-print flex-1 flex flex-col">
        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
          navData={currentContent.nav}
          onDownloadPdf={handleDownloadPdf}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          {viewMode === 'portfolio' ? (
            <>
              <HeroSection
                lang={lang}
                heroData={currentContent.hero}
                metaData={currentContent.meta}
                onExploreProjects={() => handleNavigate('projects')}
                onDownloadPdf={handleDownloadPdf}
              />

              <ServicesSection
                lang={lang}
                servicesData={currentContent.services}
              />

              <ProjectsSection
                lang={lang}
                projectsData={currentContent.projects}
              />

              <StackSection
                lang={lang}
                stackData={currentContent.stack}
              />

              <ResumeView
                lang={lang}
                resumeData={currentContent.resume}
                metaData={currentContent.meta}
                contactData={currentContent.contact}
                onDownloadPdf={handleDownloadPdf}
              />

              <ContactSection
                lang={lang}
                contactData={currentContent.contact}
              />
            </>
          ) : (
            <div className="pt-4">
              <ResumeView
                lang={lang}
                resumeData={currentContent.resume}
                metaData={currentContent.meta}
                contactData={currentContent.contact}
                onDownloadPdf={handleDownloadPdf}
              />
              <ContactSection
                lang={lang}
                contactData={currentContent.contact}
              />
            </div>
          )}
        </main>

        <Footer
          lang={lang}
          footerData={currentContent.footer}
          contactData={currentContent.contact}
        />
      </div>

      {/* Standalone Printable Document */}
      <div className="print-only hidden">
        <PrintResumeDocument />
      </div>
    </div>
  );
}
