# App UI parity

Use this when an app appears. The viewer must recognise it before reading the demo data. The bundled builders preserve the reference films' app structure; do not replace them with generic cards. **Always verify current real-world UI before coding** (from official screenshots, browser inspection, or user recordings — never guess stale layouts like wireframe upload boxes or outdated version strings). Current UI may differ from older films; preserve the specific current variant consistently. For app tier or model selectors inside demos, prefer clean **evergreen labels** (e.g. `Auto`, `Pro`) unless a specific version is the point of the story.

## Shared rules

Use SF Pro for macOS, Outlook, OneDrive, Excel and captions; Slack uses local Lato 400/700/900. The source mixed Liberation/Noto/Inter fallbacks; the starter uses local SF Pro for document type too to avoid machine-dependent metrics. Keep app brand colours and semantic success/amber/error colours inside their UI. The cinematic world uses warm black and one orange; do not recolour real apps orange.

Real logo assets are in `video/assets/logos/`. `LOGO` maps keys to these local SVGs. Origins: [SVGL](https://svgl.app/) for brand logos; [Simple Icons](https://simpleicons.org/) for QuickBooks, Xero and Sage. Reuse their actual geometry and retain proportion. Do not draw a pseudo-Slack mark, use coloured squares as app-rail icons, or substitute emoji for official marks. Logos are branding cues, not proof an integration exists.

Small UI icons use inline SVG with explicit viewBox, dimensions, stroke width and colour. `CHEV`, `THIN_CHEV`, `SRCH`, `MAILI`, `PLUS`, `REFRESH`, `CK`, `LOCK`, `SCHEV`, `CRUMB`, `SUNRISE`, `FOLD`, `PDFI`, `FILEI`, and `MBI` are bundled. Use `THIN_CHEV` (thin `1.5px`-stroke SVG, vertically dead-centered in an `inline-flex; align-items: center` row) for dropdowns and model pickers — never chunky downward triangles or misaligned Unicode `▾`. Preserve source attribution comments (Fluent/Lucide). `REFRESH` rotates about its SVG box centre; tab padding must not change its pivot. Round line caps are needed for .01-long bullet/smiley paths. Avoid Unicode search/refresh/lock/check symbols: system font fallback changed shape, alignment and weight across machines.

All data is authored, fictional and consistent. Use reserved `.example` emails. A document filename, period, file size and sender must agree in inbox preview, reading pane, attachment, renamed file, folder row, tracker and activity log. Do not procedurally generate random amounts that contradict the visible balance summary.

## macOS

`mac(parent,title,width,height,innerHTML,bar=true,dark=false)` returns `.mw`, a clipped rounded window with neutral multi-layer shadows. **Pass `dark=true` (`.mw.dark`) for dark windows** (e.g. dark macOS Chrome or dark custom workspaces) so the default white `.mw` background never leaks as a 1px white anti-aliased border/fringe around rounded edges. With `bar=true`, it adds a 46px title bar and real-sized red/yellow/green traffic lights. With `bar=false`, the inner app supplies its own chrome. Do not accidentally add two bars.

`menuBar(parent,{app,date,time})` builds the 38px menu strip: Apple mark, active app, File/Edit/View/Window/Help, battery, Wi-Fi, Spotlight, Control Centre, date and clock. Keep it on the shot rather than a moving camera to prevent drifting/cropping. Use readable dates such as "Mon 2 Nov". Time and date changes must agree with the story; write explicit before/after states in per hooks.

`notif(parent,icon,title,bodyHTML)` creates a macOS notification: 720px wide, large app icon, title, "now", preview. A long subject may need width ~840 and matched type; avoid isolated last words wrapping onto their own line. Use Outlook/Slack notification sounds only when that notification is visible. Notifications land with the standard entrance; avoid a huge first-frame horizontal jump.

`cursor(parent)` is the legacy plain pointer helper. Prefer the bundled `pcur(parent,{label})`, the glassy slack-dot/Codex arrow with deterministic curved movement, press and ripple. Omit the label for human work or use the actor’s name; label agent work "Dot" (or the current product name). It should lead an action, land its actual tip on the control, and click only after arriving. Depth changes the projected position. Place with `xPercent:0,yPercent:0`; default `place` centres it. Do not teleport/fade in an unrelated pointer for each click. Use slow, mild inOut moves and a small press scale, ≥.9 of its rest size.

`pcur().show(t,x,y).go(t,x,y,d).click(t,gain).hide(t)` schedules a cursor. Call `show` before `go`; coordinates refer to its parent. A nonzero click gain already emits one sound, so do not add another `cue()`. `pos(t)` provides the actual curved path for a carried card. `ptIn(node,root)` measures a control's laid-out centre when there are no intervening transforms; place the cursor in that same root or account for projection.

## Interaction state and hierarchy

- Each human spreadsheet, tab-switch or UI click requires a visible cursor arriving at and clicking that control; each agent change uses the labelled agent cursor. **Never emit a click sound on a tab switch or control without a visible cursor clicking it.** Automatic state changes without a visible actor obscure the product's contribution.
- **Drag/drop physical continuity and strict state ordering:** Bring dragged files + cursor in **from offscreen** (e.g. bottom-right) — never pop them into existence mid-screen. Anchor the dragged file pill cleanly **above-right** of the cursor tip (and omit the cursor name label during tight drag scenes) so the cursor/label never overlaps the dragged filename or content. If the drag is cancelled, pull the file back offscreen first. Every drop target (both third-party apps like ChatGPT's dark `Add anything` overlay and custom workspaces) needs a realistic drag-over state. Start a custom workspace **empty before drop**: never pre-populate sidebar results before the file lands! Strict order: empty target → offscreen drag-in → drag-over UI → drop → attachment/sidebar populates → click Send → message posts → reviewer buttons appear → human approves.
- **Window vs tab close logic:** To close an entire multi-tab browser window, move the cursor to the **red window traffic-light close button** — never click one tab's `×` and collapse all open tabs.
- Persist completed steps across days. Append new steps in a single coherent work panel, with a seekable queued/running indicator that becomes a check. Do not reset the first step or scatter duplicate pills around the email.
- Keep status/breadcrumb indicators readable and consistently anchored. Any pill or label sitting on a divider or connector line must be **mathematically dead-centered on that line** (verify at full resolution). Ban raw HTML/Tailwind uppercase badge pills and dashed wireframe boxes; use native macOS surfaces or visual metaphors instead. Use `morph(node,first,[[time,nextText],...])` for text transitions.
- Keep attachment cards on their own line. New arrivals are unread until visibly opened. Selected row and reading pane agree.
- Connector geometry ends at tile edges and stays behind opaque cards even during their emphasis scale. Pair records on their own tile's side; use an aligned list rather than crisscrossed card lines.
- In audit logs, align actor/action/time/result columns and give each visible record a concrete meaning. Plain unexplained marks or a beautiful but unintelligible comparison do not demonstrate trust.

## Outlook on the web, light theme

`outlook(parent,w,h,{rows=[],sel=-1,read=null,title})` returns a window with a blue suite/search bar, File/Home/View/Help ribbon, app rail, folder nav, Focused/Other list, and optional reading pane. `sel` is the zero-based selected row. A row is:

```js
['EX', 'Example Co', 'Documents', 'The statement is attached.', '9:12 AM', 1]
// initials, sender, subject, preview, date/time, unread flag
```

Supply actual fictional rows in the scene. The sender/subject/preview must match the reading pane. Use unread weights, blue selection, aligned circular avatars and realistic list spacing. Nav contains Inbox/Drafts/Sent Items/Deleted Items/Archive/Clients. Keep the unread count coherent with the shown rows or explicitly model offscreen mail.

Default columns with a reading pane are `52px 230px 520px 1fr`; without one, `52px 230px 1fr`. If hiding `.nav` with `display:none`, set `body.style.gridTemplateColumns` to the remaining **three** columns simultaneously. Otherwise the list/reading pane shift into the wrong slots.

Compose windows use the same suite/ribbon and `.cmp`: action row with blue split Send control/Discard/draft status; To/Cc rows with recipient chips; subject; body. Reuse `PLANE`, `CHEV`, `.btn-send`, `.chip`, `.hl` and CSS, as in this pattern:

```js
const compose = mac(parent,'',1300,820,
  `<div class="ol" style="height:100%;grid-template-rows:48px 40px 1fr">
    ${olTop('Outlook',['File','Home','View','Help','*Message','Insert','Format text','Options'])}
    <div class="cmp">
      <div class="act"><span class="btn-send">${PLANE}Send<i></i>${CHEV}</span><span class="ghostb">Discard</span></div>
      <div class="fld"><span class="k kb">To</span><span class="chip">Contact &lt;contact@example.example&gt;</span></div>
      <div class="subj">Example Co · Documents</div>
      <div class="txt"><span class="typed"></span></div>
    </div>
  </div>`,false);
```

A saved draft is not a sent message. If the feature requires a human to send, leave Send untouched and show "Saved as a draft. Your team hits Send." Bind deadline text with no-break spaces where it must wrap as one readable unit. Do not let zooms slice through Send, draft status, addresses or the important body sentence.

## OneDrive web

`onedrive(parent,w,h,files=[],lead='',crumb=['My files','Clients','Example Co'],here='Documents')` returns a real-looking white suite/search bar, left nav, breadcrumbs, command row and four-column file list. File rows:

```js
['p','Example_statement.pdf','Just now','Agent','218 KB']
['f','Receipts','Nov 2','You']
// p=PDF, f=folder; explicit file size is preferred
```

`odRow(row,extraAttributes='')` returns a row as HTML. A newly filed lead row should open its height while clipped with `overflow:hidden`; keep its filename hidden until the flying chip covers it, then reveal the exact same filename at touchdown. Do not crossfade two misregistered names.

For narrow windows, change both `.hdr` and `.f` grids to fit the available columns. Hide the unused cells and use `minmax(0,1fr)` with `text-overflow:ellipsis;white-space:nowrap;min-width:0`. Preserve toolbar height with `visibility:hidden` if hiding it would shift rows. Never leave clipped slivers of text or a name column too narrow to read.

## Slack, light theme

`slackWin(parent,{workspace='Your firm',channel='client-preparation',prompt,colleague='Reviewer',agent='Agent',agentAvatar,note})` returns the full 1600×920 reference layout: plum header/rail/sidebar, white channel pane, Messages/Add canvas tabs, list, composer and thread. "Light" refers to the white messages area; do not make the entire app a dark chat panel.

Keep the workspace fictional. Use "You" for the user and an approved fictional colleague. A private channel has a monochrome lock occupying the same width as the public channel `#`. The composer placeholder says `Message <lock>client-preparation`, not "Ask AI". Match Lato, 48px avatars, mention chips, AGENT badge, timestamps and native-looking send controls.

Useful selectors: `.typed`, `.ph`, `.caret`, `.send`, `.posted`, `.rep`, `.thread`, `.spin`, `.step`. Collapse `.posted` with height 0 until sent so it takes no room; measure its full height before collapsing. Animate the opening height with mild inOut. Do not type over the placeholder or leave a half-cleared caret on the send frame. Keep caret width from wrapping alone (the CSS includes a negative right margin).

Thread updates must agree with the visible app action. Searching Outlook, reading a file, and drafting should occur while those panels are active. Use an independent wrapper for loading/idle motion so per hooks do not overwrite a GSAP entrance.

## Excel for Mac

`xlWin(parent,w,h,rows,{title,columns=DOCCOLS,colW,rn0=1})` returns `{m,cells,trs}`. Rows are `[client,[stateSpec,...]]`; pass one state per document column. `colW` includes the client column followed by every state column. The table also has a 46px row-number column. Fit the sum within the intended viewport or deliberately scroll it.

The window has grey Mac title/traffic lights/Excel icon, Home/Insert/Draw/Page Layout/Formulas/Data/Review/View tabs, formula bar with name box and fx, lettered column headers, numbered rows, grid borders and green active-cell outline. Do not substitute a generic dashboard table. Formula-bar content must agree with the selected cell. `cellTo()` updates a state on its spoken word.

The default four columns are accounting examples. Pass `columns` and matching widths for another product. A 100-client zoom-out is an illustrative scenario; counters, coloured cells, readiness totals and pending counts must reconcile (e.g. 94 ready + 6 pending =100).

## Document page and masks

`doc(parent,data)` takes `{co,h,m:[],per,rows:[[label,amount]],currency:'USD'}`; `pdfWin(parent,filename,data)` wraps it in a Preview-like window. No global DOCS registry remains. Documents include "Fictional demonstration data" automatically; add it to every page of custom multi-page views and phone-photo reproductions too.

Maintain visible summary arithmetic and period continuity. A missing-page claim requires a printed Page X of Y and the exact missing page. A month mismatch must show the wrong period clearly. A balance carry-over check must show the same amount in both places. Captions and annotation pills must not overlap headings/table rules or clip descenders. Tilt a page only while moving; inspect the held page at 4K.

## Bad vs. Good examples

- **Current real-world UI & evergreen selector labels**
  - **Bad:** Guessing a generic wireframe upload box for a third-party app, showing stale/internal version strings, or using a chunky misaligned `▾` dropdown arrow.
  - **Good:** Matching the real current app UI and drag-over overlay from actual screenshots, using evergreen selector labels (e.g. `Auto`, `Pro`), official `svgl.app` SVGs, and `THIN_CHEV` dead-centered in `inline-flex; align-items: center`.
- **Dark window borders**
  - **Bad:** Wrapping a dark app window in default `mac()` (`.mw` white background leaks as a 1px white rounded-corner border).
  - **Good:** Passing `dark=true` to `mac()` (`.mw.dark`) so outer shell and inner chrome share dark edges.
- **Cursor, label & dragged-pill geometry**
  - **Bad:** Playing click SFX on tab switches with no cursor on screen, or placing a cursor name tag right over the dragged filename.
  - **Good:** Moving `pcur()` onto each control before every click sound; anchoring the dragged file pill cleanly above-right of the cursor tip (and omitting the cursor name label during tight drags).
- **Empty-before-drop & window close logic**
  - **Bad:** Showing a workspace sidebar already populated with results before the file is dropped, or clicking a single browser tab's `×` to close a multi-tab window.
  - **Good:** Starting the workspace empty → native drag-over UI → sidebar populates only after drop; clicking the red window traffic light to close the whole multi-tab window.
- **Divider/connector alignment**
  - **Bad:** A status label visually sitting off-center above or below its connector line.
  - **Good:** Mathematically centered on the line's exact y-coordinate (or replaced by a clean motion metaphor), verified on a full-resolution still.
