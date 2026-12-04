import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';

export type FontScale = 100 | 112 | 125;

export interface AccessibilitySettings {
  fontScale: FontScale;
  highContrast: boolean;
  dyslexiaSpacing: boolean;
  reduceMotion: boolean;
  highlightLinks: boolean;
  vlibrasEnabled: boolean;
}

interface AccessibilityContextValue {
  settings: AccessibilitySettings;
  setFontScale: (scale: FontScale) => void;
  toggleHighContrast: () => void;
  toggleDyslexiaSpacing: () => void;
  toggleReduceMotion: () => void;
  toggleHighlightLinks: () => void;
  toggleVlibras: () => void;
  resetSettings: () => void;
  vlibrasStatus: 'idle' | 'loading' | 'ready' | 'unavailable';
  liveAnnouncement: string;
  announce: (message: string) => void;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontScale: 100,
  highContrast: false,
  dyslexiaSpacing: false,
  reduceMotion: false,
  highlightLinks: false,
  vlibrasEnabled: false,
};

const STORAGE_KEY = 'mobilidade_a11y_settings_v1';

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

declare global {
  interface Window {
    VLibras?: {
      Widget: new (url: string) => unknown;
    };
  }
}

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SETTINGS;
  });

  const [vlibrasStatus, setVlibrasStatus] = useState<
    'idle' | 'loading' | 'ready' | 'unavailable'
  >('idle');
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const announce = useCallback((message: string) => {
    setLiveAnnouncement('');
    window.setTimeout(() => {
      setLiveAnnouncement(message);
    }, 30);
  }, []);

  // Persist & apply HTML classes/attributes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }

    const root = document.documentElement;
    root.style.fontSize = `${settings.fontScale}%`;

    root.classList.toggle('a11y-high-contrast', settings.highContrast);
    root.classList.toggle('a11y-spacing', settings.dyslexiaSpacing);
    root.classList.toggle('a11y-reduce-motion', settings.reduceMotion);
    root.classList.toggle('a11y-highlight-links', settings.highlightLinks);
  }, [settings]);

  // Dynamically load official VLibras widget when toggled on
  useEffect(() => {
    const existingWrapper = document.getElementById('vlibras-widget-container');

    if (!settings.vlibrasEnabled) {
      if (existingWrapper) {
        existingWrapper.style.display = 'none';
      }
      return;
    }

    if (existingWrapper) {
      existingWrapper.style.display = 'block';
      setVlibrasStatus('ready');
      return;
    }

    setVlibrasStatus('loading');

    const wrapper = document.createElement('div');
    wrapper.id = 'vlibras-widget-container';
    wrapper.setAttribute('vw', '');
    wrapper.className = 'enabled';
    wrapper.innerHTML = `
      <div vw-access-button class="active"></div>
      <div vw-plugin-wrapper>
        <div class="vw-plugin-top-wrapper"></div>
      </div>
    `;
    document.body.appendChild(wrapper);

    const existingScript = document.getElementById('vlibras-plugin-script');
    if (existingScript && window.VLibras?.Widget) {
      try {
        new window.VLibras.Widget('https://vlibras.gov.br/app');
        setVlibrasStatus('ready');
      } catch {
        setVlibrasStatus('unavailable');
      }
      return;
    }

    const script = document.createElement('script');
    script.id = 'vlibras-plugin-script';
    script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    script.async = true;
    script.onload = () => {
      try {
        if (window.VLibras?.Widget) {
          new window.VLibras.Widget('https://vlibras.gov.br/app');
          setVlibrasStatus('ready');
          announce('Intérprete virtual em Libras (VLibras) ativado.');
        } else {
          setVlibrasStatus('unavailable');
        }
      } catch {
        setVlibrasStatus('unavailable');
      }
    };
    script.onerror = () => {
      setVlibrasStatus('unavailable');
      announce(
        'O plugin externo VLibras não pôde ser carregado neste navegador.',
      );
    };
    document.body.appendChild(script);
  }, [settings.vlibrasEnabled, announce]);

  const setFontScale = useCallback(
    (fontScale: FontScale) => {
      setSettings((prev) => ({ ...prev, fontScale }));
      announce(`Tamanho do texto ajustado para ${fontScale}%.`);
    },
    [announce],
  );

  const toggleHighContrast = useCallback(() => {
    setSettings((prev) => {
      const next = !prev.highContrast;
      announce(next ? 'Modo de alto contraste ativado.' : 'Modo de alto contraste desativado.');
      return { ...prev, highContrast: next };
    });
  }, [announce]);

  const toggleDyslexiaSpacing = useCallback(() => {
    setSettings((prev) => {
      const next = !prev.dyslexiaSpacing;
      announce(
        next
          ? 'Espaçamento ampliado de leitura ativado.'
          : 'Espaçamento padrão restaurado.',
      );
      return { ...prev, dyslexiaSpacing: next };
    });
  }, [announce]);

  const toggleReduceMotion = useCallback(() => {
    setSettings((prev) => {
      const next = !prev.reduceMotion;
      announce(next ? 'Animações reduzidas ativadas.' : 'Animações padrão restauradas.');
      return { ...prev, reduceMotion: next };
    });
  }, [announce]);

  const toggleHighlightLinks = useCallback(() => {
    setSettings((prev) => {
      const next = !prev.highlightLinks;
      announce(
        next
          ? 'Sublinhado reforçado em links e foco ativado.'
          : 'Destaque de links padrão restaurado.',
      );
      return { ...prev, highlightLinks: next };
    });
  }, [announce]);

  const toggleVlibras = useCallback(() => {
    setSettings((prev) => {
      const next = !prev.vlibrasEnabled;
      announce(
        next
          ? 'Carregando intérprete virtual em Libras (VLibras).'
          : 'Intérprete VLibras ocultado.',
      );
      return { ...prev, vlibrasEnabled: next };
    });
  }, [announce]);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    announce('Todas as preferências de acessibilidade foram restauradas ao padrão.');
  }, [announce]);

  return (
    <AccessibilityContext.Provider
      value={{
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
        announce,
      }}
    >
      {children}
      {/* Visual and Screen-Reader Live Region for non-audio status confirmations */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
