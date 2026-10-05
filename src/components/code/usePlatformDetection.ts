'use client';

import { useState, useEffect } from 'react';

export interface PlatformInfo {
  isMac: boolean;
  isAppleSilicon: boolean;
  platformId: 'mac-arm64' | 'mac-x64' | 'linux' | 'windows' | 'other';
  platformLabel: string;
  architectureTag: string;
  primaryButtonLabel: string;
  primaryButtonSubtext: string;
}

const DEFAULT_PLATFORM: PlatformInfo = {
  isMac: true,
  isAppleSilicon: true,
  platformId: 'mac-arm64',
  platformLabel: 'Apple Silicon (M1–M4)',
  architectureTag: 'ARM64',
  primaryButtonLabel: 'DOWNLOAD',
  primaryButtonSubtext: '.DMG (APPLE SILICON)',
};

export function usePlatformDetection(): PlatformInfo {
  const [platformInfo, setPlatformInfo] = useState<PlatformInfo>(DEFAULT_PLATFORM);

  useEffect(() => {
    try {
      const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
      const platform = typeof navigator !== 'undefined' ? (navigator.platform || '') : '';
      const isMac = /Macintosh|Mac OS X|MacIntel|MacPPC/i.test(ua) || /Mac/i.test(platform);
      const isWindows = /Win/i.test(platform) || /Windows/i.test(ua);
      const isLinux = /Linux/i.test(platform) || /Linux/i.test(ua);

      // WebGL renderer detection for Apple Silicon vs Intel
      let isAppleSilicon = isMac;
      if (isMac) {
        try {
          const canvas = document.createElement('canvas');
          const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
          if (gl) {
            const debugInfo = (gl as WebGLRenderingContext).getExtension('WEBGL_debug_renderer_info');
            if (debugInfo) {
              const renderer = (gl as WebGLRenderingContext).getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || '';
              if (/Apple/i.test(renderer) && !/Intel/i.test(renderer)) {
                isAppleSilicon = true;
              } else if (/Intel/i.test(renderer)) {
                isAppleSilicon = false;
              }
            }
          }
        } catch {
          // Fallback to true since modern macOS developer base is overwhelmingly Apple Silicon
          isAppleSilicon = true;
        }
      }

      if (isMac && isAppleSilicon) {
        setPlatformInfo({
          isMac: true,
          isAppleSilicon: true,
          platformId: 'mac-arm64',
          platformLabel: 'macOS Apple Silicon (M1–M4)',
          architectureTag: 'ARM64',
          primaryButtonLabel: 'DOWNLOAD .DMG',
          primaryButtonSubtext: 'APPLE SILICON (M1–M4)',
        });
      } else if (isMac && !isAppleSilicon) {
        setPlatformInfo({
          isMac: true,
          isAppleSilicon: false,
          platformId: 'mac-x64',
          platformLabel: 'macOS Intel (x86_64)',
          architectureTag: 'x86_64',
          primaryButtonLabel: 'DOWNLOAD .DMG',
          primaryButtonSubtext: 'INTEL / ROSETTA 2',
        });
      } else if (isWindows) {
        setPlatformInfo({
          isMac: false,
          isAppleSilicon: false,
          platformId: 'windows',
          platformLabel: 'Windows (macOS Native App)',
          architectureTag: 'macOS Only',
          primaryButtonLabel: 'DOWNLOAD .DMG',
          primaryButtonSubtext: 'REQUIRES MACOS 14+',
        });
      } else if (isLinux) {
        setPlatformInfo({
          isMac: false,
          isAppleSilicon: false,
          platformId: 'linux',
          platformLabel: 'Linux (macOS Native App)',
          architectureTag: 'macOS Only',
          primaryButtonLabel: 'DOWNLOAD .DMG',
          primaryButtonSubtext: 'REQUIRES MACOS 14+',
        });
      } else {
        setPlatformInfo(DEFAULT_PLATFORM);
      }
    } catch {
      setPlatformInfo(DEFAULT_PLATFORM);
    }
  }, []);

  return platformInfo;
}
