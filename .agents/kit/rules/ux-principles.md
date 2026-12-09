---
name: ux-principles
description: >
  Objective usability, visual craft, and interaction quality bar. Consulted by
  product-ux when authoring ui-spec.md, by frontend during UI implementation,
  and by reviewer during PR audits to prevent amateur or generic AI layouts.
---

# UX Principles & Quality Bar

Objective usability and visual craft standards. `product-ux` designs against these rules; `frontend` implements them; `reviewer` audits against them.

## 1. Forbidden Anti-Patterns (Never Do)
- **No nested box clutter:** Never stack cards inside cards or overuse borders and drop shadows. Separate sections with whitespace, alignment, and typography.
- **No placeholder-only inputs:** Never use `placeholder` text as a replacement for a visible `<label>`.
- **No generic or fake copy:** Never use *Lorem ipsum* or vague labels ("Submit", "OK", "Yes"). Use specific verb-noun labels ("Save client", "Create invoice").
- **No hover-only critical actions:** Never hide essential row or card actions exclusively behind `:hover` (breaks keyboard and touch usability).
- **No raw technical errors:** Never expose stack traces, raw SQL/API messages, or bare HTTP status codes to the user.

## 2. Visual & Spatial Laws
- **4px / 8px spacing rhythm:** Every padding, margin, and gap must follow a consistent 4px/8px scale with generous whitespace.
- **Restrained color palette:** Use at most **1 primary accent color** per screen alongside neutral surfaces/borders and semantic status colors (`success`, `warning`, `error`).
- **Clear typographic hierarchy:** Differentiate page title, section headers, body text, and muted metadata via size, weight, and neutral contrast—not decorative colors.
- **Single primary CTA:** Limit each view or modal to **1 primary action button**; subordinate all secondary actions visually.
- **Cognitive density cap:** Show at most 5–7 navigation items, filters, or table columns at once; group or progressively disclose the rest.
- **Responsive integrity:** Layouts, tables, and modals must adapt cleanly to desktop and mobile viewports without horizontal page overflow.

## 3. Interaction & State Completeness
Every view or component tied to async data or mutations must define and implement all **4 states**:
1. **Loading:** Contextual skeleton or spinner matching final layout dimensions to prevent layout shift.
2. **Empty:** Clear explanation of why no data exists plus a single primary CTA to create the first record.
3. **Error:** Plain-language explanation of what failed plus an explicit retry or recovery action.
4. **Success:** Immediate, non-intrusive visual confirmation (toast or inline feedback) after mutations.

**Form & Mutation Ergonomics:**
- Validate fields on blur/submit, show inline error messages directly below the invalid field, and focus the first error.
- Disable submit triggers with a loading indicator while a request is in flight to prevent duplicate submissions.
- Require explicit confirmation (or provide Undo) before executing irreversible destructive actions.

## 4. Binary Audit Gate (`Pass / Fail`)
- [ ] Purpose and single primary CTA are clear in under 5 seconds.
- [ ] Layout uses 4px/8px spacing, 1 accent color, and zero nested-card clutter.
- [ ] All 4 states (Loading, Empty, Error, Success) are specified and implemented.
- [ ] Forms enforce visible labels, inline field errors, and double-submit protection.
- [ ] Interactive controls work via keyboard/touch and adapt cleanly to mobile screens.
- [ ] Reusable primitives come from (or were added to) the UI path defined in `.agents/context/stack.md`.