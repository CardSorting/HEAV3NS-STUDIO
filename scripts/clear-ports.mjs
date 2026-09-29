#!/usr/bin/env node

/**
 * [LAYER: INFRA / TOOLING]
 * Safe Port Clearing Utility for HEAV3NS & Web Development.
 *
 * Explicitly terminates orphan Node/Next.js dev processes holding web ports,
 * while STRICTLY PROTECTING and NEVER TOUCHING Docker Desktop or container daemons.
 */

import { execSync } from 'node:child_process';
import process from 'node:process';

// Signatures of processes that MUST NEVER be killed
const DOCKER_PROTECTED_SIGNATURES = [
  'docker',
  'com.docker',
  'docker-proxy',
  'dockerd',
  'containerd',
  'vpnkit',
  'virtualization',
  'qemu',
  'moby',
  'colima',
  'podman',
];

// Signatures of web dev processes that ARE safe to clear
const WEB_DEV_SIGNATURES = [
  'node',
  'next',
  'next-server',
  'next-dev',
  'npm',
  'npx',
  'pnpm',
  'yarn',
  'bun',
  'tsx',
  'ts-node',
  'vite',
  'webpack',
];

function getCliPorts() {
  const args = process.argv.slice(2).filter((a) => !a.startsWith('-'));
  if (process.argv.includes('--all')) {
    return [3000, 3001, 3002];
  }
  if (args.length > 0) {
    return args.map((p) => parseInt(p, 10)).filter((p) => !isNaN(p) && p > 0);
  }
  // Default to Next.js default port
  return [3000];
}

function getProcessInfo(pid) {
  try {
    const raw = execSync(`ps -p ${pid} -o pid=,ppid=,user=,comm=,args=`, {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim();

    if (!raw) return null;

    const parts = raw.split(/\s+/);
    const p = parseInt(parts[0], 10);
    const ppid = parseInt(parts[1], 10);
    const user = parts[2];
    const comm = parts[3];
    const args = parts.slice(4).join(' ');

    return { pid: p, ppid, user, comm, args };
  } catch {
    return null;
  }
}

function getListenersForPort(port) {
  try {
    const raw = execSync(`lsof -nP -iTCP:${port} -sTCP:LISTEN -F pcfn`, {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'ignore'],
    }).trim();

    if (!raw) return [];

    const lines = raw.split('\n');
    const pids = [];

    for (const line of lines) {
      if (line.startsWith('p')) {
        const pid = parseInt(line.substring(1), 10);
        if (!isNaN(pid) && !pids.includes(pid)) {
          pids.push(pid);
        }
      }
    }

    return pids;
  } catch {
    return [];
  }
}

function isDockerProcess(info) {
  if (!info) return false;
  const targetStr = `${info.comm} ${info.args}`.toLowerCase();
  return DOCKER_PROTECTED_SIGNATURES.some((sig) => targetStr.includes(sig));
}

function isWebDevProcess(info) {
  if (!info) return false;
  const targetStr = `${info.comm} ${info.args}`.toLowerCase();
  return WEB_DEV_SIGNATURES.some((sig) => targetStr.includes(sig));
}

function sleep(ms) {
  try {
    execSync(`sleep ${ms / 1000}`);
  } catch {}
}

function isRunning(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function terminatePid(pid, description) {
  try {
    console.log(`  ⚡ Terminating ${description} (PID ${pid})...`);
    process.kill(pid, 'SIGTERM');
    sleep(300);

    if (isRunning(pid)) {
      console.log(`  ⚠ PID ${pid} did not exit after SIGTERM, sending SIGKILL...`);
      process.kill(pid, 'SIGKILL');
      sleep(150);
    }
    return !isRunning(pid);
  } catch (err) {
    if (err.code === 'ESRCH') return true;
    console.error(`  ❌ Failed to terminate PID ${pid}: ${err.message}`);
    return false;
  }
}

function clearPort(port) {
  const pids = getListenersForPort(port);

  if (pids.length === 0) {
    console.log(`✓ Port ${port} is clear.`);
    return true;
  }

  console.log(`🔍 Port ${port} is currently in use by ${pids.length} process(es)...`);
  let allCleared = true;

  for (const pid of pids) {
    const info = getProcessInfo(pid);

    if (!info) {
      console.log(`  ℹ PID ${pid} is no longer running.`);
      continue;
    }

    // 1. SAFETY FIRST: Check if this is Docker
    if (isDockerProcess(info)) {
      console.log(`  🛡️ [PROTECTED] PID ${pid} is a Docker process (${info.comm}).`);
      console.log(`     SKIPPING to avoid interfering with Docker.`);
      allCleared = false;
      continue;
    }

    // 2. Check if this is a web development process
    if (isWebDevProcess(info)) {
      const desc = info.args.length > 50 ? `${info.args.substring(0, 50)}...` : info.args;

      // Check if parent process is also a dev process (e.g., `npm run dev` or parent `node`)
      if (info.ppid && info.ppid > 1) {
        const parentInfo = getProcessInfo(info.ppid);
        if (parentInfo && isWebDevProcess(parentInfo) && !isDockerProcess(parentInfo)) {
          const parentDesc = parentInfo.args.length > 40 ? `${parentInfo.args.substring(0, 40)}...` : parentInfo.args;
          terminatePid(info.ppid, `Parent Dev Process (${parentDesc})`);
        }
      }

      const success = terminatePid(pid, `Web Dev Process (${desc || info.comm})`);
      if (success) {
        console.log(`  ✓ Successfully freed port ${port} from PID ${pid}.`);
      } else {
        allCleared = false;
      }
    } else {
      console.log(`  ⚠ [UNMATCHED] PID ${pid} (${info.comm}: ${info.args}) is not a recognized web dev process.`);
      console.log(`     Skipping for safety.`);
      allCleared = false;
    }
  }

  // Final verification
  const remaining = getListenersForPort(port);
  if (remaining.length === 0) {
    console.log(`✓ Port ${port} is now 100% free and ready for Next.js.`);
    return true;
  } else {
    return allCleared;
  }
}

function main() {
  const ports = getCliPorts();
  console.log(`\n========================================================`);
  console.log(`  HEAV3NS PORT SAFETY CLEARER`);
  console.log(`  Scanning: [${ports.join(', ')}] • Docker Protection: ACTIVE`);
  console.log(`========================================================\n`);

  for (const port of ports) {
    clearPort(port);
  }
  console.log('');
}

main();
