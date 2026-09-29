'use client';

import { useState } from 'react';

export function ActivationNote() {
  const [calling, setCalling] = useState('Make');
  const [move, setMove] = useState('');
  const [person, setPerson] = useState('');
  const [status, setStatus] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyCount, setCopyCount] = useState(0);

  const note = [
    'HEAV3NS // A PACT BENEATH THE SAME SKY',
    `MY CALLING: ${calling.toUpperCase()}`, 
    `I WILL MAKE OR BEGIN: ${move.trim() || '____________________'}`,
    `I WILL INVITE: ${person.trim() || '____________________'}`,
    'I WILL MAKE, GATHER, AND CARRY THE WORK FORWARD.',
    'Come make a first version with me. Bring a question or a rough idea.',
    'WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.',
  ].join('\n');

  const copyNote = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(note);
      setCopied(true);
      setCopyCount(count => count + 1);
      setStatus('Pact copied. Send it to your person and choose a time to begin.');
    } catch {
      setCopied(false);
      setStatus('Copy is unavailable here. Select the note above and copy it.');
    }
  };

  return (
    <section id="activation-note" tabIndex={-1} className="activation-note" aria-labelledby="activation-note-title">
      <div className="activation-note__intro">
        <h2 id="activation-note-title">Give your vow a first act.</h2>
        <p>Choose a way in. Name one act. Invite one person. The pact begins with something you can do.</p>
      </div>

      <div className="activation-note__form">
        <fieldset className="activation-callings"><legend>How will you begin?</legend>
          {['Make', 'Gather', 'Carry'].map(option => <label key={option}><input type="radio" name="calling" value={option} checked={calling === option} onChange={() => { setCalling(option); setCopied(false); setStatus(''); }} /><span><strong>{option}</strong><span>{option === 'Make' ? 'Build an artifact' : option === 'Gather' ? 'Bring people together' : 'Share what matters'}</span></span></label>)}
        </fieldset>
        <label htmlFor="activation-move">What will your first act be?</label>
        <input
          id="activation-move"
          value={move}
          onChange={(event) => { setMove(event.target.value); setCopied(false); setStatus(''); }}
          placeholder="A first version, a meeting, a question…"
        />

        <label htmlFor="activation-person">Who will you invite?</label>
        <input
          id="activation-person"
          value={person}
          onChange={(event) => { setPerson(event.target.value); setCopied(false); setStatus(''); }}
          placeholder="A collaborator, a friend, or someone to find"
        />

        <label htmlFor="activation-note-preview">Your pact & invitation</label>
        <textarea id="activation-note-preview" value={note} readOnly rows={8} />

        <p className="activation-note__privacy">This is a personal commitment, not a membership registration. Nothing is sent or saved. Copy it, share it, and begin.</p>
        <div className="activation-note__actions">
          <button type="button" onClick={copyNote} data-copied={copied}>
            {copied ? 'COPIED' : 'COPY MY PACT'} <span aria-hidden="true">{copied ? '✓' : '↗'}</span>
          </button>
          <span role="status" aria-live="polite"><span key={copyCount} className={copied ? 'activation-note__confirmation' : undefined}>{status}</span></span>
        </div>
      </div>
    </section>
  );
}
