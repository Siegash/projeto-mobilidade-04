import { useState } from 'react';
import {
  Accessibility,
  Contrast,
  Hand,
  Link2,
  PauseCircle,
  RotateCcw,
  SlidersHorizontal,
  Type,
} from 'lucide-react';
import { useAccessibility, type FontScale } from '../context/AccessibilityContext';

const FONT_SCALES: { value: FontScale; label: string }[] = [
  { value: 100, label: 'A' },
  { value: 112, label: 'A+' },
  { value: 125, label: 'A++' },
];

export function AccessibilityToolbar() {
  const {
    settings,
    setFontScale,
    toggleHighContrast,
    toggleDyslexiaSpacing,
    toggleReduceMotion,
    toggleHighlightLinks,
    toggleVlibras,
    resetSettings,
    vlibrasStatus,
    liveAnnouncement,
  } = useAccessibility();

  const [expanded, setExpanded] = useState(true);

  const hasCustomSettings =
    settings.fontScale !== 100 ||
    settings.highContrast ||
    settings.dyslexiaSpacing ||
    settings.reduceMotion ||
    settings.highlightLinks ||
    settings.vlibrasEnabled;

  return (
    <section
      id="acessibilidade"
      aria-labelledby="a11y-toolbar-heading"
      className="border-b border-slate-200 bg-slate-100/80"
    >
      <div className="mx-auto max-w-6xl px-6 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Accessibility className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
            <h2
              id="a11y-toolbar-heading"
              className="text-xs font-semibold text-slate-900"
            >
              Recursos de Acessibilidade e Libras
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {hasCustomSettings && (
              <button
                type="button"
                onClick={resetSettings}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restaurar</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              aria-controls="a11y-controls-panel"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{expanded ? 'Ocultar controles' : 'Mostrar controles'}</span>
            </button>
          </div>
        </div>

        {expanded && (
          <div
            id="a11y-controls-panel"
            className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3"
          >
            {/* Font size selector */}
            <div
              role="group"
              aria-label="Tamanho do texto"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white p-1"
            >
              <span className="inline-flex items-center gap-1 px-2 text-xs font-medium text-slate-600">
                <Type className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Texto</span>
              </span>
              {FONT_SCALES.map((item) => {
                const active = settings.fontScale === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    aria-label={`Tamanho de texto ${item.value}%`}
                    onClick={() => setFontScale(item.value)}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-blue-700 text-white a11y-primary-btn'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-pressed={settings.highContrast}
              onClick={toggleHighContrast}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.highContrast
                  ? 'border-blue-700 bg-blue-700 text-white a11y-primary-btn'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Contrast className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Alto Contraste</span>
            </button>

            <button
              type="button"
              aria-pressed={settings.dyslexiaSpacing}
              onClick={toggleDyslexiaSpacing}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.dyslexiaSpacing
                  ? 'border-blue-700 bg-blue-700 text-white a11y-primary-btn'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <span>Espaçamento Leitura</span>
            </button>

            <button
              type="button"
              aria-pressed={settings.highlightLinks}
              onClick={toggleHighlightLinks}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.highlightLinks
                  ? 'border-blue-700 bg-blue-700 text-white a11y-primary-btn'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <Link2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Destacar Links</span>
            </button>

            <button
              type="button"
              aria-pressed={settings.reduceMotion}
              onClick={toggleReduceMotion}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.reduceMotion
                  ? 'border-blue-700 bg-blue-700 text-white a11y-primary-btn'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
              }`}
            >
              <PauseCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Reduzir Animações</span>
            </button>

            <button
              type="button"
              aria-pressed={settings.vlibrasEnabled}
              onClick={toggleVlibras}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                settings.vlibrasEnabled
                  ? 'border-blue-700 bg-blue-700 text-white a11y-primary-btn'
                  : 'border-blue-200 bg-blue-50 text-blue-900 hover:bg-blue-100'
              }`}
            >
              <Hand className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {settings.vlibrasEnabled ? 'VLibras Ativo' : 'Ativar Intérprete VLibras'}
              </span>
            </button>
          </div>
        )}

        {/* Visual feedback bar for deaf and hard-of-hearing users (zero audio dependency) */}
        {(liveAnnouncement || (settings.vlibrasEnabled && vlibrasStatus === 'unavailable')) && (
          <div
            role="status"
            className="mt-2.5 rounded-md border border-blue-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 a11y-surface"
          >
            {settings.vlibrasEnabled && vlibrasStatus === 'unavailable'
              ? 'O plugin externo VLibras está indisponível neste ambiente no momento.'
              : liveAnnouncement}
          </div>
        )}
      </div>
    </section>
  );
}
