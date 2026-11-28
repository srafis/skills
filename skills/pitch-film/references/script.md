# Story and approval

The film sells a need, proves a useful change, and leaves the buyer understanding why it matters. Read this before script writing or spending TTS credit.

## Start with flavours

Offer two or three short directions that change the story, not just adjectives. For example: one person's day of chasing; a single missed detail caught before handoff; a team already living in its tools. Recommend one based on actual capabilities and audience. Keep this user-facing proposal to 2–5 lines, no tables.

Develop the selected direction into a reviewable script. Ask for explicit script approval before paid speech synthesis. If the user explicitly says "skip review", "don't verify", or otherwise waives script review, honour that and proceed within the granted scope. Do not smuggle in an extra approval round. An existing approved script needs no second approval unless its wording/claims change materially.

## Causal spine

1. Concrete problem: a person, a job, a deadline or trigger.
2. Why it hurts: the necessary manual work and its consequence; show cause and effect.
3. Turn: a sentence that connects that pain to the product. Avoid an unrelated logo reveal.
4. Proof: one clear end-to-end workflow, including a specific discovery/catch and a trust boundary.
5. Payoff: return to the same job/person/context so the change is tangible.
6. Sign-off: "We build agents like this, at Sifars."

Write the before/after actions from the responsible actor's perspective: manual work by the person first, then what the product does to the same object. Do not repeat an imperative chores list as if the viewer is still doing the work. Introduce terminology before relying on it, and preserve an explicitly chosen sign-off even if a later trial seemed simpler. Arbitrary months/minute marks and overly precise performance figures distract from the need; include them only when the scenario or evidence requires them. On-screen questions should be plausible at that moment, not foreshadow the page the product will later find missing.

### Buyer clarity, causality and choreography

- **Sell WHAT you solve, never HOW:** LinkedIn and social buyers care about their problem solved, not your architecture. Strip engineering/implementation jargon from VO and headings (no internal terms like "frontier model", "train models", "reversible tokens", or raw JSON). Never narrate literal UI clicks ("she picks Option A from the dropdown") when you can state the buyer benefit ("Works with the tools your team already uses").
- **Physical causality sanity check:** Every spoken sequence must be physically possible on screen. Never narrate someone seeing inside a closed file while dragging it — bridge with an explicit beat ("But there's a problem. Inside are...").
- **Match spoken list order to UI choreography:** If the visual cycles through three apps or tabs and acts on one of them, order the spoken list so the target app is last — zero awkward switch-backs.
- **Zero unvoiced screens or out-of-context beats:** Every scene, headline and interstitial must connect directly to the story spine and be actively narrated (or hold an earned payoff). Cut bolted-on late-act features and silent before/after slides that flash by unexplained.
- **Explicit Act 2 contrast and continuous pivots:** Signal the turn clearly with a contrast word ("Instead, ...") paired with a musical/visual energy shift. Keep clean keynote pivot lines as one continuous sentence, not chopped into fragmented slides.
- **Give honest pushback:** When the user questions a buyer-domain word or flow, offer a direct creative opinion instead of blindly agreeing; offer 4–6 plain-English alternatives when a key pivot line feels rough.

Do not promise an end-to-end automation when a human still approves or sends. Show that decision explicitly; it increases trust. A single slow hero catch is stronger than a catalogue of features. Integrations belong after proof and must be real; a logo orbit alone does not prove a connector works.

A longer film may zoom from a firm to one teammate to one client/month, then back to the whole firm. This was Film 2's useful structure. Its specific client counts, document months, names and example bill are not universal defaults.

## Reviewable scene format

Use Markdown scene blocks rather than a wide table for this user. This matches the provided launch-script input while staying readable:

```markdown
# Product — Launch Film Script · v1
Working title: Documents ready for review
Format: 16:9 · target ~90s · LinkedIn, muted autoplay
Audience: accounting firm partners
Story spine: one teammate → one fictional client → same handoff, fewer loose ends

## 01 · The ask · estimated 0:00–0:06
- Screen: a macOS Slack banner arrives over an active desktop.
- On screen: the entire VO appears as kinetic type, over short readable cards.
- VO: "The review is Friday. The documents are still scattered."
- Action anchors: "Friday" highlights the deadline; "scattered" reveals the file locations.
- Sound: the authentic Slack notification only as the banner lands.
- Claim evidence: supplied workflow brief; fictional example data.
```

