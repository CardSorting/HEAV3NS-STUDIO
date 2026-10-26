'use client';

/**
 * [LAYER: UI] Stakeholder, Investor & GP Covenant: Economic Independence, Curatorial Sovereignty & Capital Model.
 */

import React from 'react';
import Link from 'next/link';
import { sound } from '../../core/audio';

export function AboutStakeholderDoctrine() {
  return (
    <section id="stakeholder-covenant" className="bts-section" aria-labelledby="covenant-title">
      <div className="bts-section__header">
        <div className="bts-section__eyebrow">
          <span>INVESTOR & GP ALIGNMENT // SECTION 04</span>
          <span className="bts-btn-dot" />
          <span>GOVERNANCE & CAPITAL MODEL</span>
        </div>

        <h2 id="covenant-title" className="bts-section__title">
          THE STAKEHOLDER & INVESTOR COVENANT
        </h2>

        <p className="bts-section__desc">
          HEAV3NS refuses the false dichotomy between pure starvation art and predatory venture
          extraction. We operate under explicit governing covenants ratified in institutional
          doctrine.
        </p>
      </div>

      <div className="bts-covenant-grid">
        {/* Covenant 1 */}
        <article className="bts-covenant-card bts-covenant-card--highlight">
          <span className="bts-covenant-card__tag">DOCTRINE // ARTICLE VII</span>
          <h3 className="bts-covenant-card__title">CURATORIAL INDEPENDENCE & SPONSOR INTEGRITY</h3>

          <div className="bts-covenant-card__axiom">
            &ldquo;Financial support does not confer curatorial authority.&rdquo;
          </div>

          <p className="bts-covenant-card__body">
            Sponsors, patrons, and commercial partners respect the institution&apos;s artistic
            independence. HEAV3NS provides transparent contractual fulfillment and commercial
            benefit without allowing financial leverage to dictate artistic selection, ideological
            posture, or creative integrity.
          </p>

          <div className="bts-covenant-card__legal">
            Ratified in HEAV3NS Participant Charter · Article VII (Sponsors & Commercial Partners)
          </div>
        </article>

        {/* Covenant 2 */}
        <article className="bts-covenant-card">
          <span className="bts-covenant-card__tag">DOCTRINE // AMENDMENT II</span>
          <h3 className="bts-covenant-card__title">ECONOMIC INDEPENDENCE & CAPITAL SOVEREIGNTY</h3>

          <div className="bts-covenant-card__axiom">
            &ldquo;The institution shall not confuse economic survival with artistic surrender.&rdquo;
          </div>

          <p className="bts-covenant-card__body">
            HEAV3NS is sustained through diverse earned cultural revenue: proprietary physical goods
            (Hard Tech Trading Cards), enterprise software spinoffs (GALX), sovereign developer
            tools (HEAV3NS-CODE), and long-horizon institutional patrons. An artist or contributor
            may earn a living elsewhere without transferring authority over the institution.
          </p>

          <div className="bts-covenant-card__legal">
            Ratified in Amendment II · Article V (Economic Independence) · October 9, 2026
          </div>
        </article>

        {/* Covenant 3 */}
        <article className="bts-covenant-card">
          <span className="bts-covenant-card__tag">STRATEGY // SELECTIVE COMMERCIALIZATION</span>
          <h3 className="bts-covenant-card__title">DISTINCT ECONOMIC VEHICLES (NO VENTURE TRAPS)</h3>

          <div className="bts-covenant-card__axiom">
            &ldquo;Installs, propagation, and revenue are distinct measurements.&rdquo;
          </div>

          <p className="bts-covenant-card__body">
            Not every experimental artifact is forced into a software subscription or paid conversion
            funnel. High-utility commercial systems (e.g., GALX) spin out into independent corporate
            expressions with dedicated balance sheets, leaving the experimental media lab core
            unpolluted by short-term quarterly metric theater.
          </p>

          <div className="bts-covenant-card__legal">
            Product & Brand Reference · PRODUCT.md & BRAND.md Guidelines
          </div>
        </article>

        {/* Covenant 4 */}
        <article className="bts-covenant-card bts-covenant-card--highlight">
          <span className="bts-covenant-card__tag">DOCTRINE // AMENDMENT I</span>
          <h3 className="bts-covenant-card__title">THE COMMONS AS STRATEGIC GRAVITY</h3>

          <div className="bts-covenant-card__axiom">
            &ldquo;If another practitioner surpasses our implementation, the commons advances.&rdquo;
          </div>

          <p className="bts-covenant-card__body">
            Open-source infrastructure is not a marketing hook—it is a mechanism for distributing
            computational agency beyond centralized monopolies. By open-sourcing our core compilers
            and agent machinery, we create planetary cultural gravity that cannot be extinguished by
            any single vendor or model laboratory.
          </p>

          <div className="bts-covenant-card__legal">
            Ratified in Amendment I · Article II (The Right to Surpass) & Article I (The Commons)
          </div>
        </article>
      </div>

      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <Link
          href="/governance"
          className="bts-cta-btn bts-cta-btn--primary"
          onClick={() => sound.playClick(1100, 0.02)}
          title="Executive Commission 001: Foundational Governance Model"
        >
          FOUNDATIONAL GOVERNANCE (COMMISSION 001) →
        </Link>
        <Link
          href="/charter"
          className="bts-cta-btn bts-cta-btn--secondary"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          VIEW FULL PARTICIPANT CHARTER →
        </Link>
        <Link
          href="/amendments"
          className="bts-cta-btn bts-cta-btn--secondary"
          onClick={() => sound.playClick(1050, 0.02)}
        >
          INSPECT AMENDMENTS I–III →
        </Link>
        <Link
          href="/partnerships"
          className="bts-cta-btn bts-cta-btn--secondary"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          PARTNERSHIP POLICIES →
        </Link>
      </div>
    </section>
  );
}
