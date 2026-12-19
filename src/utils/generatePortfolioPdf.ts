import { createElement } from 'react';
import { createRoot } from 'react-dom/client';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';
import { PDF_PAGE_HEIGHT, PDF_PAGE_WIDTH, PdfExportDocument } from '../components/PdfExportDocument';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
export const PORTFOLIO_PDF_FILENAME = 'Antony_Amalesh_J_Portfolio.pdf';

/**
 * Waits until all fonts and every <img> inside root are fully loaded and decoded.
 */
async function waitForAssets(root: HTMLElement): Promise<void> {
  if ('fonts' in document && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const images = Array.from(root.querySelectorAll('img'));
  await Promise.all(
    images.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            if (typeof img.decode === 'function') {
              img.decode().then(resolve).catch(resolve);
            } else {
              resolve();
            }
            return;
          }
          const done = () => resolve();
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
          window.setTimeout(done, 4500);
        })
    )
  );

  // Allow two animation frames for layout and image painting to settle
  await new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
  );
}

/**
 * Generates and downloads a multi-page A4 PDF of the complete portfolio website,
 * preserving dark engineering theme colors, project screenshots, clickable links,
 * footer ownership, and page numbering.
 */
export async function generatePortfolioPdf(): Promise<{ pageCount: number; filename: string }> {
  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.position = 'fixed';
  host.style.left = '-10000px';
  host.style.top = '0';
  host.style.width = `${PDF_PAGE_WIDTH}px`;
  host.style.zIndex = '-1';
  host.style.pointerEvents = 'none';
  document.body.appendChild(host);

  const reactRoot = createRoot(host);

  try {
    reactRoot.render(createElement(PdfExportDocument));

    // Wait for React commit + fonts + images
    await new Promise<void>((resolve) => window.setTimeout(resolve, 60));
    await waitForAssets(host);

    const pageNodes = Array.from(host.querySelectorAll<HTMLElement>('[data-pdf-page]'));
    if (!pageNodes.length) {
      throw new Error('No PDF pages rendered.');
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    pdf.setProperties({
      title: `${PORTFOLIO_DATA.profile.fullName} — Engineering Portfolio`,
      subject: PORTFOLIO_DATA.profile.identityLine,
      author: PORTFOLIO_DATA.profile.fullName,
      keywords: 'ECE, Embedded Systems, IoT, ESP32, Arduino, Portfolio, FORESTGUARD AI, Smart Library',
      creator: 'Antony Amalesh J Portfolio Website',
    });

    const totalPages = pageNodes.length;
    const scaleX = A4_WIDTH_MM / PDF_PAGE_WIDTH;
    const scaleY = A4_HEIGHT_MM / PDF_PAGE_HEIGHT;

    for (let i = 0; i < totalPages; i++) {
      const pageEl = pageNodes[i];
      if (i > 0) {
        pdf.addPage('a4', 'portrait');
      }

      // Capture clickable anchor coordinates before canvas rasterization
      const pageRect = pageEl.getBoundingClientRect();
      const linkTargets = Array.from(pageEl.querySelectorAll<HTMLAnchorElement>('a[data-pdf-link]')).map(
        (anchor) => {
          const r = anchor.getBoundingClientRect();
          return {
            url: anchor.dataset.pdfLink || anchor.href,
            x: (r.left - pageRect.left) * scaleX,
            y: (r.top - pageRect.top) * scaleY,
            w: r.width * scaleX,
            h: r.height * scaleY,
          };
        }
      );

      const canvas = await html2canvas(pageEl, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#071426',
        width: PDF_PAGE_WIDTH,
        height: PDF_PAGE_HEIGHT,
        windowWidth: PDF_PAGE_WIDTH,
        windowHeight: PDF_PAGE_HEIGHT,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.94);
      pdf.addImage(imgData, 'JPEG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM, undefined, 'FAST');

      // Attach native clickable PDF link annotations
      for (const link of linkTargets) {
        if (link.url && link.w > 0 && link.h > 0) {
          pdf.link(link.x, link.y, link.w, link.h, { url: link.url });
        }
      }

      // Vector footer bar, owner name, clickable portfolio link & page numbering
      const footerY = A4_HEIGHT_MM - 8.5;
      pdf.setDrawColor(29, 53, 87);
      pdf.setLineWidth(0.25);
      pdf.line(10, A4_HEIGHT_MM - 13, A4_WIDTH_MM - 10, A4_HEIGHT_MM - 13);

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.2);
      pdf.setTextColor(229, 231, 235);
      pdf.text(`${PORTFOLIO_DATA.profile.fullName} — Engineering & Technology Portfolio`, 10, footerY);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.8);
      pdf.setTextColor(56, 189, 248);
      const urlText = 'https://antonyamalesh123-beep.github.io/';
      pdf.textWithLink(urlText, 108, footerY, { url: urlText });

      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(8.2);
      pdf.setTextColor(148, 163, 184);
      pdf.text(`Page ${i + 1} of ${totalPages}`, A4_WIDTH_MM - 10, footerY, { align: 'right' });
    }

    pdf.save(PORTFOLIO_PDF_FILENAME);
    return { pageCount: totalPages, filename: PORTFOLIO_PDF_FILENAME };
  } finally {
    reactRoot.unmount();
    host.remove();
  }
}
