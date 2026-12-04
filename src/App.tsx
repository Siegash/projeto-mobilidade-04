/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AccessibilityToolbar } from './components/AccessibilityToolbar';
import { GuideAndSurvey } from './components/GuideAndSurvey';
import { Header } from './components/Header';
import { HeroAndVideo } from './components/HeroAndVideo';
import { PrivacyAndFooter } from './components/PrivacyAndFooter';
import { AccessibilityProvider } from './context/AccessibilityContext';

export default function App() {
  return (
    <AccessibilityProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-700 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        <Header />
        <AccessibilityToolbar />

        <main id="conteudo-principal" tabIndex={-1} className="flex-1 focus:outline-none">
          <HeroAndVideo />
          <GuideAndSurvey />
        </main>

        <PrivacyAndFooter />
      </div>
    </AccessibilityProvider>
  );
}
