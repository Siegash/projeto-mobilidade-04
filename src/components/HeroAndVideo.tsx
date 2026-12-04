import { useState } from 'react';
import {
  ArrowDownRight,
  ExternalLink,
  Hand,
  PlayCircle,
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import {
  GENERATED_IMAGES,
  HERO_METRICS,
  PROJECT_URLS,
} from '../data/mobilityData';

export function HeroAndVideo() {
  const { toggleVlibras, settings } = useAccessibility();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <>
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-wide text-slate-500">
                  Projeto Mobilidade Urbana · Edição 2026 · Acessível em Libras
                </p>

                <h1
                  id="hero-heading"
                  className="mt-4 font-display text-4xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl leading-[1.08]"
                >
                  Mobilidade Urbana: Tempo no Trânsito
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                  Entenda quanto da sua rotina é absorvida pelos deslocamentos diários. Assista ao vídeo sobre mobilidade urbana, responda à pesquisa rápida e abra o guia completo em PDF.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 pt-2">
                <a
                  href="#video"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 a11y-primary-btn"
                >
                  <PlayCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Assistir ao Vídeo</span>
                </a>

                <a
                  href="#pesquisa"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-blue-700 whitespace-nowrap shrink-0"
                >
                  <span>Responder pesquisa rápida</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 a11y-surface">
                {!heroImgFailed ? (
                  <img
                    src={GENERATED_IMAGES.heroMobility}
                    alt="Avenida urbana com corredor exclusivo de ônibus, ciclovia arborizada e calçada ampla para pedestres"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 p-8 text-center text-white">
                    <svg
                      viewBox="0 0 64 64"
                      className="mb-3 h-12 w-12 text-blue-300"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M8 48h48M16 48V20l16-8 16 8v28M26 48V34h12v14" />
                    </svg>
                    <p className="font-display text-lg font-semibold">
                      Mobilidade Urbana e Espaço Viário
                    </p>
                    <p className="mt-1 text-xs text-slate-300">
                      Transporte coletivo, ciclovias e deslocamentos ativos
                    </p>
                  </div>
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent p-5">
                  <p className="text-xs font-medium text-slate-100">
                    Corredores dedicados e mobilidade ativa ampliam a capacidade da via e devolvem tempo à cidade.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((item) => (
              <div key={item.value} className="space-y-1.5">
                <p className="font-mono text-2xl font-semibold tracking-tight text-slate-900 tabular-nums">
                  {item.value}
                </p>
                <p className="text-sm leading-snug text-slate-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="video"
        aria-labelledby="video-heading"
        className="border-b border-slate-200 bg-slate-50 py-14 lg:py-20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-blue-700">
                01. Apresentação Audiovisual Acessível
              </p>
              <h2
                id="video-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance"
              >
                Assista ao vídeo: O custo invisível das horas no trânsito
              </h2>
            </div>

            <a
              href={PROJECT_URLS.canvaVideoDirect}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-blue-700 whitespace-nowrap shrink-0"
            >
              <span>Abrir em tela cheia no Canva</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm a11y-surface">
            <div className="relative aspect-video w-full bg-slate-900">
              {!videoLoaded && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-900 text-slate-300">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-slate-600 border-t-blue-400" />
                  <span className="text-xs">Carregando apresentação em vídeo...</span>
                </div>
              )}
              <iframe
                loading="lazy"
                src={PROJECT_URLS.canvaVideoEmbed}
                allowFullScreen
                allow="fullscreen"
                title="Vídeo: Mobilidade Urbana"
                onLoad={() => setVideoLoaded(true)}
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600 a11y-surface">
              <span>
                Conteúdo educativo · Mobilidade Urbana: Tempo no Trânsito
              </span>
              <button
                type="button"
                onClick={toggleVlibras}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline whitespace-nowrap shrink-0"
              >
                <Hand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {settings.vlibrasEnabled ? 'Intérprete VLibras ativado' : 'Ativar Intérprete VLibras'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
