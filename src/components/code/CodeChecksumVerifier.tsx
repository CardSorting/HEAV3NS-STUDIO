'use client';

import { useState, useRef } from 'react';
import { useLatestRelease } from './useLatestRelease';

interface CodeChecksumVerifierProps {
  expectedChecksum?: string;
  expectedZipChecksum?: string;
}

export function CodeChecksumVerifier({
  expectedChecksum,
  expectedZipChecksum,
}: CodeChecksumVerifierProps) {
  const release = useLatestRelease();
  const targetDmgChecksum = expectedChecksum || release.dmg.sha256;
  const targetZipChecksum = expectedZipChecksum || release.zip.sha256;

  const [manualInput, setManualInput] = useState('');
  const [computing, setComputing] = useState(false);
  const [computedHash, setComputedHash] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const calculateFileHash = async (file: File) => {
    try {
      setComputing(true);
      setFileName(file.name);
      setComputedHash(null);

      const arrayBuffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');

      setComputedHash(hashHex);
    } catch (err) {
      console.error('Error hashing file:', err);
    } finally {
      setComputing(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      calculateFileHash(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      calculateFileHash(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  // Check manual input comparison
  const trimmedInput = manualInput.trim().toLowerCase();
  const isZip = fileName ? fileName.endsWith('.zip') : false;
  const activeExpected = isZip ? targetZipChecksum : targetDmgChecksum;
  const manualMatches = trimmedInput
    ? trimmedInput === targetDmgChecksum.toLowerCase() || trimmedInput === targetZipChecksum.toLowerCase()
    : null;
  const fileMatches = computedHash
    ? computedHash.toLowerCase() === activeExpected.toLowerCase() ||
      computedHash.toLowerCase() === targetDmgChecksum.toLowerCase() ||
      computedHash.toLowerCase() === targetZipChecksum.toLowerCase()
    : null;

  return (
    <div className="checksum-verifier">
      {/* Interactive Drag & Drop Area */}
      <div
        className={`checksum-dropzone ${isDragOver ? 'is-dragover' : ''} ${computing ? 'is-computing' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            fileInputRef.current?.click();
          }
        }}
        aria-label="Drag and drop downloaded DMG to verify checksum in browser"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".dmg,.zip,.tar.gz"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <div className="checksum-dropzone__icon">
          {computing ? '⏳' : fileMatches === true ? '✅' : fileMatches === false ? '❌' : '🔍'}
        </div>

        <div className="checksum-dropzone__text">
          {computing ? (
            <div>
              <strong>Computing SHA-256 Digest in Browser...</strong>
              <div className="checksum-dropzone__sub">Using hardware-accelerated WebCrypto API</div>
            </div>
          ) : fileName ? (
            <div>
              <strong>{fileName}</strong>
              <div className="checksum-dropzone__sub">
                {fileMatches === true ? (
                  <span className="text-acid">✓ Cryptographic match confirmed! Safe to launch.</span>
                ) : fileMatches === false ? (
                  <span style={{ color: 'var(--red, #ff4d4d)' }}>✖ Checksum mismatch! Verify file source.</span>
                ) : (
                  'Click to re-verify or drop another file'
                )}
              </div>
            </div>
          ) : (
            <div>
              <strong>Drop your downloaded .dmg here to verify instantly</strong>
              <div className="checksum-dropzone__sub">or click to browse • 100% local, zero file upload</div>
            </div>
          )}
        </div>
      </div>

      {computedHash && (
        <div className="checksum-result-badge">
          <div className="checksum-result-header">
            <span>Computed Hash ({fileName}):</span>
            <span className={`checksum-status-pill ${fileMatches ? 'is-valid' : 'is-invalid'}`}>
              {fileMatches ? '✓ 100% MATCH' : '✖ MISMATCH'}
            </span>
          </div>
          <code className="checksum-hash-code">{computedHash}</code>
        </div>
      )}

      {/* Manual Checksum Paste Verifier */}
      <div className="checksum-manual-section">
        <label htmlFor="manual-hash-input" className="checksum-manual-label">
          Or paste output from <code>shasum -a 256 ~/Downloads/...</code>:
        </label>
        <div className="checksum-input-wrap">
          <input
            id="manual-hash-input"
            type="text"
            className="checksum-input"
            placeholder="Paste 64-character SHA-256 hex string here..."
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
          />
          {trimmedInput && (
            <span className={`checksum-match-pill ${manualMatches ? 'is-match' : 'is-mismatch'}`}>
              {manualMatches ? '✓ MATCH' : '✖ MISMATCH'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
