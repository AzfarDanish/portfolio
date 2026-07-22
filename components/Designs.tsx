"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { designs } from "@/lib/data";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function Designs() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [pdfBlob, setPdfBlob] = useState<Blob | null>(null);
  const [contentWidth, setContentWidth] = useState(800);
  const [renderedPages, setRenderedPages] = useState<Set<number>>(new Set());
  const [renderedThumbs, setRenderedThumbs] = useState<Set<number>>(new Set());
  const [docStatus, setDocStatus] = useState<"loading" | "loaded" | "error">("loading");
  const contentRef = useRef<HTMLDivElement>(null);
  const pdfCache = useRef(new Map<string, Blob>());

  useEffect(() => {
    designs.forEach((design) => {
      if (!pdfCache.current.has(design.file)) {
        fetch(design.file)
          .then((r) => r.blob())
          .then((blob) => {
            pdfCache.current.set(design.file, blob);
          })
          .catch(() => {});
      }
    });
  }, []);

    useEffect(() => {
      if (lightbox !== null) {
        document.body.style.overflow = "hidden";
        setDocStatus("loading");
      } else {
        document.body.style.overflow = "";
        setPdfBlob(null);
        setNumPages(0);
        setRenderedPages(new Set());
        setDocStatus("loading");
      }
      return () => {
        document.body.style.overflow = "";
      };
    }, [lightbox]);

  useEffect(() => {
    if (lightbox === null) return;
    const el = contentRef.current;
    if (!el) return;
    setContentWidth(el.clientWidth);
    const handleResize = () => {
      if (contentRef.current) {
        setContentWidth(contentRef.current.clientWidth);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [lightbox]);

  const onLoadSuccess = useCallback(({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setDocStatus("loaded");
  }, []);

  const onLoadError = useCallback(() => {
    setDocStatus("error");
  }, []);

  const onPageRenderSuccess = useCallback((pageNumber: number) => {
    setRenderedPages((prev) => {
      const next = new Set(prev);
      next.add(pageNumber);
      return next;
    });
  }, []);

  const onThumbRender = useCallback((index: number) => {
    setRenderedThumbs((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, []);

  const openLightbox = async (index: number) => {
    const design = designs[index];
    const cached = pdfCache.current.get(design.file);
    if (cached) {
      setPdfBlob(cached);
    } else {
      const response = await fetch(design.file);
      const blob = await response.blob();
      pdfCache.current.set(design.file, blob);
      setPdfBlob(blob);
    }
    setLightbox(index);
  };

  return (
    <section id="work" className="py-20 md:py-28 px-6 md:px-12 lg:px-16 w-full">
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ open ~/designs
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="font-mono text-xs text-muted mb-6">
        {`> ${designs.length} file${designs.length !== 1 ? "s" : ""} found`}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {designs.map((design, i) => (
          <button
            key={i}
            onClick={() => openLightbox(i)}
            className="group text-left border border-[#e2e2e2] hover:border-accent transition-colors overflow-hidden"
          >
            <div className="relative w-full h-64 overflow-hidden bg-[#f0efeb] flex items-start justify-center">
              {!renderedThumbs.has(i) && (
                <div className="absolute inset-0 bg-[#f0efeb] font-mono text-[0.6875rem] text-black/50 flex items-center justify-center z-10">
                  $ loading preview<span className="animate-blink">_</span>
                </div>
              )}
              <Document file={design.file} loading={null} error={null}>
                <div className="mix-blend-multiply">
                  <Page
                    pageNumber={1}
                    width={400}
                    onRenderSuccess={() => onThumbRender(i)}
                    className={`group-hover:scale-[1.02] transition-transform duration-300${!renderedThumbs.has(i) ? ' invisible' : ''}`}
                  />
                </div>
              </Document>
            </div>
            <div className="p-4 border-t border-[#e2e2e2]">
              <p className="font-mono text-sm text-ink mb-1">{design.title}</p>
              <p className="font-mono text-[0.6875rem] text-muted">{design.description}</p>
            </div>
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-start justify-center pt-16 pb-8 overflow-y-auto"
          onClick={() => setLightbox(null)}
        >
          <div className="fixed top-0 left-0 right-0 z-10 bg-black/60 backdrop-blur-sm border-b border-white/10 px-6 h-12 flex items-center gap-4">
            <span className="font-mono text-xs text-white/70">
              $ {designs[lightbox].title}
            </span>
            <span className="font-mono text-[0.625rem] text-white/40 ml-auto">
              {numPages > 0 ? `${numPages} page${numPages !== 1 ? "s" : ""}` : ""}
            </span>
            <button
              onClick={() => setLightbox(null)}
              className="font-mono text-xs text-white/70 hover:text-white transition-colors bg-white/10 px-2 py-1"
            >
              [ESC] close
            </button>
          </div>

          {(!pdfBlob || docStatus !== "loaded") && (
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-[60]">
              <p className="font-mono text-xs text-white/50">
                {!pdfBlob && "$ loading document..."}
                {pdfBlob && docStatus === "loading" && "$ rendering pages..."}
                {docStatus === "error" && "$ failed to load document"}
              </p>
            </div>
          )}

          {pdfBlob && (
            <div className="w-full max-w-5xl mx-auto px-4">
              <div
                ref={contentRef}
                onClick={(e) => e.stopPropagation()}
              >
                <Document
                  file={pdfBlob}
                  onLoadSuccess={onLoadSuccess}
                  onLoadError={onLoadError}
                  loading={null}
                  error={null}
                >
                  {Array.from({ length: numPages }, (_, i) => {
                    const pageNum = i + 1;
                    const isLoading = !renderedPages.has(pageNum);
                    return (
                      <div key={i} className="mb-4 shadow-lg relative bg-[#f0efeb]" style={{ minHeight: isLoading ? 200 : undefined }}>
                        <div className="mix-blend-multiply">
                          <Page
                            pageNumber={pageNum}
                            width={contentWidth}
                            onRenderSuccess={() => onPageRenderSuccess(pageNum)}
                          />
                        </div>
                        {isLoading && (
                          <div className="absolute inset-0 bg-[#f0efeb] font-mono text-sm text-black/50 flex items-start justify-center pt-4">
                            $ page {pageNum}
                            <span className="animate-blink">_</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </Document>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