Include exact VO, exact on-screen copy, meaningful action through every line, sound with visible cause, and unresolved claims/approval decisions. Label estimated timings as estimates. Keep spoken text separate from directions so it can be copied into acts.json without scene headings or parenthetical notes being read aloud.

Every VO line appears on screen as kinetic type. Shorten the line/card layout, not the meaning. A related title such as "No migration" is extra copy, not a replacement for an entire spoken sentence. At the sign-off, the real wordmark may complete the spoken word "Sifars". Ensure the viewer can follow the whole story muted.

Recompute the actual word count; do not trust boilerplate estimates. Read the script aloud at calm Hale pace (~130–160 WPM) with genuine 0.5–1.3s pauses between beats. Write short, breathable sentences — never pack 17–20 word run-on sentences or squeeze out pauses to hit a runtime target (Hale sprints at 200+ WPM and sounds sped up). The quality-bar film ran ~91s and later films ~87–120s; neither runtime is mandatory. If too long, cut scenes or ideas with user approval, or accept the longer film. Never accelerate the voice or compress pauses to satisfy an arbitrary target.

## Claims, privacy and demo data

Create a claims ledger per proposed feature: evidence location, observed behavior, what is unverified, and screen/VO consequence. A script that calls a feature "buildable" or "needs build" has not established it works. Keep those claims out of a current-product demo until verified or explicitly frame the film as a concept.

No unmeasured time-saving, accuracy or speed claims. A real-run receipt can appear only with actual evidence for exactly that run. Film 1's "Done · 19 steps · 42s" belongs to its run; never carry that receipt to another product. Do not imply a staged animation was a live measured execution.

Keep real client names (including WCAT), actual workspace/user names, email addresses and identifiers out of picture, captions, narration, notification previews, filenames and logs. Use fictional firms/people and "Your firm"/"You". Use `.example` emails. Put "Fictional demonstration data" on every document page, receipt/photo and custom invoice.

Keep illustrative numbers distinct from market statistics. Reconcile counts and arithmetic: requested/received/verified are different states; 94 ready implies 6 not ready; a new supplier requiring approval cannot be shown posted before approval. Dates, currency, amounts, file sizes and periods should be defined once in scene data and reused.

## Lessons from the supplied script input

The provided Film 2 script combines working title/logline, a story spine, scene blocks, a VO read-through, tagline alternatives, cut-down options, production notes and a claims-to-check list. Preserve that useful separation. Resolve its unchosen agent name and integration/logo approvals, remove its malformed duplicate sign-off fragment, and do not carry its table of speculative features into the final voiceover.

Have the user approve the final chosen wording and unresolved claims, not every mechanical rendering decision. Keep one approval record in the project. When reviews are enabled, finish the approved-script readthrough and muted-viewing coverage check before generating speech; a late wording change costs both credits and retiming.

## Bad vs. Good examples

- **Buyer language vs. implementation jargon**
  - **Bad:** *"Routes payloads to a frontier model using deterministic tokenization so providers don't train models on your corpus."*
  - **Good:** *"Use the best AI on your team's files — without exposing private details or training the AI on your data."*
- **Narrating UI clicks vs. buyer benefit**
  - **Bad:** *"She clicks the dropdown and picks the tool she wants."*
  - **Good:** *"Works inside the same tools your team already uses."*
- **Physical causality**
  - **Bad:** *"She drags the file over to upload, then sees the sensitive fields inside."* (Impossible to read inside a closed file while dragging.)
  - **Good:** *"She drags the file to upload. But there's a problem. Inside are private client details."*
- **Spoken order matching UI choreography**
  - **Bad:** Naming *"App A, App B, or App C"* right before dropping a file onto App A (forces a pointless tab switch back).
  - **Good:** Naming *"App B, App C, or App A"* so the final active tab is already the drop target.
- **Act 2 turn & continuous pivot**
  - **Bad:** Chopped fragments (*"The tool needs the work." / "Not the data."*) followed by an abrupt new screen with no contrast word and a silent unvoiced comparison card.
  - **Good:** One continuous pivot sentence → explicit contrast (*"Instead, she drops it into..."*) paired with a musical lift → every screen actively voiced.
