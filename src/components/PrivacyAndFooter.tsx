import { useEffect, useState } from 'react';
import { Check, Copy, MessageSquareText, ShieldCheck, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

type CookiePreference = 'accepted' | 'rejected' | 'unset';

const STORAGE_KEY = 'mobilidade_cookie_pref';

export function PrivacyAndFooter() {
  const { announce } = useAccessibility();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [cookiePref, setCookiePref] = useState<CookiePreference>('unset');
  const [savedFeedback, setSavedFeedback] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'accepted' || stored === 'rejected') {
        setCookiePref(stored);
      }
    } catch {
      // Ignore storage restrictions
    }
  }, []);

  useEffect(() => {
    if (!privacyOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPrivacyOpen(false);
        announce('Janela de Política de Privacidade fechada.');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [privacyOpen, announce]);

  const updateCookiePref = (choice: 'accepted' | 'rejected') => {
    setCookiePref(choice);
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage restrictions
    }
    const msg =
      choice === 'accepted'
        ? 'Preferência salva: cookies analíticos opcionais ativados.'
        : 'Preferência salva: apenas cookies essenciais ativos.';
    setSavedFeedback(msg);
    announce(msg);
    window.setTimeout(() => setSavedFeedback(null), 3500);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('privacidade@exemplo.com');
      setCopiedEmail(true);
      announce('E-mail de contato acessível copiado: privacidade@exemplo.com');
      window.setTimeout(() => setCopiedEmail(false), 3000);
    } catch {
      announce('E-mail de contato: privacidade@exemplo.com');
    }
  };

  return (
    <>
      <footer className="border-t border-slate-200 bg-slate-50 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <p className="font-display text-sm font-semibold text-slate-900">
              Mobilidade Urbana
            </p>
            <p className="text-xs text-slate-600">
              © 2026 Projeto Mobilidade Urbana · Conteúdo educativo sobre tempo no trânsito
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-slate-600">
              <MessageSquareText className="h-3.5 w-3.5 text-blue-700 shrink-0" aria-hidden="true" />
              <span>Atendimento acessível para pessoas surdas via texto/e-mail (sem chamadas de voz).</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a href="#acessibilidade" className="hover:text-slate-900 hover:underline underline-offset-4">
              Acessibilidade
            </a>
            <a href="#video" className="hover:text-slate-900 hover:underline underline-offset-4">
              Vídeo
            </a>
            <a href="#pesquisa" className="hover:text-slate-900 hover:underline underline-offset-4">
              Pesquisa
            </a>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 text-slate-700 hover:text-blue-700 hover:underline underline-offset-4"
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Política de Privacidade e Cookies (LGPD)</span>
            </button>
          </div>
        </div>
      </footer>

      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
        >
          <div className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl a11y-surface">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <h2 id="privacy-modal-title" className="font-display text-lg font-bold text-slate-900">
                  Política de Privacidade — Mobilidade Urbana
                </h2>
                <p className="text-xs text-slate-500">
                  Última atualização: 1 de dezembro de 2026 · Conformidade LGPD (Lei nº 13.709/2018)
                </p>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => setPrivacyOpen(false)}
                aria-label="Fechar Política de Privacidade"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-slate-700">
              <p>
                Esta Política descreve como o projeto <strong>Mobilidade Urbana</strong> trata as informações dos visitantes, em conformidade com a <strong>LGPD (Lei nº 13.709/2018)</strong>.
              </p>

              <div>
                <h3 className="font-display text-sm font-semibold text-blue-700">
                  1. Dados coletados
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  <li>Resposta ao formulário &ldquo;Gostou do vídeo?&rdquo; (Sim/Não), via Google Forms.</li>
                  <li>Cookies analíticos opcionais, apenas se você aceitar nas preferências abaixo.</li>
                </ul>
                <p className="mt-2 font-medium text-slate-900">
                  Não coletamos dados sensíveis. As preferências de acessibilidade funcionam localmente no seu navegador.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-blue-700">
                  2. Base legal
                </h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  <li>Consentimento (art. 7º, I) para cookies opcionais e formulário.</li>
                  <li>Legítimo interesse (art. 7º, IX) para segurança da aplicação.</li>
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-blue-700">
                  3. Compartilhamento
                </h3>
                <p className="mt-1">
                  Serviços de terceiros incorporados na página: Canva (apresentação em vídeo), Google Forms (pesquisa de opinião) e VLibras (quando ativado voluntariamente pelo visitante).
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-blue-700">
                  4. Seus direitos (art. 18) e Canal Acessível por Texto
                </h3>
                <p className="mt-1">
                  Acesso, correção, eliminação e revogação do consentimento com atendimento integralmente escrito (sem exigência de ligação telefônica). Encarregado (DPO): Cristiano Almeida.
                </p>
                <div className="mt-2.5 flex flex-wrap items-center gap-3">
                  <a
                    href="mailto:privacidade@exemplo.com"
                    className="font-mono text-xs font-semibold text-blue-700 underline underline-offset-4"
                  >
                    privacidade@exemplo.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 a11y-surface"
                  >
                    {copiedEmail ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{copiedEmail ? 'E-mail copiado' : 'Copiar e-mail'}</span>
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 a11y-surface">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-slate-900">
                    Preferências de Cookies
                  </h3>
                  <span className="font-mono text-xs text-slate-600">
                    Estado:{' '}
                    {cookiePref === 'accepted'
                      ? 'Analíticos aceitos'
                      : cookiePref === 'rejected'
                        ? 'Apenas essenciais'
                        : 'Não definido'}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Utilizamos cookies essenciais para o funcionamento da página e analíticos opcionais apenas mediante sua autorização.
                </p>

                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateCookiePref('rejected')}
                    className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                      cookiePref === 'rejected'
                        ? 'border-slate-900 bg-slate-900 text-white a11y-primary-btn'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Rejeitar opcionais
                  </button>
                  <button
                    type="button"
                    onClick={() => updateCookiePref('accepted')}
                    className={`rounded-md border px-4 py-2 text-xs font-semibold transition-colors ${
                      cookiePref === 'accepted'
                        ? 'border-blue-700 bg-blue-700 text-white a11y-primary-btn'
                        : 'border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100'
                    }`}
                  >
                    Aceitar todos
                  </button>
                </div>

                {savedFeedback && (
                  <p className="mt-2.5 text-xs font-medium text-emerald-700" role="status">
                    {savedFeedback}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
