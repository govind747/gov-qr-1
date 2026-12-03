# Project memory

## Product intent & audience

- BioQR: digital resume / contact-sharing profile platform.
- Users create modular biodata profiles and share public links (QR implied by name).
- Audience: individuals wanting a shareable digital identity with privacy controls.

## Brand personality & voice

- Professional yet modern; production-grade polish, not template-like.
- Concise UI copy; errors surfaced clearly to users.

## Visual design & UX direction

- Theme 1: lime-and-black palette.
- Tailwind CSS + Lucide React icons only; no extra UI theme/icon packages.
- Path alias `@/` → `src/`; avoid deep relative imports.
- Dashboard sections: Basic Info (profile completion %, square avatar uploads), Social Links (URL hints, reordering), Education, Work Experience (15-entry max enforced).
- Protected dashboard behind auth; public profile sharing with visibility controls.
- Responsive, accessible patterns expected; production-quality visuals.

## Decisions, constraints & rationale

- Supabase backend with Row Level Security enabled and ownership policies in place.
- Avatar upload size/type limits enforced server-side, not only in UI.
- Password-reset flow surfaces errors to the user.
- Public-profile RPC intentionally callable without login (known warning, accepted).
- Callable helper functions and inherited table privileges locked down.
- Auth provider separated from exported hook to eliminate Fast Refresh warning.
- Shared model type layer added to match requested core structure.
- Modular registry pattern for dashboard sections.
- TS checks, lint, and production build pass cleanly.

## Open questions & assumptions

- QR code generation/sharing mechanism not confirmed beyond implied naming.
- Exact avatar size/type limits not specified in current context.
- Public profile URL structure and visibility toggle scope (field-level vs profile-level) not detailed.

ify me if you want this adjusted.