# Front Page, 1873–1877

**The Panic of 1873 and the Death of Reconstruction: How Economic Crisis Redirected Northern Attention**

An educational web game for APUSH. You are the editor of a fictional Northern newspaper, *The Northern Ledger*. Over eight editions (spring 1873 to spring 1877), you choose which real stories make a limited front page. After each edition, a "What Actually Happened" screen covers the real events, how government responded, several perspectives, and a short primary source. However you play, history ends the same way, with the Compromise of 1877. The ending screen explains why.

Play time: about 10–15 minutes.

## Running it

- **Locally:** double-click `index.html`. No server, no install, no build step.
- **GitHub Pages:** push these files to a repo, then go to Settings → Pages and deploy from the branch root.
- **Netlify / itch.io:** upload the folder (or a zip of it) as a static HTML site. `index.html` is the entry point.
- **Retiehe (热铁盒) Host:** deploys automatically. See *Deploying to Retiehe* below.
- **Offline:** everything works offline. Google Fonts are optional; without internet the game falls back to Georgia/Times.

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell; loads the CSS and the two scripts |
| `style.css` | 1870s newspaper look (CSS-only paper texture, columns, blackletter masthead), responsive layout, print styles |
| `data.js` | **All historical content**: rounds, story cards, "What Actually Happened" text, perspectives, quotes, ending, and sources |
| `game.js` | Game logic: screens, choosing stories, and meter math. You shouldn't need to touch it to revise the history |
| `citations.html` | Works Cited page (Chicago style), built from `citations` in `data.js` and linked from the title and final screens |
| `rth-host.json` | Retiehe deploy settings: which site to upload to (`site`) and which folder (`outdir`) |
| `.github/workflows/deploy.yml` | GitHub Action that deploys to Retiehe on every push |

## Editing the history (`data.js`)

Everything lives in `window.GAME_DATA`. Wrap text in `*asterisks*` to italicize it (case names, book titles).

```js
rounds: [
  {
    id: "r1",
    title: "Cracks Before the Crash",
    dates: "Spring – Summer 1873",
    slots: 3,                       // front-page stories allowed this edition
    slotNote: "...",                // optional: notice shown when slots shrink
    briefing: ["paragraph", "..."],
    deskNote: "...",
    cards: [
      {
        id: "colfax",
        kind: "south",              // south | courts | economy | labor | politics | press | nation
        headline: "MASSACRE AT COLFAX, LOUISIANA",
        body: "2–3 sentences of fact.",
        effects: { circulation: 1, awareness: 12, fatigue: 6 }
      }
    ],
    drift: { circulation: 0, awareness: -2, fatigue: 2, note: "Forces beyond your desk..." },
    happened: {
      paragraphs: ["..."],
      response:     [{ label: "Congress", text: "..." }],
      perspectives: [{ who: "Freedpeople", text: "..." }],
      argument: { type: "Complexity", text: "..." },   // ties the round to the LEQ argument
      sources: [{ quote: "...", cite: "...", context: "..." }]
    }
  }
]
```

Also in `data.js`: `intro` (title screen, meter help, glossary), `epilogue` (the July 1877 Great Railroad Strike), `ending` (thesis, causation, complexity, could/couldn't change, timeline, discussion questions), `citations` (the Works Cited page; each entry has `cite`, `use`, and an optional `url`), and `profiles` (the end-of-game editor types).

## Deploying to Retiehe

This follows Retiehe's auto-deploy guide (docs.retiehe.com/host/auto-deploy.html). The two files below are the ones Retiehe's setup tool (`deno -Ar https://host.retiehe.com/cli init`) generates:

- `.github/workflows/deploy.yml` runs Retiehe's `rthsoftware/host-auto-deploy` action on **every push to any branch**.
- `rth-host.json` tells it to upload the repo root (`"outdir": "."`) to the site `samuelorock.xyz`. Files and folders starting with a dot (like `.github`) are not uploaded.
- The action needs a repository secret named `RTH_API_KEY` (Settings → Secrets and variables → Actions) containing your Retiehe API key.

To deploy by hand from your own computer instead (requires Deno 2.8+ and `RTH_API_KEY` set in your environment or a `.env` file that you do **not** commit):

```bash
deno -Ar https://host.retiehe.com/cli deploy
```

## How the meters work (`game.js` → `RULES`)

- The **first story picked is the lead** and counts 1.5×.
- **Southern stories** (`kind` = `south` or `courts`) raise Awareness, but the gain shrinks as **Reader Fatigue** rises. They also cost some circulation at high fatigue.
- Circulation gains shrink as the paper nears its ceiling.
- If you print no Southern story, fatigue drops a little.
- Each round's **drift** applies no matter what you choose. These are the structural forces (the depression, elections, scandal). The awareness drift grows each year, so even a crusading editor watches public attention fade by 1877.

## Design argument (LEQ "analysis" points)

- **Causation:** The panic and depression moved Northern attention to money and jobs, helped Democrats win the House in 1874, and made Republican leaders see intervention as a political liability (Mississippi, 1875).
- **Complexity:** The retreat began before the panic (Liberal Republicans and the Amnesty Act in 1872; Colfax and *Slaughterhouse* in April 1873). Scandal, Northern racism (Pike's *The Prostrate State*), the Supreme Court (*Cruikshank*), and Southern paramilitary violence all mattered. Heather Cox Richardson's argument that Northerners came to equate Black Southerners' demands with labor's is included. Perspectives cover freedpeople, Northern workers, Republicans, and Democrats/Redeemers.

## Fact-check notes

All quotations are short excerpts from public-domain documents. Before turning this in, check these against the full text, since a few circulate with small wording differences:

- **Grant / Pierrepont, 1875:** "The whole public are tired out with these annual, autumnal outbreaks in the South…" Some versions omit the comma after "annual."
- **Douglass, 1876 RNC:** the "letter of your law… shot-gun" passage. Punctuation and "shot-gun"/"shotgun" vary by transcription (Frederick Douglass Papers Project).
- **Hayes inaugural:** "he serves his party best who serves the country best" (American Presidency Project text; some sources print "his country").
- **Sheridan telegram, Jan. 1875:** the exact date (around Jan. 5) and wording, from newspaper reprints.
- **Hayes diary, Aug. 5, 1877:** Ohio History Connection / Hayes Presidential Library edition.
- **Douglass, *Life and Times*:** "married to a corpse," from the Freedman's Bank chapter.
- **Grant, Fifth Annual Message (Dec. 1, 1873):** the "general panic now prevailing" sentence.

Figures intentionally kept general where sources disagree: Colfax deaths ("about sixty to more than one hundred and fifty"), Vicksburg ("dozens"), Great Railroad Strike deaths ("by most estimates, about 100").
