# Age Grade Chairman Auth & Submission Review - Architecture

## What this is

A self-service loop for Age Grade information:

1. **Anyone** can suggest a fact about an age grade (year formed, year
   presented at Nkwo Udo, a notable member, a project) via `/community/age-grades/suggest`.
   No login required.
2. That suggestion sits as **pending**, visible only to that age grade's
   chairman.
3. The **chairman** authenticates with the WhatsApp number on file for their
   age grade (`/community/age-grades/chairman-login`), reviews pending
   suggestions at `/community/age-grades/review`, and approves or rejects
   each one.
4. Approved items are merged into what the public Age Grades page displays.

This mirrors the existing citizen-registration pattern in the project
(WhatsApp as the identity anchor, no user accounts) rather than introducing
a whole new auth system.

## What's real right now vs. mocked

| Piece | Status |
|---|---|
| Suggestion form, field types, validation | Real |
| Chairman login UI (phone → code → verify) | Real UI, **mocked backend** |
| OTP generation & delivery | **Mocked** - code is generated in the browser and shown on-screen instead of sent via WhatsApp |
| Session ("logged in as chairman of X") | **Mocked** - `sessionStorage`, not a real signed token |
| Submissions queue | **Mocked** - `localStorage`, not a database |
| Approve → publish | **Mocked** - writes to a `localStorage` "overrides" object that the public page reads and merges on top of `ageGrades.ts` |

Every mocked piece lives in exactly two files:
`src/lib/ageGradeAuth.ts` and `src/lib/ageGradeSubmissions.ts`. Nothing in
the five page components talks to `localStorage`/`sessionStorage` directly -
they only call functions from those two files. That's the seam: replace the
insides of those functions with real `fetch()` calls to a backend, and no
page needs to change.

## What a real backend needs to provide

**WhatsApp delivery** - Meta's WhatsApp Cloud API, which requires:
- A verified Meta Business + WhatsApp Business Account
- A dedicated phone number for UPA Worldwide (distinct from any chairman's personal number)
- An approved message template for the OTP text (Meta pre-approves the wording of any business-initiated message)
- A permanent access token, held server-side only - never in the browser

**Endpoints** (replacing the functions in `ageGradeAuth.ts`):
```
POST /api/age-grade-auth/request-otp   { phone }              -> { ok }
POST /api/age-grade-auth/verify-otp    { phone, code }        -> { sessionToken }
```

**Endpoints** (replacing the functions in `ageGradeSubmissions.ts`):
```
POST /api/age-grade-submissions                        { ageGradeId, field, value, submitterName? }
GET  /api/age-grade-submissions?ageGradeId=X            (requires chairman session for X)
POST /api/age-grade-submissions/:id/approve             (requires chairman session for that submission's ageGradeId)
POST /api/age-grade-submissions/:id/reject              (requires chairman session)
```

**Data** - a `chairmen` table (or a `chairmanWhatsapp` column, as already
stubbed on the `AgeGrade` type) mapping phone number → age grade, a
`submissions` table, and the age grades themselves moving from the static
`ageGrades.ts` file into a real table once this goes live.

## If the WhatsApp Cloud API turns out to be too much to take on

It requires real setup (business verification, template approval) and has
per-conversation costs at scale. A materially simpler alternative that's
still WhatsApp-native: UPA Worldwide HQ manually sends each chairman a
one-time unguessable link over WhatsApp themselves (e.g.
`/community/age-grades/review?token=<long random string>`). No live API
integration, no template approval, no per-message cost - just a backend
that can generate and validate long random tokens. Less self-service to
set up per chairman, but a fraction of the infrastructure.

## Known gaps in the current mock (expected, not bugs)

- `chairmanWhatsapp` is `undefined` for all 42 age grades right now - no
  one can actually log in yet until each age grade designates a chairman
  number and it's added to `ageGrades.ts`.
- The mock session and submissions queue are per-browser (`localStorage`/
  `sessionStorage`), so nothing persists across devices or survives a
  cleared cache - expected until a real backend exists.
- There's no rate-limiting, resend-code, or code-expiry on the mock OTP -
  a real implementation needs all three.
