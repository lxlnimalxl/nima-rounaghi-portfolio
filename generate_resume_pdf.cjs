const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const DIST_DIR = path.join(__dirname, 'dist');
const PORT = 4175;

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';
  const filePath = path.join(DIST_DIR, reqPath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    const indexPath = path.join(DIST_DIR, 'index.html');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fs.createReadStream(indexPath).pipe(res);
  }
});

async function renderEdition(page, mode, filename) {
  await page.evaluate((m) => {
    const printContainer = document.querySelector('.print-only');
    if (printContainer) {
      printContainer.classList.remove('hidden');
      printContainer.style.display = 'block';
    }
    const noPrintEl = document.querySelector('.no-print');
    if (noPrintEl) {
      noPrintEl.style.display = 'none';
    }
    const enEl = document.getElementById('resume-en-pages');
    const faEl = document.getElementById('resume-fa-pages');

    if (enEl && faEl) {
      const enPages = enEl.querySelectorAll('.resume-page');
      const faPages = faEl.querySelectorAll('.resume-page');

      if (m === 'fa') {
        enEl.style.display = 'none';
        faEl.style.display = 'block';
        if (faPages[0]) faPages[0].classList.add('page-break');
        if (faPages[1]) faPages[1].classList.remove('page-break');
      } else if (m === 'en') {
        enEl.style.display = 'block';
        faEl.style.display = 'none';
        if (enPages[0]) enPages[0].classList.add('page-break');
        if (enPages[1]) enPages[1].classList.remove('page-break');
      } else {
        enEl.style.display = 'block';
        faEl.style.display = 'block';
        if (enPages[0]) enPages[0].classList.add('page-break');
        if (enPages[1]) enPages[1].classList.add('page-break');
        if (faPages[0]) faPages[0].classList.add('page-break');
        if (faPages[1]) faPages[1].classList.remove('page-break');
      }
    }

    document.body.style.backgroundColor = '#FFFFFF';
    document.body.style.color = '#111827';
  }, mode);

  await new Promise(r => setTimeout(r, 400));

  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: {
      top: '8mm',
      right: '8mm',
      bottom: '8mm',
      left: '8mm'
    }
  });

  const outRoot = path.join(__dirname, filename);
  const outPublic = path.join(__dirname, 'public', filename);
  const outDist = path.join(__dirname, 'dist', filename);

  fs.writeFileSync(outPublic, pdfBuffer);
  fs.writeFileSync(outRoot, pdfBuffer);
  fs.writeFileSync(outDist, pdfBuffer);

  console.log(`Generated ${filename} (${(pdfBuffer.length / 1024).toFixed(1)} KB)`);
}

async function run() {
  server.listen(PORT, async () => {
    console.log(`PDF generator server running at http://localhost:${PORT}`);
    const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
    const browser = await puppeteer.launch({
      executablePath: chromePath,
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--window-size=1200,1600']
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 2 });

    try {
      await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle0' });
      await new Promise(r => setTimeout(r, 2000));

      // Generate all 3 PDFs cleanly
      await renderEdition(page, 'fa', 'Seyyed_Nima_Rounaghi_Resume_FA.pdf');
      await renderEdition(page, 'en', 'Seyyed_Nima_Rounaghi_Resume_EN.pdf');
      await renderEdition(page, 'dual', 'Seyyed_Nima_Rounaghi_Resume.pdf');
    } catch (err) {
      console.error('PDF generation error:', err);
      process.exitCode = 1;
    } finally {
      await browser.close();
      server.close();
      process.exit(0);
    }
  });
}

run();
