import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import NovaReleasePanel from './release-panel';
import styles from './nova.module.css';

export const metadata: Metadata = {
  title: 'NOVA Studio for macOS — HEAV3NS',
  metadataBase: new URL('https://heav3ns.com'),
  alternates: { canonical: '/nova' },
  description:
    'NOVA is a native macOS image studio for creating, exploring, and organizing images in one focused workspace.',
  openGraph: {
    title: 'NOVA Studio for macOS — HEAV3NS',
    description:
      'From first thought to finished image. Meet NOVA, a native image workspace for Mac.',
    siteName: 'HEAV3NS',
    type: 'website',
    url: '/nova',
    images: ['/images/nova/nova-character.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NOVA Studio for macOS — HEAV3NS',
    description:
      'A native macOS image studio for creating, exploring, and organizing images.',
    images: ['/images/nova/nova-character.png'],
  },
};

const sourceUrl = 'https://github.com/CardSorting/NOVA-Releases';

export default function NovaPage() {
  return (
    <div className={`heav3ns-experience ${styles.page}`}>
      <a className={styles.skip} href="#nova-main">Skip to NOVA content</a>

      <header className={`masthead ${styles.masthead}`}>
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="HEAV3NS Experimental Media Lab home">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash" aria-hidden="true">∕</span>
          <span className="masthead__route-tag">NOVA STUDIO</span>
        </div>
        <div className="masthead__status">
          <span className="status-dot status-dot--acid" aria-hidden="true" />
          <span className="status-label">NATIVE IMAGE STUDIO // macOS</span>
        </div>
        <nav className="masthead__actions" aria-label="NOVA navigation">
          <a className="masthead__nav-link" href="#studio">THE STUDIO</a>
          <a className="masthead__nav-link" href="#release">DOWNLOAD</a>
          <Link className="masthead__nav-link" href="/code">HEAV3NS-CODE</Link>
          <a className="masthead__nav-link masthead__nav-link--accent" href={sourceUrl} target="_blank" rel="noreferrer">
            RELEASES <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <main id="nova-main" className={styles.main}>
        <div className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">HEAV3NS LAB</Link><span aria-hidden="true">/</span><span>SOFTWARE</span><span aria-hidden="true">/</span><span aria-current="page">NOVA STUDIO</span>
        </div>

        <section className={styles.hero} aria-labelledby="nova-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.liveDot} />A native image workspace for Mac</p>
            <h1 id="nova-title">NOVA<br /><span>STUDIO</span></h1>
            <p className={styles.heroLead}>From first thought to finished image.</p>
            <p className={styles.heroDescription}>
              Create, explore, and keep your images together. NOVA brings image generation,
              text chat, a durable queue, and a searchable library into one focused macOS app.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#release">Get NOVA for Mac <span aria-hidden="true">↓</span></a>
              <a className={styles.secondaryLink} href="#studio">Explore the studio <span aria-hidden="true">↘</span></a>
            </div>
            <div className={styles.specs} aria-label="System requirements">
              <div><strong>macOS 13+</strong><span>Ventura or later</span></div>
              <div><strong>Native app</strong><span>Architecture-specific builds</span></div>
              <div><strong>Direct release</strong><span>GitHub Releases</span></div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.visualFrame}>
              <div className={styles.frameBar}>
                <span className={styles.frameLights} aria-hidden="true"><i /><i /><i /></span>
                <span>nova / studio-companion</span>
                <span className={styles.frameState}><i /> READY</span>
              </div>
              <div className={styles.characterWrap}>
                <Image
                  src="/images/nova/nova-character.png"
                  alt="NOVA's illustrated character with round glasses, dark hair, and a starry floral accent"
                  width={512}
                  height={512}
                  priority
                  className={styles.character}
                />
              </div>
              <div className={styles.frameCaption}>
                <div><small>CREATIVE WORKSPACE</small><strong>Made to stay in flow.</strong></div>
                <span className={styles.frameSignal}>N / 01</span>
              </div>
            </div>
            <div className={styles.visualStamp} aria-hidden="true"><span>N</span><i /></div>
            <p className={styles.visualNote}>PROMPT <span>→</span> IMAGE <span>→</span> LIBRARY</p>
          </div>
        </section>

        <section className={styles.studioSection} id="studio" aria-labelledby="studio-title">
          <div className={styles.sectionHeader}>
            <div><p className={styles.eyebrow}>One workspace, four parts</p><h2 id="studio-title">The image workflow,<br />kept together.</h2></div>
            <p>Start with a prompt. Watch the real queue. Find the result when you need it again.</p>
          </div>
          <div className={styles.workflowGrid}>
            <article className={styles.workflowCard}>
              <span className={styles.cardIndex}>01 / CREATE</span>
              <span className={styles.cardIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2v5m0 10v5M2 12h5m10 0h5M4.93 4.93l3.54 3.54m7.06 7.06 3.54 3.54m0-14.14-3.54 3.54m-7.06 7.06-3.54 3.54" /><circle cx="12" cy="12" r="3" /></svg></span>
              <h3>Make the image</h3><p>Describe the result, set size and quality, then send a render into Nova's queue.</p>
              <span className={styles.cardFoot}>PROMPT · SETTINGS · RENDER</span>
            </article>
            <article className={styles.workflowCard}>
              <span className={styles.cardIndex}>02 / CHAT</span>
              <span className={styles.cardIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-5l-4 3v-3H7a3 3 0 0 1-3-3z" /><path d="M9 10h6M9 13h4" /></svg></span>
              <h3>Think it through</h3><p>Chat in text mode, then choose Image when you want to turn an idea into a render.</p>
              <span className={styles.cardFoot}>TEXT FIRST · IMAGE BY CHOICE</span>
            </article>
            <article className={styles.workflowCard}>
              <span className={styles.cardIndex}>03 / QUEUE</span>
              <span className={styles.cardIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h10M4 18h7" /><circle cx="18" cy="16" r="3" /><path d="m20 18 2 2" /></svg></span>
              <h3>Know what is happening</h3><p>See actual queued, rendering, completed, failed, and interrupted request states.</p>
              <span className={styles.cardFoot}>DURABLE REQUEST HISTORY</span>
            </article>
            <article className={styles.workflowCard}>
              <span className={styles.cardIndex}>04 / LIBRARY</span>
              <span className={styles.cardIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4h13v16H7zM4 7v14h13M10 9h7M10 12h7M10 15h5" /></svg></span>
              <h3>Keep and find it</h3><p>Search, favorite, inspect, save, or reuse settings from images in your library.</p>
              <span className={styles.cardFoot}>LOCAL LIBRARY · SEARCH · REUSE</span>
            </article>
          </div>
        </section>

        <NovaReleasePanel />

        <section className={styles.notesSection} aria-labelledby="notes-title">
          <div><p className={styles.eyebrow}>The operating notes</p><h2 id="notes-title">Your studio stays yours.</h2></div>
          <div className={styles.notesList}>
            <article><span className={styles.noteNumber}>A</span><div><h3>Saved on this Mac</h3><p>Drafts, saved prompts, queue history, and generated images live in Nova's local workspace. Organization-managed installs may also sync to a private archive.</p></div></article>
            <article><span className={styles.noteNumber}>B</span><div><h3>Use supported providers</h3><p>Nova uses the credentials and model access available to your account. It reports provider errors directly and does not substitute sample art.</p></div></article>
            <article><span className={styles.noteNumber}>C</span><div><h3>Install the release for your Mac</h3><p>NOVA is signed, notarized, and stapled for Apple Silicon and Intel. Open the matching DMG, drag Nova to Applications, then launch normally. In 2.0.1 and later, choose Nova → Check for Updates… or enable automatic checks in the Nova menu. Updates wait for active requests and unsaved edits. If you have 2.0.0, install the current release once to enable native updates.</p></div></article>
          </div>
        </section>

        <footer className={styles.pageFooter}>
          <div><span className={styles.footerMark}>N<span>✦</span></span><span><strong>NOVA STUDIO</strong><small>AN IMAGE WORKSPACE FOR macOS</small></span></div>
          <p>Build the artifact. Release it. See what survives.</p>
          <a href={sourceUrl} target="_blank" rel="noreferrer">OPEN RELEASES <span aria-hidden="true">↗</span></a>
        </footer>
      </main>
    </div>
  );
}
