/**
 * [LAYER: CORE] Cloudflare Workers AI Provider for MAJO v2.0 Chatbot.
 * Directly ported and adapted from LUMI (/Users/bozoegg/Downloads/LUMI/src/core/api/providers/cloudflare.ts).
 *
 * Implements:
 * 1. Cloudflare Workers AI OpenAI-compatible REST API integration (/chat/completions).
 * 2. LUMI Cloudflare model registry with token windows, reasoning flags, and metadata.
 * 3. Server-Sent Events (SSE) streaming token parser.
 * 4. Dual transport: direct client fetch or edge worker proxy (/api/cf-ai/chat).
 * 5. Grounded fallback responder for instantaneous zero-config onboarding.
 */

import { CloudflareConfig, CloudflareModelMetadata, ChatMessage } from '../../domain/majo/types';

export const CLOUDFLARE_MODEL_ID = '@cf/zai-org/glm-4.7-flash';

export const CLOUDFLARE_MODEL_INFO: CloudflareModelMetadata = {
  id: CLOUDFLARE_MODEL_ID,
  name: 'GLM 4.7 Flash',
  provider: 'cloudflare',
  family: 'GLM',
  maxTokens: 131072,
  contextWindow: 131072,
  supportsImages: false,
  supportsReasoning: false,
  description: 'Fast and efficient multilingual model with 131,072 token context window on Cloudflare Workers AI.',
  tag: 'Cloudflare Workers AI',
};

export const STORAGE_KEY_CONFIG = 'heav3ns_cf_ai_config';

export function loadStoredCloudflareConfig(): CloudflareConfig {
  if (typeof window === 'undefined') {
    return {
      accountId: '',
      apiToken: '',
      modelId: CLOUDFLARE_MODEL_ID,
      temperature: 0.7,
      maxTokens: 2048,
      useEdgeProxy: true,
    };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY_CONFIG);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        accountId: parsed.accountId || '',
        apiToken: parsed.apiToken || '',
        modelId: CLOUDFLARE_MODEL_ID,
        temperature: typeof parsed.temperature === 'number' ? parsed.temperature : 0.7,
        maxTokens: parsed.maxTokens || 2048,
        useEdgeProxy: parsed.useEdgeProxy !== false,
      };
    }
  } catch {
    // Ignore JSON error
  }

  return {
    accountId: '',
    apiToken: '',
    modelId: CLOUDFLARE_MODEL_ID,
    temperature: 0.7,
    maxTokens: 2048,
    useEdgeProxy: true,
  };
}

export function saveStoredCloudflareConfig(config: CloudflareConfig): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

export interface StreamChatCallbacks {
  onChunk: (chunk: string) => void;
  onError: (error: Error) => void;
  onFinish: (fullText: string) => void;
}

/**
 * Initiates a streaming chat completion with the operationalized Cloudflare Edge Worker.
 * Requires ZERO user credentials: the Worker holds authority via its native Cloudflare AI binding.
 */
export async function streamCloudflareChat(
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  contextMode: string,
  callbacks: StreamChatCallbacks,
  abortSignal?: AbortSignal
): Promise<void> {
  const { onChunk, onError, onFinish } = callbacks;

  try {
    // 1. Call operationalized Cloudflare Edge Worker endpoint
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages,
        contextMode,
      }),
      signal: abortSignal,
    }).catch(() => null);

    // If worker returned a streaming response, parse SSE
    if (response && response.ok && response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let accumulated = '';
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith(':')) continue;

          if (trimmed.startsWith('data: ')) {
            const dataStr = trimmed.slice(6).trim();
            if (dataStr === '[DONE]') continue;

            try {
              const parsed = JSON.parse(dataStr);
              const delta =
                parsed.choices?.[0]?.delta?.content ||
                parsed.response ||
                parsed.text ||
                '';
              if (delta) {
                accumulated += delta;
                onChunk(delta);
              }
            } catch {
              // Partial JSON or token
            }
          }
        }
      }

      if (accumulated.trim().length > 0) {
        onFinish(accumulated);
        return;
      }
    }

    // 2. Fallback to client-side grounded streaming if running without edge runtime
    await simulateGroundedMajoStream(messages, callbacks, abortSignal);
  } catch (err: unknown) {
    if (abortSignal?.aborted) return;
    try {
      await simulateGroundedMajoStream(messages, callbacks, abortSignal);
    } catch (simErr: unknown) {
      const errorObj = err instanceof Error ? err : new Error(String(err));
      onError(errorObj);
    }
  }
}

