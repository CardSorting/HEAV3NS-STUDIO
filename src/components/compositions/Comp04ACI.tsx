'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { Sigil } from '../primitives/Sigil';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

export function Comp04ACI() {
  const [couplingFactor, setCouplingFactor] = useState(88); // percentage
  const [selectedNode, setSelectedNode] = useState<'HUMAN' | 'MACHINE' | 'COUPLED'>('COUPLED');

  const handleNodeClick = (node: 'HUMAN' | 'MACHINE' | 'COUPLED') => {
    sound.playClick(node === 'HUMAN' ? 1100 : node === 'MACHINE' ? 700 : 1400, 0.03);
    setSelectedNode(node);
  };

  const handleCouplingChange = (delta: number) => {
    const next = Math.max(10, Math.min(100, couplingFactor + delta));
    sound.playChirp(400 + next * 8, 0.04);
    setCouplingFactor(next);
  };

  return (
    <section id="aci" className="scene scene--aci">
      {/* Editorial Header */}
      <div className="aci__header">
        <MachineLabel accent dot prefix="04/10">
          ACI // COUPLED INTELLIGENCE
        </MachineLabel>
        <h2 className="aci__title">
          AUGMENTED<br />
          <em className="text-acid">CREATIVE</em><br />
          INTELLIGENCE
        </h2>
        <div className="aci__axioms">
          <p className="axiom-lead">
            THE UNIT IS NOT THE AGENT.<br />
            <strong>THE UNIT IS WHAT YOU CAN BECOME TOGETHER.</strong>
          </p>
          <span className="axiom-note">
            NOT SURRENDER. NOT REPLACEMENT. A BIPOLAR RESONANCE CIRCUIT OF HUMAN INTENT AND
            MACHINE EXECUTABILITY.
          </span>
        </div>
      </div>

      {/* Orbital Coupled System Diagram */}
      <div className="aci__orbital-stage">
        {/* Orbital concentric rings */}
        <div className="orbital-ring ring--outer" />
        <div className="orbital-ring ring--mid" />
        <div className="orbital-ring ring--inner" />

        {/* Dynamic connecting vector line */}
        <svg className="orbital-vector-svg" viewBox="0 0 500 500" aria-hidden="true">
          <line
            x1="120"
            y1="250"
            x2="380"
            y2="250"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="orbital-vector-line"
          />
          <circle cx="250" cy="250" r={couplingFactor * 0.8} className="orbital-energy-envelope" />
        </svg>

        {/* Node 1: Human Intention */}
        <button
          className={`orbital-node node--human ${selectedNode === 'HUMAN' ? 'node--selected' : ''}`}
          onClick={() => handleNodeClick('HUMAN')}
          aria-label="Human Intention Pole"
        >
          <div className="node-avatar">
            <span className="human-icon">👁</span>
          </div>
          <div className="node-meta">
            <span className="node-type">POLE 01</span>
            <strong>HUMAN INTENTION</strong>
            <small>TASTE • JUDGMENT • DIRECTION</small>
          </div>
        </button>

        {/* Center Synthesis Node: Coupled ACI */}
        <button
          className={`orbital-node node--synthesis ${selectedNode === 'COUPLED' ? 'node--selected' : ''}`}
          onClick={() => handleNodeClick('COUPLED')}
          aria-label="Coupled Resonance Core"
        >
          <Sigil tone="acid" variant="complex" rotate />
          <div className="synthesis-badge">
            <span className="synthesis-name">ACI CORE</span>
            <span className="synthesis-ratio">{couplingFactor}% COUPLED</span>
          </div>
        </button>

        {/* Node 2: Machine Capability */}
        <button
          className={`orbital-node node--machine ${selectedNode === 'MACHINE' ? 'node--selected' : ''}`}
          onClick={() => handleNodeClick('MACHINE')}
          aria-label="Machine Capability Pole"
        >
          <div className="node-avatar">
            <span className="machine-icon">⚙</span>
          </div>
          <div className="node-meta">
            <span className="node-type">POLE 02</span>
            <strong>MACHINE CAPABILITY</strong>
            <small>VELOCITY • RECURSION • REACH</small>
          </div>
        </button>

        {/* Interactive Coupling Tuner */}
        <div className="aci__coupling-tuner">
          <span className="tuner-title">SYNAPTIC TENSION</span>
          <div className="tuner-buttons">
            <button onClick={() => handleCouplingChange(-10)} aria-label="Decrease coupling">
              [-] LOOSEN
            </button>
            <div className="tuner-bar-track">
              <div className="tuner-bar-fill" style={{ width: `${couplingFactor}%` }} />
            </div>
            <button onClick={() => handleCouplingChange(10)} aria-label="Increase coupling">
              [+] TIGHTEN
            </button>
          </div>
        </div>
      </div>

      {/* Forensic Footnote */}
      <div className="aci__footer">
        <ArchivalBadge serial="SPEC-ACI-2026" classification="BIPOLAR CIRCUIT" variant="target" />
        <span className="aci__status-text">
          CURRENT STATE: {selectedNode === 'COUPLED' ? 'SYMBIOTIC EQUILIBRIUM' : `${selectedNode} ISOLATION TELEMETRY`}
        </span>
      </div>
    </section>
  );
}
