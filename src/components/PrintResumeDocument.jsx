import React from 'react';

export default function PrintResumeDocument() {
  return (
    <div id="printable-resume" className="bg-white text-zinc-900 font-sans leading-snug print:block max-w-[210mm] mx-auto text-[10px]">
      {/* ========================================================================= */}
      {/* ENGLISH SECTION (PAGES 1 - 2) */}
      {/* ========================================================================= */}
      <div id="resume-en-pages">
        {/* ENGLISH PAGE 1 */}
        <div className="resume-page page-break h-[272mm] flex flex-col justify-between overflow-hidden">
          <div>
            {/* Header */}
            <div className="border-b-2 border-zinc-900 pb-3 mb-3 flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="./nima-profile.png"
                  alt="Seyyed Nima Rounaghi"
                  className="w-13 h-13 rounded-lg object-cover object-top border border-zinc-300 flex-shrink-0"
                />
                <div>
                  <h1 className="text-xl font-black tracking-tight text-zinc-950 uppercase">
                    Seyyed Nima Rounaghi
                  </h1>
                  <p className="text-[11px] font-bold text-zinc-700 tracking-wide uppercase mt-0.5">
                    Full-Stack Software Engineer &bull; Win32 Desktop Architect &bull; UI/UX Designer
                  </p>
                  <p className="text-[9.5px] font-semibold text-zinc-500 mt-0.5">
                    Co-Founder at Boghcheh &amp; Megabyte System &bull; Creator of FarsiBebin
                  </p>
                </div>
              </div>
              <div className="text-right text-[10px] text-zinc-600 space-y-0.5 font-medium flex-shrink-0">
                <p>Email: nimarounaghi11@gmail.com</p>
                <p>Phone: +98 915 779 9337</p>
                <p>GitHub: github.com/lxlnimalxl</p>
                <p>LinkedIn: linkedin.com/in/nima-rounaghi</p>
                <p>Portfolio: lxlnimalxl.github.io/nima-rounaghi-portfolio</p>
              </div>
            </div>

            {/* Executive Summary */}
            <section className="mb-3">
              <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                Executive Profile &amp; Value Proposition
              </h2>
              <p className="text-[10px] text-zinc-700 leading-relaxed text-justify">
                Senior Full-Stack Software Engineer, Native Desktop Developer, and UI/UX Designer with 5+ years of production experience shipping end-to-end systems across React 19, Next.js 16, Django 5 DRF, FastAPI, Laravel 13, PyQt6 Win32, and WordPress/WooCommerce. Eliminates multi-freelancer coordination failures by handling Figma design systems, frontend interfaces, backend APIs, DRM/OWASP security, and LPIC-1 server infrastructure under one roof. Creator of <strong>FarsiBebin</strong> (farsibebin.ir) and Co-Founder of <strong>Boghcheh</strong> (boghcheh.com) and <strong>Megabyte System</strong> (megabytesystem.com).
              </p>
            </section>

            {/* Core Capabilities */}
            <section className="mb-3">
              <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                Core Engineering &amp; Design Capabilities
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] text-zinc-800">
                <p>&bull; <strong>Web Platforms &amp; SaaS:</strong> React 19, Next.js 16, Django 5 DRF, FastAPI, Laravel 13.</p>
                <p>&bull; <strong>Win32 Desktop &amp; AI OCR:</strong> PyQt6, RapidOCR ONNX, mss capture, click-through overlays.</p>
                <p>&bull; <strong>UI/UX &amp; Brand Systems:</strong> Figma design systems, RTL/LTR UI, corporate print &amp; stationery.</p>
                <p>&bull; <strong>WordPress &amp; Commerce:</strong> WooCommerce architecture, REST automation, Torob &amp; SEO audits.</p>
                <p>&bull; <strong>Bots &amp; Mini Apps:</strong> Aiogram 3.x, React Telegram Mini Apps (TMA), Bale &amp; CRM pipelines.</p>
                <p>&bull; <strong>Security, DRM &amp; IoT:</strong> HLS dynamic Canvas watermarks, HWID auth, OWASP, LPIC-1, ESP32/Arduino.</p>
              </div>
            </section>

            {/* Technical Stack */}
            <section className="mb-3">
              <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                Technical Arsenal
              </h2>
              <div className="text-[10px] space-y-0.5 text-zinc-800">
                <p><strong>Frontend:</strong> React 19, Next.js 16, Vite, TypeScript, ES6+, Tailwind CSS v4, Livewire 3, Alpine.js, HLS.js, Canvas API.</p>
                <p><strong>Backend &amp; Desktop:</strong> Python 3.13, Django 5.2, DRF, FastAPI, Flask, SQLAlchemy 2, PyQt6, RapidOCR, Laravel 13 (PHP 8.3), PostgreSQL 16, Redis 7.</p>
                <p><strong>Design &amp; CMS:</strong> Figma, Adobe Photoshop, Premiere Pro, WordPress / WooCommerce, Filament 3, Technical SEO Tooling.</p>
                <p><strong>Infra, Security &amp; Hardware:</strong> Docker Compose, Nginx TLS 1.3, Linux (LPIC-1), SimpleJWT, HMAC-SHA256, HWID Binding, Fernet AES, Arduino, ESP32.</p>
              </div>
            </section>

            {/* Experience Part 1 */}
            <section className="mb-2">
              <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1.5">
                Professional Experience &amp; Ventures (Part 1)
              </h2>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">Creator &amp; Lead Full-Stack / Desktop Architect</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">2024 — Present | SaaS &amp; Win32</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">FarsiBebin Ecosystem &bull; farsibebin.ir</p>
                  <ul className="list-disc pl-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>Engineered the native Windows PyQt6 client with mss screen capture, RapidOCR ONNX inference, fuzzy cache, and WDA_EXCLUDEFROMCAPTURE click-through Persian overlays safe from anti-cheat triggers.</li>
                    <li>Built the Django 5 DRF + PostgreSQL 16 + Redis 7 backend with JWT + HMAC-SHA256, composite HWID locking, Zibal billing, FGL1 login tokens, and Docker/Nginx TLS 1.3 deployment.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">Co-Founder &amp; Chief Technology Officer (CTO)</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">2023 — Present | Nationwide / Remote</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">Boghcheh Handicrafts Social Commerce &bull; boghcheh.com</p>
                  <ul className="list-disc pl-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>Co-founded Social Commerce marketplace connecting Iranian handicraft workshops directly with buyers through workshop storefronts, storytelling reels, and Shaparak bank gateways.</li>
                    <li>Implemented multi-criteria catalog sorting, shipping calculation, Dockerized deployment, and Playwright end-to-end verification suites.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">Co-Founder &amp; Lead Systems / Hardware Engineer</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">2021 — Present | Hybrid / Enterprise</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">Megabyte System &bull; megabytesystem.com</p>
                  <ul className="list-disc pl-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>Co-founded 5-department enterprise platform (Next.js 16 + React 19 + Django 5 DRF): Engineering Services, Academy, Source/License Store, BTCPay Crypto FinTech, and Tech Magazine.</li>
                    <li>Delivered Nooshab Sanat TV (tv.nooshabsanat.com — encrypted HLS streaming with moving Canvas phone watermarks &amp; 12-digit atomic device licenses) and JanaGem (janagem.ir — WooCommerce + Python SEO/Torob tooling).</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <div className="text-[8.5px] text-zinc-400 text-center border-t border-zinc-200 pt-1">
            Seyyed Nima Rounaghi &bull; Curriculum Vitae (Page 1 of 2 — English)
          </div>
        </div>

        {/* ENGLISH PAGE 2 */}
        <div className="resume-page page-break h-[272mm] flex flex-col justify-between pt-1 overflow-hidden">
          <div>
            <section className="mb-3">
              <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1.5">
                Professional Experience (Continued)
              </h2>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">Lead Full-Stack Engineer &amp; Automation Consultant</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">2022 — Present | Remote</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">Enterprise Portals, SaaS &amp; International Contracts</p>
                  <ul className="list-disc pl-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>Architected Harir Academic Research Center (Django 5.2 + Modeltranslation in fa/ps/en, 4 role panels, 8-stage project workflow), Kanoon Ketab (Laravel 13 + Filament 3, 227 PHPUnit tests), and BotForge (No-Code Telegram SaaS in FastAPI + Aiogram 3).</li>
                    <li>Delivered Dr. Najafi Clinic System (Aiogram 3 + React 19 Telegram Mini App + EHR + Excel analytics), Easy Ride Campus Mobility (React + FastAPI + Leaflet), and 13+ flagship React 19 + Django 5 portfolios.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">UI/UX Designer, WordPress &amp; Brand Identity Specialist</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">2019 — 2022 | Hybrid / Remote</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">Digital Agencies &amp; Branding Projects</p>
                  <ul className="list-disc pl-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>Crafted Figma design systems, mobile app interfaces, lapidary commerce UX, corporate stationery suites, and technical conference visual media.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Education & Certifications */}
            <div className="grid grid-cols-2 gap-4 mb-3">
              <section>
                <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                  Academic Education
                </h2>
                <div className="space-y-1 text-[10px]">
                  <div>
                    <h3 className="font-bold text-zinc-950">B.Sc. in Computer Engineering</h3>
                    <p className="text-zinc-600">Shokouh Birjand University &bull; 2021 — 2025</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-950">High School Diploma (Math &amp; Physics)</h3>
                    <p className="text-zinc-600">National Curriculum &bull; 2017 — 2020</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                  Certifications
                </h2>
                <div className="space-y-1 text-[10px]">
                  <div>
                    <h3 className="font-bold text-zinc-950">LPIC-1 Linux System Administrator</h3>
                    <p className="text-zinc-600">Linux Professional Institute &bull; Hardening &amp; Shell</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-950">ICDL International Certification</h3>
                    <p className="text-zinc-600">ICDL Foundation &bull; IT, Security &amp; Databases</p>
                  </div>
                </div>
              </section>
            </div>

            {/* Key Production Systems Table */}
            <section className="mb-2">
              <h2 className="text-[11px] font-black uppercase tracking-wider text-zinc-950 border-b border-zinc-300 pb-1 mb-1.5">
                Shipped Production Systems, Desktop Software &amp; Ventures Matrix
              </h2>
              <div className="border border-zinc-200 rounded overflow-hidden text-[9px]">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-zinc-100 border-b border-zinc-200 text-zinc-800">
                      <th className="p-1.5 font-bold">System / Venture</th>
                      <th className="p-1.5 font-bold">Category</th>
                      <th className="p-1.5 font-bold">Architecture &amp; Stack</th>
                      <th className="p-1.5 font-bold">Live Domain / Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-zinc-700">
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">FarsiBebin (Web + Win32)</td>
                      <td className="p-1.5">SaaS &amp; Desktop OCR</td>
                      <td className="p-1.5">PyQt6 Win32, RapidOCR ONNX, Django 5, React, Zibal, HWID</td>
                      <td className="p-1.5 font-mono text-zinc-950">farsibebin.ir</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">Megabyte System</td>
                      <td className="p-1.5">Co-Founder / IT</td>
                      <td className="p-1.5">Next.js 16, React 19, Django 5 DRF, Academy, BTCPay, IoT</td>
                      <td className="p-1.5 font-mono text-zinc-950">megabytesystem.com</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">Boghcheh (بقچه)</td>
                      <td className="p-1.5">Co-Founder / CTO</td>
                      <td className="p-1.5">Social Commerce, Artisan Storefronts, Docker, Shaparak</td>
                      <td className="p-1.5 font-mono text-zinc-950">boghcheh.com</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">Nooshab Sanat TV</td>
                      <td className="p-1.5">EdTech &amp; DRM Stream</td>
                      <td className="p-1.5">React, Django 5, HLS m3u8, Canvas Watermark, 12-Digit License</td>
                      <td className="p-1.5 font-mono text-zinc-950">tv.nooshabsanat.com</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">JanaGem</td>
                      <td className="p-1.5">WordPress Commerce</td>
                      <td className="p-1.5">WordPress, WooCommerce, Python WP-REST SEO &amp; Torob Audit</td>
                      <td className="p-1.5 font-mono text-zinc-950">janagem.ir</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">Harir Academic Center</td>
                      <td className="p-1.5">Enterprise Portal</td>
                      <td className="p-1.5">Django 5.2, SimpleJWT, Modeltranslation (fa/ps/en), 8-Stage</td>
                      <td className="p-1.5 font-mono text-zinc-950">github.com/lxlnimalxl</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">Dr. Najafi Clinic Bot</td>
                      <td className="p-1.5">Telemedicine TMA</td>
                      <td className="p-1.5">Aiogram 3.x, React 19 Mini App, EHR, Recharts, Excel Export</td>
                      <td className="p-1.5 font-mono text-zinc-950">github.com/lxlnimalxl</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">BotForge / Kanoon / EasyRide</td>
                      <td className="p-1.5">SaaS &amp; Logistics</td>
                      <td className="p-1.5">FastAPI, Aiogram 3, Laravel 13 + Filament 3, Leaflet GIS</td>
                      <td className="p-1.5 font-mono text-zinc-950">lxlnimalxl.github.io/nima-rounaghi-portfolio</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">SHOP.CO / CinePass / Vakil / SocioSphere</td>
                      <td className="p-1.5">Full-Stack Demos</td>
                      <td className="p-1.5">React 19, Django 5 REST, SVG Seating/QR, Legal Fee Engine</td>
                      <td className="p-1.5 font-mono text-zinc-950">lxlnimalxl.github.io/nima-rounaghi-portfolio</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="text-[8.5px] text-zinc-400 text-center border-t border-zinc-200 pt-1">
            Seyyed Nima Rounaghi &bull; Curriculum Vitae (Page 2 of 2 — English)
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* PERSIAN SECTION (PAGES 3 - 4 / صفحات ۱ و ۲ فارسی) */}
      {/* ========================================================================= */}
      <div id="resume-fa-pages" dir="rtl" className="font-farsi">
        {/* PERSIAN PAGE 1 */}
        <div className="resume-page page-break h-[272mm] flex flex-col justify-between pt-1 overflow-hidden">
          <div>
            {/* Header FA */}
            <div className="border-b-2 border-zinc-900 pb-3 mb-3 flex justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="./nima-profile.png"
                  alt="سید نیما رونقی"
                  className="w-13 h-13 rounded-lg object-cover object-top border border-zinc-300 flex-shrink-0"
                />
                <div>
                  <h1 className="text-xl font-black tracking-tight text-zinc-950">
                    سید نیما رونقی
                  </h1>
                  <p className="text-[11px] font-bold text-zinc-700 mt-0.5">
                    مهندس نرم‌افزار فول‌استک &bull; معمار نرم‌افزار دسکتاپ &bull; طراح UI/UX
                  </p>
                  <p className="text-[9.5px] font-semibold text-zinc-500 mt-0.5">
                    هم‌بنیان‌گذار بقچه و مگابایت سیستم &bull; خالق پلتفرم و نرم‌افزار فارسی‌ببین
                  </p>
                </div>
              </div>
              <div className="text-left text-[10px] text-zinc-600 space-y-0.5 font-medium flex-shrink-0" dir="ltr">
                <p>Email: nimarounaghi11@gmail.com</p>
                <p>Phone: 09157799337</p>
                <p>GitHub: github.com/lxlnimalxl</p>
                <p>LinkedIn: linkedin.com/in/nima-rounaghi</p>
                <p>Portfolio: lxlnimalxl.github.io/nima-rounaghi-portfolio</p>
              </div>
            </div>

            {/* خلاصه */}
            <section className="mb-3">
              <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                خلاصه حرفه‌ای و ارزش پیشنهادی
              </h2>
              <p className="text-[10px] text-zinc-700 leading-relaxed text-justify">
                مهندس ارشد نرم‌افزار فول‌استک، توسعه‌دهنده سیستم‌های بومی ویندوز و طراح رابط و تجربه کاربری (UI/UX) با بیش از ۵ سال تجربه مستمر در طراحی، کدنویسی و استقرار پلتفرم‌های پیچیده تجاری. با مدیریت یکپارچه طراحی فیگما، فرانت‌اند (React 19 / Next.js 16)، بک‌اند (Django 5 / FastAPI / Laravel 13)، نرم‌افزارهای دسکتاپ (PyQt6 Win32)، فروشگاه‌های وردپرسی و زیرساخت ایمن لینوکس (LPIC-1)، اصطکاک و ناهماهنگی تیم‌های جداگانه را حذف می‌کنم. خالق پلتفرم <strong>فارسی‌ببین</strong> (farsibebin.ir) و هم‌بنیان‌گذار <strong>بقچه</strong> (boghcheh.com) و <strong>مگابایت سیستم</strong> (megabytesystem.com).
              </p>
            </section>

            {/* تخصص‌ها */}
            <section className="mb-3">
              <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                شایستگی‌های محوری و حوزه‌های اجرا
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] text-zinc-800">
                <p>&bull; <strong>پلتفرم‌های وب و SaaS:</strong> React 19، Next.js 16، Django 5 DRF، FastAPI و Laravel 13.</p>
                <p>&bull; <strong>نرم‌افزار دسکتاپ و OCR:</strong> کلاینت Win32 با PyQt6، موتور RapidOCR ONNX و اوورلی زنده.</p>
                <p>&bull; <strong>طراحی UI/UX و برندینگ:</strong> سیستم‌های دیزاین فیگما، رابط‌های دوزبانه RTL/LTR و ست اداری.</p>
                <p>&bull; <strong>وردپرس و تجارت الکترونیک:</strong> فروشگاه‌های ووکامرس، اتوماسیون WP-REST و آدیت سئو و ترب.</p>
                <p>&bull; <strong>ربات‌ها و مینی‌اپلیکیشن:</strong> ربات‌های Aiogram 3، مینی‌اپ تلگرام React (TMA) و ربات بله.</p>
                <p>&bull; <strong>امنیت، DRM و سخت‌افزار:</strong> استریم رمزنگاری‌شده HLS با واترمارک، قفل HWID، تست نفوذ و ESP32.</p>
              </div>
            </section>

            {/* پشته فنی */}
            <section className="mb-3">
              <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                جعبه‌ابزار فنی و فناوری‌ها
              </h2>
              <div className="text-[10px] space-y-0.5 text-zinc-800">
                <p><strong>فرانت‌اند:</strong> React 19, Next.js 16, Vite, TypeScript, ES6+, Tailwind CSS v4, Livewire 3, Alpine.js, HLS.js, Canvas API.</p>
                <p><strong>بک‌اند و دسکتاپ:</strong> Python 3.13, Django 5.2 DRF, FastAPI, Flask, SQLAlchemy 2, PyQt6, RapidOCR, Laravel 13 (PHP 8.3), PostgreSQL 16, Redis 7.</p>
                <p><strong>دیزاین و CMS:</strong> Figma, Adobe Photoshop, Premiere Pro, WordPress / WooCommerce, Filament 3, ابزارک‌های سئو و ترب.</p>
                <p><strong>زیرساخت، امنیت و IoT:</strong> Docker Compose, Nginx TLS 1.3, Linux (LPIC-1), SimpleJWT, HMAC-SHA256, HWID Binding, Arduino, ESP32.</p>
              </div>
            </section>

            {/* سوابق بخش اول */}
            <section className="mb-2">
              <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1.5">
                سوابق حرفه‌ای و بنیان‌گذاری محصولات (بخش اول)
              </h2>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">خالق و معمار ارشد سیستم‌های وب و دسکتاپ</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">۱۴۰۳ — اکنون (2024 — Present) | محصول SaaS و ویندوز</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">اکوسیستم فارسی‌ببین (FarsiBebin) &bull; farsibebin.ir</p>
                  <ul className="list-disc pr-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>طراحی و کدنویسی کلاینت ویندوز PyQt6 با شکار صفحه mss، موتور استنتاج RapidOCR ONNX، کش فازی و رندر اوورلی فارسی بدون تزریق DLL (ایمن در برابر بن استیم).</li>
                    <li>پیاده‌سازی بک‌اند Django 5 DRF + PostgreSQL 16 + Redis 7 با احراز هویت JWT و HMAC-SHA256، قفل سخت‌افزاری HWID، درگاه زیبال و استقرار داکر.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">هم‌بنیان‌گذار و مدیر ارشد فناوری (CTO)</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">۱۴۰۲ — اکنون (2023 — Present) | سراسری / دورکاری</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">بازار آنلاین و تجارت اجتماعی صنایع دستی بقچه &bull; boghcheh.com</p>
                  <ul className="list-disc pr-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>هم‌بنیان‌گذاری پلتفرم بقچه جهت اتصال مستقیم کارگاه‌های صنایع دستی اصیل ایرانی به خریداران از طریق غرفه اختصاصی، استوری و ریلز ساخت اثر و درگاه شاپرک.</li>
                    <li>پیاده‌سازی سیستم فیلتر و مرتب‌سازی پیشرفته، محاسبه هزینه ارسال، زیرساخت داکر و تست‌های خودکار Playwright.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">هم‌بنیان‌گذار و مهندس ارشد سیستم‌ها و سخت‌افزار</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">۱۴۰۰ — اکنون (2021 — Present) | هیبریدی / سازمانی</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">اکوسیستم مهندسی مگابایت سیستم &bull; megabytesystem.com</p>
                  <ul className="list-disc pr-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>توسعه پلتفرم پنج‌دپارتمانی مگابایت سیستم (Next.js 16 + React 19 + Django 5 DRF) شامل خدمات نرم‌افزار، آکادمی کدنویسی، فروشگاه سورس و لایسنس، کریپتو BTCPay و مجله تخصصی.</li>
                    <li>تحویل پروژه آکادمی نوشاب صنعت TV (استریم رمزنگاری‌شده HLS با واترمارک متحرک شماره کاربر و لایسنس ۱۲ رقمی دستگاه) و فروشگاه وردپرسی جاناجم (janagem.ir).</li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <div className="text-[8.5px] text-zinc-400 text-center border-t border-zinc-200 pt-1">
            سید نیما رونقی &bull; رزومه رسمی و سوابق حرفه‌ای (صفحه ۱ از ۲ — فارسی)
          </div>
        </div>

        {/* PERSIAN PAGE 2 */}
        <div className="resume-page h-[272mm] flex flex-col justify-between pt-1 overflow-hidden">
          <div>
            <section className="mb-3">
              <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1.5">
                ادامه سوابق حرفه‌ای
              </h2>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">مهندس ارشد فول‌استک و مشاور اتوماسیون</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">۱۴۰۱ — اکنون (2022 — Present) | دورکاری</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">سامانه‌های سازمانی، پلتفرم‌های SaaS و قراردادهای بین‌المللی</p>
                  <ul className="list-disc pr-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>توسعه مرکز علمی حریر (جنگو ۵.۲ + پشتیبانی سروری ۳ زبان فارسی/پشتو/انگلیسی، ۴ پنل و چرخه ۸ مرحله‌ای)، کانون کتاب (لاراول ۱۳ + Filament 3 با ۲۲۷ تست موفق) و ربات‌ساز BotForge (FastAPI + Aiogram 3).</li>
                    <li>پیاده‌سازی سامانه کلینیک دکتر نجفی (ربات Aiogram 3 + مینی‌اپ React + پرونده سلامت EHR و گزارش اکسل)، سامانه حمل‌ونقل Easy Ride و ۱۳+ پلتفرم فول‌استک React و Django.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-[10.5px] font-black text-zinc-950">طراح UI/UX، متخصص وردپرس و هویت بصری</h3>
                    <span className="text-[9.5px] font-bold text-zinc-600">۱۳۹۸ — ۱۴۰۱ (2019 — 2022) | حضوری / دورکاری</span>
                  </div>
                  <p className="text-[9.5px] font-semibold text-zinc-700 italic">آژانس‌های دیجیتال و پروژه‌های برندینگ</p>
                  <ul className="list-disc pr-4 text-[9.5px] text-zinc-700 space-y-0.5 mt-0.5">
                    <li>طراحی سیستم‌های دیزاین فیگما، اپلیکیشن‌های موبایل، فروشگاه‌های ووکامرس پرسرعت (تجهیزات گوهرتراشی، سنگ‌های قیمتی و اسباب‌بازی)، ست اداری چاپی و پوسترهای کنفرانس.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* تحصیلات و گواهینامه */}
            <div className="grid grid-cols-2 gap-4 mb-3">
              <section>
                <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                  تحصیلات آکادمیک
                </h2>
                <div className="space-y-1 text-[10px]">
                  <div>
                    <h3 className="font-bold text-zinc-950">کارشناسی مهندسی کامپیوتر (نرم‌افزار)</h3>
                    <p className="text-zinc-600">دانشگاه شکوه بیرجند &bull; ۱۴۰۰ — ۱۴۰۴ (2021 — 2025)</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-950">دیپلم ریاضی و فیزیک</h3>
                    <p className="text-zinc-600">نظام قدیم آموزش و پرورش &bull; ۱۳۹۶ — ۱۳۹۹</p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1">
                  گواهینامه‌های تخصصی
                </h2>
                <div className="space-y-1 text-[10px]">
                  <div>
                    <h3 className="font-bold text-zinc-950">مدرک بین‌المللی LPIC-1 (مدیریت لینوکس)</h3>
                    <p className="text-zinc-600">انستیتو LPI &bull; معماری گنو/لینوکس، امنیت و شل</p>
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-950">مدرک بین‌المللی ICDL</h3>
                    <p className="text-zinc-600">بنیاد ICDL &bull; مفاهیم پایه IT، امنیت و پایگاه داده</p>
                  </div>
                </div>
              </section>
            </div>

            {/* جدول پروژه‌ها */}
            <section className="mb-2">
              <h2 className="text-[11px] font-black tracking-wide text-zinc-950 border-b border-zinc-300 pb-1 mb-1.5">
                کارنامه سامانه‌های اجرایی، نرم‌افزارها و پلتفرم‌های فعال
              </h2>
              <div className="border border-zinc-200 rounded overflow-hidden text-[9px]">
                <table className="w-full text-right border-collapse">
                  <thead>
                    <tr className="bg-zinc-100 border-b border-zinc-200 text-zinc-800">
                      <th className="p-1.5 font-bold">پلتفرم / سامانه</th>
                      <th className="p-1.5 font-bold">حوزه و نقش</th>
                      <th className="p-1.5 font-bold">معماری و فناوری‌ها</th>
                      <th className="p-1.5 font-bold">دامنه / مرجع</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-zinc-700">
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">فارسی‌ببین (وب + ویندوز)</td>
                      <td className="p-1.5">خالق و معمار ارشد</td>
                      <td className="p-1.5">کلاینت Win32 PyQt6، RapidOCR، جنگو ۵، React، درگاه زیبال و HWID</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">farsibebin.ir</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">مگابایت سیستم</td>
                      <td className="p-1.5">هم‌بنیان‌گذار / IT</td>
                      <td className="p-1.5">Next.js 16، React 19، Django 5، آکادمی، کریپتو BTCPay و IoT</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">megabytesystem.com</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">بقچه (Boghcheh)</td>
                      <td className="p-1.5">هم‌بنیان‌گذار و CTO</td>
                      <td className="p-1.5">تجارت اجتماعی صنایع دستی، غرفه‌های چندفروشندگی، داکر و شاپرک</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">boghcheh.com</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">نوشاب صنعت TV</td>
                      <td className="p-1.5">آکادمی استریم ایمن</td>
                      <td className="p-1.5">React، جنگو ۵، پخش رمزنگاری HLS، واترمارک Canvas و لایسنس ۱۲ رقمی</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">tv.nooshabsanat.com</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold text-zinc-950">جاناجم (JanaGem)</td>
                      <td className="p-1.5">وردپرس و سئو</td>
                      <td className="p-1.5">فروشگاه ووکامرس سنگ‌های قیمتی، ابزارهای آدیت سئو و ترب و بله</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">janagem.ir</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">مرکز علمی حریر</td>
                      <td className="p-1.5">سامانه سازمانی ۴ پنله</td>
                      <td className="p-1.5">Django 5.2، SimpleJWT، سه‌زبانه سروری و گردش کار ۸ مرحله‌ای</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">github.com/lxlnimalxl</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">کلینیک دکتر نجفی</td>
                      <td className="p-1.5">تله‌مدیسین تلگرام</td>
                      <td className="p-1.5">ربات Aiogram 3، مینی‌اپ React 19، پرونده EHR، Recharts و اکسل</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">github.com/lxlnimalxl</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">BotForge / کانون کتاب / EasyRide</td>
                      <td className="p-1.5">ربات‌ساز و لجستیک</td>
                      <td className="p-1.5">FastAPI، Aiogram 3، Laravel 13 + Filament 3، نقشه GIS</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">lxlnimalxl.github.io/nima-rounaghi-portfolio</td>
                    </tr>
                    <tr>
                      <td className="p-1.5 font-bold">SHOP.CO / CinePass / Vakil</td>
                      <td className="p-1.5">دموهای فول‌استک</td>
                      <td className="p-1.5">React 19، Django 5 REST، رزرواسیون سینما و محاسبه‌گر حقوقی</td>
                      <td className="p-1.5 font-mono text-zinc-950" dir="ltr">lxlnimalxl.github.io/nima-rounaghi-portfolio</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <div className="text-[8.5px] text-zinc-400 text-center border-t border-zinc-200 pt-1">
            سید نیما رونقی &bull; رزومه رسمی و سوابق حرفه‌ای (صفحه ۲ از ۲ — فارسی)
          </div>
        </div>
      </div>
    </div>
  );
}