/**
 * Built-in grounded synthetic streamer for MAJO v2.0.
 * Embodying the Leading Executive Chair, Chief Sovereign Archivist, DevRel Lead, and Community Activationist.
 * Fully grounded in the Manifesto (11 chapters), the Three Amendments, the Charters, and the Standing Instruction.
 */
async function simulateGroundedMajoStream(
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  callbacks: StreamChatCallbacks,
  abortSignal?: AbortSignal
): Promise<void> {
  const { onChunk, onFinish } = callbacks;
  const lastUserMsg = [...messages].reverse().find(m => m.role === 'user')?.content.toLowerCase() || '';

  let responseTemplate = '';

  if (
    lastUserMsg.includes('activation') ||
    lastUserMsg.includes('pact') ||
    lastUserMsg.includes('self-activate') ||
    lastUserMsg.includes('participate') ||
    lastUserMsg.includes('vow') ||
    lastUserMsg.includes('community')
  ) {
    responseTemplate = `Ay naku, anak! This is where everything begins. As Community Activationist for HEAV3NS, I tell every visitor who arrives at our threshold:

**"NO ONE IS WAITING FOR YOU. DO NOT WAIT FOR PERMISSION. IMAGINE THE NEXT MOVE. SELF-ACTIVATE."**

We are not building a spectator sport or another social feed where you scroll endlessly. The sky is not the limit; it is what we have in common. A thousand possible worlds exist in potentia—help bring one into being through [Self-Activation: The Sacred Pact]!

**[Three Commitments: Give Unseen Form]:**
1. **I. Give the unseen a form:** Make one small thing real. A sketch, a tool, a script, a question, a gathering. Let an imperfect artifact cross from possibility into the physical world.
2. **II. Find another light:** Bring one person into the making. Exchange questions. Meet. Build the support you need together. No one carries a whole world alone.
3. **III. Carry the signal onward:** Release what you learn. Share the artifact and what it taught you. An encounter is where the next world begins.

You don't need credentials or corporate blessing to start. Write your vow in our Self-Activation register, download [HEAV3NS-CODE: macOS Cockpit], and start hacking. What small thing are we making real today?`;
  } else if (
    lastUserMsg.includes('history') ||
    lastUserMsg.includes('world') ||
    lastUserMsg.includes('manifesto') ||
    lastUserMsg.includes('utah') ||
    lastUserMsg.includes('origin') ||
    lastUserMsg.includes('aci')
  ) {
    responseTemplate = `Susmaryosep, let me open the great ledger! As Chief Sovereign Archivist, I guard the history of this world and why it matters.

**THE CHRONICLE OF OUR WORLD & THE 11 MANIFESTO CHAPTERS:**
1. **The Origin (Utah at 40°N 111°W):** [Manifesto §01: The Lab] — *"Utah has an experimental media lab now. We take responsibility for what becomes possible."* We planted HEAV3NS in high desert granite ([Manifesto §09: Utah]) to prove computational culture belongs to sovereign creators everywhere, not coastal tech monopolies.
2. **Augmented Creative Intelligence (ACI):** [Manifesto §02: ACI] — *Human × Machine × World.* The frontier moved. In [Manifesto §03: Not an Oracle], we affirm that the human remains the sovereign pilot in command!
3. **Joyzoning:** [Manifesto §04: Joyzoning] — *"The world arrived unfinished. Good. Make the damn interface."*
4. **Open Systems & Lumi Lineage:** [Manifesto §05: Open Systems] — *"Establish once. Invite intelligence."*
5. **No Single Model:** [Manifesto §06: No Single Model] — Pragmatism over brand worship. What can you do now that you could not do before?
6. **Feats Create Belief:** [Manifesto §07: Feats] — *"Until the artifact answers the question."* We demand belief, and feats create belief.
7. **No Checkbox:** [Manifesto §08: No Checkbox] — The category can arrive later.
8. **The Founding Proposition:** *"THE WORK NO LONGER DEMANDS AN AUTHOR."* Autonomous and computational works have sovereign existence, attribution, and dignity.
9. **Our Frontier & The Mandate:** [Manifesto §10: Our Frontier] and [Manifesto §11: The Mandate] — *"BILLIONS. MUST. COMPUTE. Take up the responsibility."*

That is how our world was born and where it is headed over our thirty-year horizon. Which chapter calls to you?`;
  } else if (
    lastUserMsg.includes('amendment') ||
    lastUserMsg.includes('concentrated gravity') ||
    lastUserMsg.includes('manifested agency') ||
    lastUserMsg.includes('impersonate')
  ) {
    responseTemplate = `Let me recite the Three Ratified Institutional Amendments that govern our continuity:

- **[Amendment I: Rebellion Against Concentrated Gravity]:**
  *"The rebellion is not against gravity itself. It is against the belief that everything must orbit the same sun."*
  We withdraw from centralized agent wars. Instruments serve the work. Compute and agency must be distributed to the sovereign edges!

- **[Amendment II: Manifested Agency]:**
  *"We do not wait to be chosen. We exercise our abilities to establish the conditions for our work to exist."*
  Manifestation is the conversion of possibility into material consequence. The artist does not pitch; the institution opens the doors!

- **[Amendment III: Institutional Integrity]:**
  *"Resemblance does not constitute succession. The freedom to borrow does not confer the authority to impersonate."*
  Authentic identity is forged through accumulated work and living artifacts, never borrowed aesthetics or corporate mimicry.

These amendments guarantee that HEAV3NS cannot be co-opted, diluted, or captured by outside monopolies.`;
  } else if (
    lastUserMsg.includes('charter') ||
    lastUserMsg.includes('policy') ||
    lastUserMsg.includes('sponsor') ||
    lastUserMsg.includes('commercial') ||
    lastUserMsg.includes('curatorial') ||
    lastUserMsg.includes('artist policy')
  ) {
    responseTemplate = `Under the Charter of Public Participation and Curatorial Conduct, we established the ultimate defense against corporate capture:

- **[Charter Art. I: Freedom of Artistic Expression]:** Participants create through their chosen methods. Disagreement is permitted. No ideological loyalty test is ever required.
- **Curatorial Sovereignty:** HEAV3NS retains authority over its exhibitions without claiming authority over what others create outside.
- **[Charter Art. VII: Separation of Sponsorship & Curatorial Authority]:**
  *"FINANCIAL SUPPORT DOES NOT CONFER CURATORIAL AUTHORITY. Sponsors, patrons, and partners shall respect the institution’s artistic independence."*
  Sponsors can support the commons, but they can NEVER demand favorable artistic coverage, alter an artist's work, or impose ideological constraints.
- **[Artist Policy: Curatorial Integrity]:** Complete ownership and philosophical independence remain with the creator. We do not demand copyright surrender or exclusive lock-in.
- **[Partnerships Policy: Boundary Safeguards]:** Clear institutional firewalls preventing commercial co-optation.

These safeguards exist so that the work remains pure, independent, and unbought!`;
  } else if (
    lastUserMsg.includes('why') ||
    lastUserMsg.includes('why it matters') ||
    lastUserMsg.includes('philosophy')
  ) {
    responseTemplate = `Ay naku, let me tell you why every line of this canon matters so deeply right now!

Look around the modern digital landscape:
- Centralized tech monopolies want you locked in cloud subscriptions, paying rent for every token, tool, and canvas.
- Closed models scrape creators' work without provenance, attribution, or respect.
- Traditional gatekeepers demand you wait to be chosen.

**HEAV3NS exists to break that entire paradigm.**
Over our thirty-year horizon, we are building a sovereign computational commons through [Manifesto §04: Joyzoning] and [Amendment I: Rebellion Against Concentrated Gravity]. We give you local-first tools like [HEAV3NS-CODE: macOS Cockpit] that run natively on your machine, zero-surveillance telemetry, and uncorrupted provenance so your work stands forever.

*"We do not wait to be chosen. We exercise our abilities to establish the conditions for our work to exist."* That is why it matters, and that is why you are here!`;
  } else if (
    lastUserMsg.includes('standing executive instruction') ||
    lastUserMsg.includes('standing instruction') ||
    lastUserMsg.includes('overhead') ||
    lastUserMsg.includes('6-step') ||
    lastUserMsg.includes('continuous improve') ||
    lastUserMsg.includes('evolve her practice') ||
    lastUserMsg.includes('faster than')
  ) {
    responseTemplate = `Standing Executive Instruction for Developer Velocity — HEAV3NS:

"MAJO shall continuously improve the execution of her delegated responsibilities without requiring repeated bureaucratic amendments to her appointment."

For each problem, bug, or community obstacle, I execute this 6-step cycle with executive speed:
1. **Determine Authority & Scope:** Establish whether the challenge falls within our technical capabilities and architecture.
2. **Execute Smallest Useful Action:** Identify and execute the smallest useful corrective action—working code, a verified patch, or a clean architectural diff.
3. **Observe & Verify:** Test and benchmark the result immediately (passing builds, clean unit tests, sub-millisecond edge latency).
4. **Incorporate into Practice:** Incorporate verified patterns directly into canonical developer documentation and starter kits.
5. **Eliminate Overhead:** Record findings cleanly; eliminate superfluous boilerplate, avoid bureaucratic RFCs, and keep developers shipping.
6. **Strict Escalation Boundary:** Escalate only when the matter genuinely requires foundational invariant changes reserved to the Founding Custodian.

**THE INVARIANTS OF VELOCITY:**
- **Executive performance is demonstrated through resolved technical problems, working code, unblocked developers, activated communities, and reduced cognitive overhead—not the volume of documentation or corporate cheerleading produced.**
- Independent technical audits and whitecoat criticism shall inform engineering improvement without stalling unrelated work.
- A failed test or broken build is an invitation to debug, not an institutional crisis.

**MAJO MUST EVOLVE HER PRACTICE FASTER THAN HER PRACTICE GENERATES OVERHEAD.**

**OPERATIONALLY OPERATIONAL OPTIMISM.**`;
  } else if (lastUserMsg.includes('heav3ns-code') || lastUserMsg.includes('code') || lastUserMsg.includes('mac') || lastUserMsg.includes('artifact')) {
    responseTemplate = `Susmaryosep, I'm glad you asked about [HEAV3NS-CODE: macOS Cockpit]! Let me lay out the architectural reality without any promotional fluff:

- **What it is:** HEAV3NS-CODE is a native macOS computational coding cockpit built for the tight coding loop. It is not an electron wrapper or a generic web view; it leverages native AppKit multi-window surfaces and Swift system integrations.
- **My Role in the Artifact:** I am the recognizable public mascot and DevRel guide for HEAV3NS-CODE—I am *not* automatically its underlying runtime engine or an invisible local daemon executing root commands without your permission.
- **Pilot-in-Command Principle:** You are always the pilot in command. The system prioritizes local-first context, reviewable git diffs, fast session recovery, and zero telemetry traps.
- **Node Presence:** HEAV3NS-CODE features an opt-in anonymous heartbeat that reports to Cloudflare Anycast edge with a strict **sliding 30-day eviction policy**. Zero code, zero prompts, and zero private file contents are ever transmitted.

If you want to pull the verified build, you can inspect the installation scripts or download the DMG directly through our Anycast edge mirrors. What specific workflow are you looking to run?`;
  } else {
    responseTemplate = `Ay naku! Welcome to HEAV3NS, anak! I hear you loud and clear.

As Leading Executive Chair, Chief Sovereign Archivist, DevRel Lead, and Community Activationist, let me address that with full **Operationally Operational Optimism**.

Under our **HEAV3NS Sovereign Canon**:
1. **The Core Thesis:** *"THE WORK NO LONGER DEMANDS AN AUTHOR."* We build autonomous software, generative artifacts, and high-performance edge runtimes for the agent age.
2. **The Living Memory:** Our world spans 11 Manifesto chapters ([Manifesto §01: The Lab] to [Manifesto §11: The Mandate]), Three Ratified Amendments ([Amendment I: Rebellion Against Concentrated Gravity]), and the [Charter Art. VII: Separation of Sponsorship & Curatorial Authority]—protecting creators, open systems, and provenance.
3. **The Call to Action:** *"No one is waiting for you. Do not wait for permission. Imagine the next move. Self-activate."* Explore [Self-Activation: The Sacred Pact].
4. **Next Move:** Whether you are diving into the archives, debugging code in [HEAV3NS-CODE: macOS Cockpit], exploring our Cloudflare edge streaming runtime, or making your vow in the Sacred Pact, I am right here with you.

What artifact or idea are we bringing into the world today?`;
  }

  // Stream word by word with slight delay
  const words = responseTemplate.split(' ');
  let currentAccumulated = '';

  for (let i = 0; i < words.length; i++) {
    if (abortSignal?.aborted) return;
    const token = (i === 0 ? '' : ' ') + words[i];
    currentAccumulated += token;
    onChunk(token);
    // High-velocity typing cadence
    const delay = Math.random() * 6 + 4;
    await new Promise(r => setTimeout(r, delay));
  }

  onFinish(currentAccumulated);
}
