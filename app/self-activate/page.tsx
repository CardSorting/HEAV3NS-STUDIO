import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import './motion.css';
import { ActivationJourney } from '../../src/components/self-activation/ActivationJourney';
import { ActivationNote } from '../../src/components/self-activation/ActivationNote';

export const metadata: Metadata = {
  title: 'Self-Activation — HEAV3NS Experimental Media Lab',
  description:
    'A pact beneath the same sky. Make something real, find your people, and carry the work forward.',
  openGraph: {
    title: 'Self-Activation — HEAV3NS Experimental Media Lab',
    description:
      'A pact beneath the same sky. Make something real, find your people, and carry the work forward.',
  },
  twitter: {
    card: 'summary',
    title: 'Self-Activation — HEAV3NS Experimental Media Lab',
    description:
      'A pact beneath the same sky. Make something real, find your people, and carry the work forward.',
  },
};

export default function SelfActivationPage() {
  return (
    <main className="heav3ns-experience self-activation-page">
      <a className="skip-link" href="#activation-practice">Skip to the field guide</a>

      <header className="masthead" role="banner">
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="HEAV3NS Experimental Media Lab home">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">SELF-ACTIVATION</span>
        </div>

        <div className="masthead__status">
          <span className="status-dot" />
          <span className="status-label">MEMBERS // FOLLOWERS // MAKERS</span>
        </div>

        <nav className="masthead__actions" aria-label="HEAV3NS">
          <Link
            href="/majo"
            className="masthead__nav-link masthead__nav-link--accent"
            title="MAJO v2.0 Community Activationist & Synthetic Resident"
          >
            ✦ MAJO AI
          </Link>
          <Link href="/manifesto" className="masthead__nav-link">MANIFESTO</Link>
          <Link href="/about" className="masthead__nav-link">ABOUT</Link>
          <Link href="/" className="masthead__nav-link">THE WORLD →</Link>
        </nav>
      </header>

      <ActivationJourney />

      <section id="activation-start" tabIndex={-1} className="activation-hero" aria-labelledby="activation-title">
        <div className="activation-hero__copy">
          <h1 id="activation-title">
            <span>THE SKY</span>
            <span>IS NOT</span>
            <span>THE LIMIT.</span>
          </h1>
          <p className="activation-hero__command">
            It is what we have in common.<br />
            A thousand possible worlds.<br />
            <strong>Help bring one into being.</strong>
          </p>
          <p className="activation-hero__context">
            HEAV3NS is an experimental media lab. This is an invitation to its movement: make something real, gather your people, and send the work beyond yourself.
          </p>
          <a className="activation-hero__link" href="#activation-practice">
            ENTER THE PACT <span aria-hidden="true">↓</span>
          </a>
        </div>

        <figure className="activation-hero__artifact">
          <div className="activation-hero__image-wrap">
            <Image
              src="/images/cinematics/intro.jpg"
              alt="A dark celestial body surrounded by a luminous orbital ring, from GALX EMERGES."
              fill
              priority
              sizes="(max-width: 760px) 88vw, 42vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
          <figcaption>
            <span>GALX EMERGES</span>
            <Link href="/cinematics/watch/intro">WATCH THE FIRST SIGNAL →</Link>
          </figcaption>
        </figure>
      </section>

      <section className="activation-practice" id="activation-practice" tabIndex={-1} aria-labelledby="practice-title">
        <div className="activation-practice__heading">
          <h2 id="practice-title">A pact beneath the same sky.</h2>
          <p>Three commitments. Made freely. Made real through what you do next.</p>
        </div>

        <ol className="activation-pact">
          <li><span aria-hidden="true">I</span><div><h3>Give the unseen a form.</h3><p>Make the thing you keep imagining. A sketch, a tool, a question, a gathering. Let a first imperfect artifact cross from possibility into the world.</p><strong>Make one small thing real.</strong></div></li>
          <li><span aria-hidden="true">II</span><div><h3>Find another light.</h3><p>Invite someone into the work. Exchange questions. Meet. Build the support you need together. No one has to carry a whole world alone.</p><strong>Bring one person into the making.</strong></div></li>
          <li><span aria-hidden="true">III</span><div><h3>Carry the signal onward.</h3><p>Release what you learn. Let another person use it, challenge it, or take it somewhere you could not. An encounter is where the next world begins.</p><strong>Share the artifact and what it taught you.</strong></div></li>
        </ol>
      </section>

      <section id="activation-community" tabIndex={-1} className="activation-community" aria-labelledby="community-title">
        <div className="activation-community__invitation">
          <h2 id="community-title">A constellation needs more than one light.</h2>
          <p>For the makers, the question-askers, the people who bring people together. If you want to build, study, or carry something forward, there is a next move you can make here.</p>
          <a className="activation-hero__link" href="#activation-note">WRITE YOUR VOW <span aria-hidden="true">↓</span></a>
        </div>
        <div className="activation-evidence">
          <p>Meet the work. Choose what you want to carry.</p>
          <Link href="/cinematics/watch/intro"><span className="activation-evidence__image"><Image src="/images/cinematics/intro.jpg" alt="" fill sizes="120px" /></span><span><strong>Enter the world</strong><span>Watch GALX EMERGES</span></span><span aria-hidden="true">↗</span></Link>
          <Link href="/about"><span className="activation-evidence__image"><Image src="/images/heav3ns_object_physical.jpg" alt="" fill sizes="120px" /></span><span><strong>Meet the lab</strong><span>Software, systems, media, physical artifacts</span></span><span aria-hidden="true">↗</span></Link>
          <Link href="/manifesto"><span className="activation-evidence__mandate" aria-hidden="true">H3</span><span><strong>Read the mandate</strong><span>The ideas behind the work</span></span><span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <ActivationNote />

      <section className="activation-close" aria-labelledby="activation-close-title">
        <h2 id="activation-close-title">BILLIONS. MUST. COMPUTE.</h2>
        <p>WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.</p>
        <div className="activation-close__links">
          <Link href="/">ENCOUNTER THE ARTIFACTS →</Link>
          <Link href="/manifesto">READ THE MANDATE →</Link>
        </div>
      </section>
    </main>
  );
}
