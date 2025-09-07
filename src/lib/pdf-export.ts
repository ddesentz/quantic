// pdf-export.ts
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import React from "react";
import ReactDOM from "react-dom/client";

type PdfFormat = "a4" | "letter" | [number, number]; // jsPDF format (pts unless unit overriden)
type Orientation = "portrait" | "landscape";

export type DownloadPdfOptions = {
  filename?: string; // default: export.pdf
  format?: PdfFormat; // default: "a4"
  orientation?: Orientation; // default: "portrait"
  background?: string; // default: "#ffffff"
  scale?: number; // default: 2 (rendering scale for crispness)
  className?: string; // optional wrapper classes (e.g., bg-white p-8)
};

/**
 * Render a React element off-screen, capture it to a multi-page PDF, and download it.
 * Keeps your existing CSS because it renders in the DOM (not a canvas-only renderer).
 */
export async function downloadComponentAsPDF(
  element: React.ReactElement,
  opts: DownloadPdfOptions = {}
) {
  const {
    filename = "export.pdf",
    format = "a4",
    orientation = "portrait",
    background = "#ffffff",
    className,
  } = opts;

  // 1) Create a PDF to get page sizes (use px unit for easy 1:1 with canvas)
  const pdf = new jsPDF({ unit: "px", format, orientation });
  const pdfPageWidth = pdf.internal.pageSize.getWidth();
  const pdfPageHeight = pdf.internal.pageSize.getHeight();

  // 2) Mount an off-screen container at the exact PDF page width
  // so the snapshot fits page width perfectly.
  const host = document.createElement("div");
  Object.assign(host.style, {
    position: "fixed",
    left: "-10000px",
    top: "0",
    width: `${pdfPageWidth}px`,
    // Ensure background so transparent areas don't turn black in PDF
    background,
    // Allow natural height
  } as CSSStyleDeclaration);
  if (className) host.className = className;
  document.body.appendChild(host);

  // 3) Render the React element inside
  const root = ReactDOM.createRoot(host);
  root.render(element);

  // 4) Wait for layout, fonts, and images
  await new Promise(requestAnimationFrame);
  if (document.fonts && "ready" in document.fonts) {
    try {
      await (document.fonts as any).ready;
    } catch {}
  }
  await waitForImages(host);

  // 5) Snapshot with html2canvas (higher scale == sharper PDF)
  const canvas = await html2canvas(host, {
    backgroundColor: "#ffffff",
    scale: 2,
    logging: false,
    onclone: (doc) => {
      const win = doc.defaultView!;
      const okRx = /okl(ch|ab)|color-mix\([^)]*oklab/i;

      doc.querySelectorAll<HTMLElement>("*").forEach((node) => {
        const cs = win.getComputedStyle(node);
        const s = node.style;

        // Force common color props to resolved RGB/RGBA
        s.color = cs.color;
        s.backgroundColor = cs.backgroundColor;
        s.borderTopColor = cs.borderTopColor;
        s.borderRightColor = cs.borderRightColor;
        s.borderBottomColor = cs.borderBottomColor;
        s.borderLeftColor = cs.borderLeftColor;
        s.outlineColor = cs.outlineColor;

        // Shadows/text-shadows: if they contain okl*, drop them (fallback to bg/color)
        const bs = cs.boxShadow;
        if (bs && okRx.test(bs)) s.boxShadow = "none";
        else s.boxShadow = bs;

        const ts = (cs as any).textShadow as string;
        if (ts && okRx.test(ts)) (s as any).textShadow = "none";
        else (s as any).textShadow = ts;

        // Background images/gradients: if they contain okl*, drop the image (keep bg-color)
        const bgImg = cs.backgroundImage;
        if (bgImg && okRx.test(bgImg)) s.backgroundImage = "none";
        else s.backgroundImage = bgImg;

        // SVG fill/stroke
        const fill = (cs as any).fill as string | undefined;
        if (fill) (s as any).fill = okRx.test(fill) ? cs.color : fill;

        const stroke = (cs as any).stroke as string | undefined;
        if (stroke) (s as any).stroke = okRx.test(stroke) ? cs.color : stroke;

        // Optional: sanitize custom props that include okl* to avoid downstream references
        for (let i = 0; i < cs.length; i++) {
          const name = cs[i];
          if (name.startsWith("--")) {
            const val = cs.getPropertyValue(name);
            if (okRx.test(val)) {
              // crude neutralization: replace with resolved color or remove
              node.style.setProperty(name, cs.color);
            }
          }
        }
      });
    },
  });

  // 6) Slice the tall canvas into PDF-sized pages
  const imgWidth = pdfPageWidth;
  const pageHeightPx = Math.floor(
    (canvas.width * pdfPageHeight) / pdfPageWidth
  ); // pixels per PDF page when fitted to width

  const pageCanvas = document.createElement("canvas");
  pageCanvas.width = canvas.width;
  pageCanvas.height = pageHeightPx;
  const pageCtx = pageCanvas.getContext("2d")!;

  let rendered = 0;
  let pageIndex = 0;

  while (rendered < canvas.height) {
    const sliceHeight = Math.min(pageHeightPx, canvas.height - rendered);

    // Draw a slice of the big canvas onto a page-sized canvas
    pageCanvas.height = sliceHeight; // adjust last page height
    pageCtx.clearRect(0, 0, pageCanvas.width, pageCanvas.height);
    pageCtx.drawImage(
      canvas,
      0,
      rendered,
      canvas.width,
      sliceHeight, // src rect
      0,
      0,
      pageCanvas.width,
      sliceHeight // dst rect
    );

    const imgData = pageCanvas.toDataURL("image/png");
    if (pageIndex > 0) pdf.addPage();

    // Height on PDF must respect proportional slice
    const slicePdfHeight = (sliceHeight / pageHeightPx) * pdfPageHeight;

    pdf.addImage(imgData, "PNG", 0, 0, imgWidth, slicePdfHeight);
    rendered += sliceHeight;
    pageIndex++;
  }

  // 7) Cleanup & download
  root.unmount();
  host.remove();
  pdf.save(filename);
}

/** Wait for <img> elements inside host to finish loading */
async function waitForImages(host: HTMLElement) {
  const imgs = Array.from(host.querySelectorAll("img"));
  if (imgs.length === 0) return;

  await Promise.allSettled(
    imgs.map(
      (img) =>
        new Promise<void>((resolve) => {
          if (img.complete) return resolve();
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        })
    )
  );
}
