import { useEffect, useState } from 'react';
import { ExternalLink, Eye, FileText, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { PROJECT_URLS } from '../data/mobilityData';

export function GuideAndSurvey() {
  const { announce } = useAccessibility();
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [formLoaded, setFormLoaded] = useState(false);

  useEffect(() => {
    if (!pdfModalOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPdfModalOpen(false);
        announce('Visualizador do guia PDF fechado.');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pdfModalOpen, announce]);

  return (
    <>
      <section
        id="pesquisa"
        aria-labelledby="pesquisa-heading"
        className="bg-white py-14 lg:py-20"
      >
        <div className="mx-auto max-w-4xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-blue-700">
                02. Pesquisa Rápida (100% em Texto)
              </p>
              <h2
                id="pesquisa-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance"
              >
                Gostou do vídeo? Deixe sua avaliação
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sua resposta via Google Forms ajuda a medir a clareza do conteúdo e orientar futuras edições do projeto.
              </p>
            </div>

            <a
              href={PROJECT_URLS.googleFormDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 whitespace-nowrap shrink-0"
            >
              <span>Abrir formulário externo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 a11y-surface">
            <div className="relative min-h-[468px] w-full bg-white">
              {!formLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-50 text-slate-500">
                  <div className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-blue-700" />
                  <span className="text-xs">Carregando pesquisa rápida...</span>
                </div>
              )}
              <iframe
                src={PROJECT_URLS.googleFormEmbed}
                title="Pesquisa sobre o vídeo"
                onLoad={() => setFormLoaded(true)}
                className="h-[480px] w-full border-0 sm:h-[468px]"
              >
                Carregando...
              </iframe>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={PROJECT_URLS.pdfGuide}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 a11y-primary-btn"
            >
              <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Abrir Guia de Mobilidade (PDF)</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => {
                setPdfModalOpen(true);
                announce('Visualizador do guia PDF aberto.');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0 a11y-surface"
            >
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Visualizar PDF na página</span>
            </button>
          </div>
        </div>
      </section>

      {pdfModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl a11y-surface">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5">
              <h3 id="pdf-modal-title" className="font-display text-base font-semibold text-slate-900 truncate">
                Guia de Mobilidade Urbana (PDF)
              </h3>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={PROJECT_URLS.pdfGuide}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <span>Abrir em nova aba</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  autoFocus
                  onClick={() => setPdfModalOpen(false)}
                  aria-label="Fechar visualizador de PDF"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex-1 bg-slate-100">
              <iframe
                src={PROJECT_URLS.pdfGuide}
                title="Visualizador do Guia de Mobilidade Urbana em PDF"
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
