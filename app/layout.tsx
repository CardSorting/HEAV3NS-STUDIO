/** [LAYER: UI] Root document shell for the HEAV3NS website. */

import type { Metadata } from 'next';
import './globals.css';
import './system.css';
import './footer.css';
import { SiteFooter } from '../src/components/navigation/SiteFooter';
import { MajoGlobalTrigger } from '../src/components/navigation/MajoGlobalTrigger';

export const metadata: Metadata = {
  metadataBase: new URL('https://heav3ns.com'),
  title: 'HEAV3NS — Experimental Media Lab',
  description:
    'We build software, systems, media, and physical artifacts for the agent age. Build the artifact. Release it. See what survives.',
  openGraph: {
    title: 'HEAV3NS — Experimental Media Lab',
    description:
      'We build software, systems, media, and physical artifacts for the agent age. Build the artifact. Release it. See what survives.',
    siteName: 'HEAV3NS',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'HEAV3NS — Experimental Media Lab',
    description:
      'We build software, systems, media, and physical artifacts for the agent age. Build the artifact. Release it. See what survives.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {/*
          THESIS: HEAV3NS is an experimental media lab across software, agents, media, and physical artifacts.
          OWN-WORLD: ink void, bone labels, oxidized geometry, acid signal events.
          STORY: encounter the lab, meet its artifacts, then follow whichever work asks for more depth.
          FIRST VIEWPORT: category, wordmark, artifact, and one clear path into the work.
          FORM: archaeological interface / continuous home composition with independent story routes.
          FINISH: artifacts lead into open systems, media, Hard Tech, ACI, doctrine, research, and history.
        */}
        {children}
        <MajoGlobalTrigger />
        <SiteFooter />
      </body>
    </html>
  );
}
