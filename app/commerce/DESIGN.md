---
name: HEAV3NS Commerce
description: Storefront and merchant workspace, preserving the HEAV3NS visual system.
colors:
  ink: '#070807'
  ink-soft: '#121411'
  ink-plate: '#1a1c18'
  bone: '#f4f3ec'
  acid: '#cbff18'
  muted: '#b1b5a9'
  line-mid: 'rgba(244, 243, 236, 0.24)'
  demo-ground: '#202713'
  demo-copy: '#d2dfb5'
  cover-bone: '#dedfcf'
  cover-bone-ink: '#172015'
  cover-green: '#262e21'
  cover-green-ink: '#d9ecc4'
  cover-silver: '#9fa8ac'
  cover-silver-ink: '#192329'
  success-ground: '#1d2911'
  success-copy: '#ddf1c7'
  error-ground: '#321a1c'
  error-copy: '#ffd1c8'
  published-ground: '#263419'
  published-copy: '#d2e5b7'
  selection-ground: '#192111'
  warning: '#f0cf88'
  backdrop: 'rgba(0, 0, 0, 0.75)'
typography:
  display:
    fontFamily: 'Barlow Condensed, Impact, sans-serif'
    fontSize: 'clamp(44px, 6.8vw, 92px)'
    fontWeight: 600
    lineHeight: 0.98
    letterSpacing: '-0.02em'
  body:
    fontFamily: 'Manrope, -apple-system, BlinkMacSystemFont, sans-serif'
    fontSize: '15px'
    lineHeight: 1.6
  size-10:
    fontSize: '10px'
  size-11:
    fontSize: '11px'
  size-12:
    fontSize: '12px'
  size-13:
    fontSize: '13px'
  size-14:
    fontSize: '14px'
  size-17:
    fontSize: '17px'
  size-20:
    fontSize: '20px'
  size-22:
    fontSize: '22px'
  size-25:
    fontSize: '25px'
  size-26:
    fontSize: '26px'
  size-29:
    fontSize: '29px'
  size-30:
    fontSize: '30px'
  size-32:
    fontSize: '32px'
  size-36:
    fontSize: '36px'
  size-42:
    fontSize: '42px'
  size-44:
    fontSize: '44px'
  size-46:
    fontSize: '46px'
  size-48:
    fontSize: '48px'
  size-52:
    fontSize: '52px'
  size-58:
    fontSize: '58px'
  size-60:
    fontSize: '60px'
  size-64:
    fontSize: '64px'
rounded:
  controls: '0'
---

# Commerce design record

This record describes the implemented `/commerce` surface after the September 29 quality pass. It is a refinement of the established HEAV3NS identity, not a replacement world. Mode: **Operate**. Functional/accessibility/browser evidence is documented in [the audit](../../docs/COMMERCE-AUDIT.md); no whole-workspace certification is implied.

## Visual authority

Use inherited ink, bone, acid, Barlow Condensed headings and Manrope interface text. Thin rules and tonal surfaces separate work. Acid identifies the primary action, active navigation and keyboard focus. Status colors always include readable text. Square controls and restrained typography keep the merchant workspace related to the lab, without importing another application's brand.

The metadata enumerates the actual code-defined color/type ramp, including inherited cover and feedback colors. Tiny 10–12px text is secondary/decorative metadata; body and primary inputs use larger sans-serif text. Screen-reader labels never depend on decorative cover typography. The formal ramp is broader than a new greenfield system because this surface preserves existing decisions.

## Storefront

The catalog uses the existing two-column introduction and three-column product grid. It becomes two columns at 900px and one at 600px. Product covers retain their aspect ratio, load supplied images lazily, and fall back to semantic HTML typography if an image is absent or fails. The fallback color is derived from product ID, so filtering does not recolor the artifact.

Search, category, availability and price/name sorting use explicit native controls and server-paginated results. The URL records the view, filter, sort and page. Clear-filter and empty-state paths remain visible. Pagination names the result range and current page.

Cart rows show unit price, editable quantity/steppers, removal and line totals. Quantity text is committed on blur/Enter, rather than every keystroke. Removal exposes Undo. Item-level availability errors explain the recovery. The checkout panel distinguishes subtotal, shipping/taxes confirmed later, and zero payment collected now. It collects manual order requests only. An itemized receipt reflects cancellation/fulfillment and supports printing.

## Merchant workspace

At desktop widths the persistent sidebar separates Products, Orders, Storefront and Processing. At 760px it becomes wrapping horizontal navigation. Sessions restore after refresh. Product lists have search, publication/low-stock filters, sort, selection, atomic bulk publication and current-page CSV export. On small screens each product row rearranges into title, status, price, stock and Edit, so key actions remain visible without horizontal scrolling. Queue tables retain local scrolling where their diagnostic columns require it.

Product editing is inline. Dollar-based prices, automatic editable IDs, visible field hints, required labels and a sticky save/discard area support routine work. Existing IDs remain immutable. Content editing includes a preview. Unsaved changes trigger a protected confirmation dialog before in-app navigation and browser unload protection; non-sensitive CMS drafts can be recovered per browser tab. Customer contact details and operator tokens are not stored as drafts.

Orders use expandable rows: reference/date, customer, status and total are scannable; contact, delivery and item details appear on expansion. Fulfillment/cancellation use native modal dialogs with explicit consequences and a safe initial focus. Cancellation returns stock but never implies a payment refund. Queue states can be filtered; terminal failures expose retry.

## Interaction and accessibility

The implementation includes visible focus rings, semantic headings/landmarks, a skip link, actual navigation links, form labels, live status/error feedback, native dialogs, disabled/loading states and retryable errors. Normal actionable buttons are at least 44px tall. CMS row checkboxes retain native input semantics. Mobile product rows retain the table's content order. Automated axe checks cover exercised storefront/CMS states, supplemented by flow and viewport tests; screen-reader and all-device certification remains outside those claims.

Background refresh pauses during unsaved editing. Checkout polling pauses while hidden/offline and stops on terminal queue failure. The active form remains in memory on request failure. Generated placeholders are explicitly illustrative demo content, not claims of real merchandise.

## Boundaries to preserve

Do not replace manual-payment copy with paid-checkout claims without a real payment integration. Do not display fabricated analytics, sales or service health. Keep implementation details in the operator workspace and documentation, not the shopper flow. Preserve the source assets and their license companions. Keep component styles scoped under the commerce surface and retain the lab's other route identities.

## Recovery follow-up

Section changes move focus to the main landmark without moving focus on initial load. The landmark uses the acid focus indicator. Missing result pages offer a first-page action. Session-discovery failures can be retried and expired operator access returns to sign-in; CMS drafts retain their existing recovery path. Home links consistently protect unsaved edits and preserve opening a separate tab with modifier keys. Network deadlines remain active during cancellable reads, including response parsing.

## Editor integrity

Save requests temporarily disable editor fields and closing controls. Recoverable product drafts retain unfinished price text independently of the numeric product model. Reverting all edits removes obsolete recovery data. Confirmed saves with a failed subsequent refresh explicitly distinguish the saved result from the unavailable fresh list. The content editor adopts the committed revision before requesting fresh data.
