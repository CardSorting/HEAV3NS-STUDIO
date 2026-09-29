'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { sound } from '../../core/audio';

const EVOLUTION_STAGES = [
  { step: '01', verb: 'ACCESSED', desc: 'Remote query into an oracle database.' },
  { step: '02', verb: 'TALKED TO', desc: 'Conversational chat interfaces and synthetic dialogue.' },
  { step: '03', verb: 'DELEGATED TO', desc: 'Handing off sub-tasks and routine pipelines.' },
  { step: '04', verb: 'COULD ACT', desc: 'Agents invoking tools and manipulating environments.' },
  { step: '05', verb: 'INHABITS', desc: 'Humans and machines coexisting inside the creative world.', active: true },
];

export function ManifestoChapter02ACI() {
  const [copied, setCopied] = React.useState(false);

  const copyFormula = () => {
    sound.playClick(1350, 0.03);
    navigator.clipboard.writeText('HUMAN × MACHINE × WORLD = AUGMENTED CREATIVE INTELLIGENCE');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="chapter-02-aci" className="manifesto-section manifesto-section--aci">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 02">
            OPERATING THESIS // AUGMENTED CREATIVE INTELLIGENCE
          </MachineLabel>
          <span className="section-number">02</span>
        </div>

        <h2 className="manifesto-heading">
          THE FRONTIER<br />
          <em className="text-acid">MOVED.</em>
        </h2>

        {/* Evolution Cascade */}
        <div className="evolution-cascade">
          {EVOLUTION_STAGES.map((stg) => (
            <div
              key={stg.step}
              className={`cascade-item ${stg.active ? 'cascade-item--highlight' : ''}`}
            >
              <span className="cascade-step">{stg.step}</span>
              <strong className="cascade-verb">{stg.verb}</strong>
              <p className="cascade-desc">{stg.desc}</p>
            </div>
          ))}
        </div>

        {/* The Stranger Shift */}
        <div className="manifesto-prose-block">
          <p className="prose-lead">
            The generative age asks more of us than an ability to request an answer. It asks us to direct a body of work: give it purpose, establish context, delegate tasks, test what returns, and decide what deserves to exist.
          </p>

          {/* Negative vs Positive Formulation */}
          <div className="formula-comparison">
            <div className="formula-bad">
              <span className="formula-label">OBSOLETE CONVENTIONAL MODEL:</span>
              <code>HUMAN → PROMPT → MACHINE → OUTPUT</code>
            </div>

            <div
              className="formula-good"
              onClick={copyFormula}
              title="Click to copy formula"
              role="button"
              tabIndex={0}
            >
              <span className="formula-label">THE HEAV3NS COUPLED FORMULA:</span>
              <code>HUMAN × MACHINE × WORLD</code>
              <small className="formula-copy-hint">{copied ? '✓ COPIED' : 'CLICK TO COPY'}</small>
            </div>
          </div>

          <div className="manifesto-principles-list">
            <div className="principle-item">
              <Sigil tone="acid" variant="complex" />
              <span>SYSTEMS THAT REMEMBER THE WORLD.</span>
            </div>
            <div className="principle-item">
              <Sigil tone="pink" variant="small" />
              <span>HUMANS THAT RESHAPE IT.</span>
            </div>
            <div className="principle-item">
              <Sigil tone="cyan" variant="default" />
              <span>INTELLIGENCES THAT ENTER IT.</span>
            </div>
            <div className="principle-item">
              <Sigil tone="white" variant="small" />
              <span>ARTIFACTS THAT LEAVE IT.</span>
            </div>
            <div className="principle-item">
              <Sigil tone="acid" variant="default" />
              <span>IDEAS THAT MUTATE.</span>
            </div>
          </div>

          <div className="manifesto-doctrine-prose">
            <h3>DELEGATION IS AN ACT OF AUTHORSHIP.</h3>
            <p>Name an outcome. Give a person or an agent the context, tools, and authority to pursue it. Establish what success means. Review the result. Own the consequences. Then let the enlarged capability change the scale of what you attempt.</p>
            <p>ACI is our working thesis for that coupled capacity: human judgment, agent execution, shared context, and a world that answers back. Its value is demonstrated in what the participants become able to do together.</p>
          </div>
          <p className="prose-climax">
            Capability that emerges between participants rather than belonging entirely to any one of
            them.
          </p>
        </div>

        {/* ACI Proclamation Banner */}
        <div className="aci-proclamation-card">
          <span className="aci-prefix">WE CALL THIS:</span>
          <h3 className="aci-title">AUGMENTED CREATIVE INTELLIGENCE.</h3>
          <code className="aci-tag">ACI // HEAV3NS OPERATING THESIS</code>
        </div>

        {/* Embedded ACI Symbiosis Architecture Diagram */}
        <div className="manifesto-schematic-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/aci_symbiosis_diagram.svg"
            alt="Augmented Creative Intelligence Symbiosis Architecture Diagram"
            className="manifesto-schematic-img"
          />
          <div className="manifesto-schematic-tag">
            <span>COGNITIVE CIRCUIT SCHEMATIC // REV 2026</span>
            <code>THE COUPLED UNIT: HUMAN SOVEREIGNTY × MACHINE TENSOR × PHYSICAL WORLD</code>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="ACI-RESEARCH-PROGRAM" classification="EMERGENT PARADIGM" variant="barcode" />
          <span className="section-seal">[THE FRONTIER IS COUPLED]</span>
        </div>
      </div>
    </section>
  );
}
