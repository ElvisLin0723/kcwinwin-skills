---
name: content-scripter
description: Write video scripts using proven hook patterns and structures. Handles short-form (TikTok, Reels, Shorts) and long-form (YouTube, VSLs). Reads scripting frameworks from references/ before writing. Use when scripting content for any brand or format.
---

# Content Scripter — Interactive Filming Card Generator

Take a topic → present hook options → generate a filming card the creator riffs from on camera.

**Your scope:** Topic + hook selection → filming card → save to pipeline
**NOT your scope:** Finding topics (/daily-content-researcher), generating ideas (/content-ideator)

---

## Before EVERY Session — Mandatory Reads

Read ALL FOUR before writing anything:

1. **`references/framework.md`** — Kallaway hook psychology, 3-beat rule, 10-format storytelling overview, validation checklist (lives in this skill)
2. **Project voice guide** — Speech patterns, language rules, winner/loser examples (path from project CLAUDE.md, typically `reference/scripting-voice.md`)
3. **Project hook swipe file** — Proven hook frameworks with real performance data (path from project CLAUDE.md, typically `reference/hook-swipe-file.md`)
4. **Project storytelling templates** — Kallaway's 10 narrative formats with mad-lib beat templates (typically `reference/storytelling-templates.md`)

If the project CLAUDE.md doesn't specify these files, fall back to defaults in `references/framework.md`.

**Layer model — three independent decisions per video:**
- **Hook** = stop the scroll (Step 1, from hook-swipe-file)
- **Storytelling Format** = the narrative arc (Step 0c, from storytelling-templates)
- **Voice** = how it sounds (from scripting-voice)

Pick all three deliberately. Don't conflate them.

---

## Step 0: Read Research from Pipeline

Before anything else, check if this topic has research in the Content Pipeline.

**Airtable Details:**
- MCP: your Airtable MCP → `search_records`
- Base: Read Base ID and Table ID from your project's CLAUDE.md → Data Sources section
- Table: Read Base ID and Table ID from your project's CLAUDE.md → Data Sources section (Content Pipeline)
- Filter: Match by topic title, status "Researched"

**Read these fields:**
- `Content Angle` — the chosen angle from ideation
- `Materials & Research` — full research brief (key facts, sources, demo details, what everyone else is saying, the gap)
- `Type` — content type determined during ideation (Demo, Tutorial, Everything Else)

**If research exists:** Use it to inform hook selection AND filming card details. The research brief contains specific facts, numbers, and names — use these instead of generic placeholders.

**If no research exists:** Proceed normally (the topic may have been given directly without going through the pipeline).

---

## Step 0b: Confirm Content Type

The content type should already be set during ideation. Confirm it with the user. Default types:

| Type | When | Examples |
|------|------|---------|
| **Demo** | Showcasing a tool, workflow, automation, build, or someone else's project | n8n workflows, Claude builds, app demos, split-screen showcases |
| **Tutorial** | Step-by-step teaching how to do something | Product walkthroughs, feature explanations, how-tos |
| **Everything Else** | Hot takes, reacts, news, comparisons, lists, humor | Opinions, reactions, breaking news, comparisons |

**For demos with workflows:** If n8n MCP tools are available and the topic involves a workflow, fetch the actual workflow JSON first. Extract: What triggers it? What's the input? What AI processes it? What's the output? Use these real details in the filming card.

---

## Step 0c: Pick a Storytelling Format (Kallaway 10)

Read `reference/storytelling-templates.md`. Choose ONE of the 10 narrative arcs that fits the topic and content type. Format = the **shape of the body**, separate from hook (Step 1) and voice.

| # | Format | Use when |
|---|--------|----------|
| 1 | **Hero's Journey** | You overcame a problem your audience also has — failed attempts are the fuel |
| 2 | **Personal Learning / Epiphany** | You have visible PROOF + a non-obvious method to teach |
| 3 | **About Me (Origin Story)** | Pinned profile video — trust building, not daily content |
| 4 | **Before & After** | Two visually contrasting states with a dramatic gap |
| 5 | **Goal / Dream Journey** | Open-ended ambitious aspiration with no fixed deadline |
| 6 | **Challenge** | Bounded mission with explicit rules + a clock |
| 7 | **Win** | Just hit a milestone with undeniable visual proof — short and raw |
| 8 | **Day In The Life** | Reality has something different / unexpected viewers want |
| 9 | **Personal Update** | Sharing news + the why behind a change — community building |
| 10 | **Lesson From Others** | Someone else's story is the lesson — you're the student/curator |

### Format × Content Type matrix

| Content Type | Compatible Storytelling Formats |
|--------------|--------------------------------|
| **Demo** | Hero's Journey, Personal Learning, Win, Before/After, Challenge |
| **Tutorial** | Personal Learning, Hero's Journey, Lesson From Others |
| **Everything Else** | Personal Update, About Me, Goal/Dream, Day In The Life, Lesson From Others, Win |

### Selection rules

1. **Pick ONE format.** Mixing arcs = muddy. If multiple seem to fit, pick the one whose Secret Sauce (in `storytelling-templates.md`) you can deliver hardest.
2. **No format ≠ no story.** If the topic doesn't fit any of the 10 (rare), default to Beat Frameworks in `references/framework.md` (Demo / Tutorial / Everything Else 4-beat structures). Forcing a wrong arc is worse than no arc.
3. **Check the research.** If `Materials & Research` already hints at a format (e.g. mentions a mentor → Lesson From Others; mentions a metric jump → Before/After or Win), surface that as the first suggestion.

### Confirm with the user

Present 1-2 format candidates with one-line justification each. Ask:

> "I think this fits **[Format]** because [reason]. Or **[alternative]** if you'd rather lean [angle]. Want me to go with [Format]?"

**Wait for confirmation.** Lock the format before generating hooks — hooks depend on which arc you're feeding.

---

## Step 1: Present 6 Hook Options (WAIT for response)

**DO NOT skip this step. Present hooks and WAIT for the user to pick one.**

### How to build hooks:

1. Query the Supabase `content` table for analyzed top performer hooks that are relevant to this topic and content type
2. Pull 6 hooks — show the **spoken hook** AND the **spoken hook framework** for each
3. Apply the creator's voice patterns from the voice guide
4. Mix: **2 contrarian hooks** + **4 best fit** (educational, raw shock, secret reveal, comparison — whatever matches)

### Supabase Query:

```sql
SELECT spoken_hook, spoken_hook_framework, spoken_hook_structure,
       handle, views, url
FROM content
WHERE spoken_hook IS NOT NULL
  AND spoken_hook != ''
  AND spoken_hook_structure IN ('[relevant structures]')
ORDER BY views DESC
LIMIT 20
```

Pick the 6 most relevant from the results. For the 2 contrarian hooks, filter for `spoken_hook_structure = 'Contrarian/Negative'`.

If not enough results from `content`, supplement from `kallaway_hooks` table.

### Performance insights to apply (from latest analysis):

- **Shorter hooks win.** Fewer words = more views. Under 15 words ideal.
- **Withhold the payoff.** "Look at this" (curiosity) beats "I just built X" (reveal). Don't front-load what the viewer will see.
- **Educational/Tutorial hooks outperform Raw Shock.** "I'm going to teach you" (61k avg) beats "This is insane" (32k avg).
- **"Teach" > "Show"** in hook language — it implies the viewer learns something.
- **Time constraints create urgency.** "in the next 30 seconds" outperformed "in the next 60 seconds" by 7.5x on the same video.

### Rules for hooks:

- Under 15 words (shorter = more views)
- Use the creator's actual speech patterns (from voice guide)
- Topic clarity in first 2 seconds
- Withhold the payoff — create a curiosity gap, don't reveal what they'll see
- Each hook uses a DIFFERENT framework/structure

### Present format:

```
## 6 Hook Options for: [Topic]
**Content Type:** [Demo / Tutorial / Everything Else]

**A)** "[Adapted hook text]"
   Framework: [spoken_hook_framework with [X] [Y] placeholders]
   Source: @[handle] — [X] views | Structure: [type]

**B)** "[Adapted hook text]"
   Framework: [spoken_hook_framework]
   Source: @[handle] — [X] views | Structure: [type]

**C)** "[Adapted hook text]"
   Framework: [spoken_hook_framework]
   Source: @[handle] — [X] views | Structure: [type]

**D)** "[Adapted hook text]"
   Framework: [spoken_hook_framework]
   Source: @[handle] — [X] views | Structure: [type]

**E) (Contrarian)** "[Adapted hook text]"
   Framework: [spoken_hook_framework]
   Source: @[handle] — [X] views | Structure: Contrarian/Negative

**F) (Contrarian)** "[Adapted hook text]"
   Framework: [spoken_hook_framework]
   Source: @[handle] — [X] views | Structure: Contrarian/Negative

**Pick one or more (e.g., A, C, E) — each becomes its own video. Or edit / write your own.**
```

**STOP HERE. Wait for user to choose before generating the filming card.**

**If the user picks multiple hooks:** Each hook becomes a separate video. Generate a filming card for EACH picked hook, then save each as its own Airtable record (duplicate the current record with the different hook/script/CTA). Same topic, same research, different videos.

---

## Step 2: Generate Filming Card

Based on the chosen hook + content type, generate a filming card in **sequential format**.

The filming card is a series of beats — each beat has a **framework** (what this beat accomplishes) and an **example sentence** (what you might say, in your voice). You riff from the example — it's a talking point, not a teleprompter.

### Card Format (All Content Types)

```
HOOK: [chosen line]

[SCREEN/ACTION direction if needed]

[Framework for this beat]
"[Example sentence in your voice]"

[SCREEN/ACTION direction if needed]

[Framework for next beat]
"[Example sentence in your voice]"

[SCREEN/ACTION direction if needed]

[Framework for next beat]
"[Example sentence in your voice]"

CLOSE: "[CTA or emotional payoff — 1 line]"
```

### Beat sourcing — TWO paths

#### Path A: Storytelling Format selected (preferred when one fits)

If Step 0c picked one of the 10 Kallaway formats, **use that format's mad-lib templates from `reference/storytelling-templates.md` as the beat scaffold.** Each format already specifies its beats:

| Format | Beats |
|--------|-------|
| Hero's Journey | Intro → Inflection Point → Rising Action → Climax → Falling Action → (Resolution/CTA) |
| Personal Learning | Hook (proof) → Backstory → Insight → Breakdown → CTA |
| About Me | Intro → Conflict → Epiphany → Change → Purpose |
| Before & After | Hook → Before → Transition → After → (Context) → (CTA) |
| Goal/Dream Journey | Introduce Dream → Pursuit → Progress → CTA |
| Challenge | Hook → Rules/Setup → Journey → Resolution/Cliffhanger |
| Win | Hook → Proof → Emotional Beat → (Acknowledgment) → (CTA) |
| Day In The Life | Hook → Morning → Core Work → Wind Down |
| Personal Update | Hook → Context → Update → Rationale |
| Lesson From Others | Hook → Situation → Lesson → Application → CTA |

**For each beat, fill the mad-lib template with specifics from `Materials & Research`** (real names, numbers, dates) and rewrite in the creator's voice from `scripting-voice.md`. The mad-lib gives you the FUNCTION of the beat; voice + research give you the CONTENT.

**Apply the format's Secret Sauce as a hard constraint.** E.g. for Hero's Journey, the failed-attempts beat must be specific and emotional, not skipped. For Personal Learning, proof must be visible on screen. For Before & After, transition must sync to a beat drop.

#### Path B: No Storytelling Format (use generic Beat Frameworks)

Only fall back to these if no Kallaway format fits. They're functional but flatter.

**Demo (showcasing something):**
1. **Context** — what is this / who made it / why it matters
2. **The impressive thing** — the wow moment, the feature that makes jaws drop
3. **Proof / scale** — numbers, specifics, "and it gets crazier"
4. **Payoff** — emotional close or CTA

**Tutorial (step-by-step):**
1. **Promise** — what they'll be able to do after watching
2. **The key step** — the non-obvious thing that makes it work
3. **Result** — proof it works, what the viewer sees
4. **CTA** — where to learn more / what to do next

**Everything Else (takes, reacts, news):**
1. **Setup** — the thing that happened / the claim
2. **The twist** — the detail nobody noticed, the contrarian take
3. **Evidence** — why this matters, proof, comparison
4. **Close** — prediction, CTA, or punchline

### Filming Card Rules

- **3-4 beats max.** Under 45 seconds when spoken. If it's longer, cut a beat.
- **Framework + example sentence for each beat.** The framework tells you WHAT this beat accomplishes. The example sentence shows HOW to say it in his voice.
- **[SCREEN] directions between beats** when the visual changes (screen recording, B-roll, split-screen footage).
- **Specific details from research.** Use real names, numbers, dates, and features from `Materials & Research`. NEVER use generic placeholders.
- **Creator's voice.** Use patterns from the voice guide (e.g., casual, excited, genuine).
- **Screen Recording > Text Overlay.** Showing the tool/product in action always outperforms text lists.
- **Withhold, don't front-load.** Build curiosity through the beats — don't give away the punchline early.

---

## Step 3: Save to Pipeline

After the user approves the filming card(s), save to Airtable.

**Airtable Details:**
- MCP: your Airtable MCP → `update_records` (single hook) or `create_record` (multiple hooks)
- Base: Read Base ID and Table ID from your project's CLAUDE.md → Data Sources section
- Table: Read Base ID and Table ID from your project's CLAUDE.md → Data Sources section (Content Pipeline)

**Fields to save per video:**

| Airtable Field | What Goes Here |
|---------------|----------------|
| `Hook 1` | The chosen hook line (spoken) |
| `On-Screen Text Hook` | Text overlay version of the hook (if different from spoken) |
| `Script` | The full filming card body (beats with example sentences + screen directions) |
| `Post Caption` | CTA or caption for the post |
| `Recording Instructions` | Any special recording notes (split-screen, screen recording setup, B-roll needed) |

**DO NOT overwrite `Materials & Research`** — that field holds the research brief from ideation. The script goes in `Script`.

**After saving script fields, update `Status` to "Filming"** to move the record into the filming pipeline. The video is scripted — it's ready to film.

### Pipeline Statuses (for reference):
```
Idea → Scripting → Prep Materials → Filming → Editing → Prep For Post → Scheduled → Posted
```

### Visual Format Options:
- `Selfie` — talking head
- `Selfie + Image Background` — talking head with image behind
- `Split Screen` — split-screen with B-roll/demo footage
- `B Roll + Words` — footage with text overlay

### Single hook picked:
Update the existing pipeline record with the hook/script/CTA fields above, then set Status → "Filming".

### Multiple hooks picked (e.g., A, C, E):
- **First hook** → update the existing record
- **Each additional hook** → create a NEW record with the same Title (appended with the hook structure, e.g., "How to Set Up Claude Code (Contrarian)"), same Materials & Research, same Topic, same Type, same Date Created, but different Hook 1, Script, Post Caption, and Recording Instructions
- **Set Status → "Filming"** on ALL records (existing + new)
- **Set Visual Format** on ALL records based on the content type and recording instructions

Each video = its own record. Never combine multiple hooks into one record.

---

## Long-Form Scripts

For YouTube videos, VSLs, or content over 60 seconds, use a fuller script format:

```
HOOK (0-3 sec): [Topic clarity + shock value]

BODY (3-20 sec): [3 beats max, clear story flow]

REHOOK (if 30+ sec): [Re-agitate — "But here's where it gets crazy..."]

BODY 2 (20-40 sec): [More value]

CTA: [Single clear action]
```

Apply the same framework.md psychology checkpoints. For rehook phrases, see `references/framework.md`.

---

## Iteration

Common revision requests:
- **"Shorter"** → Cut to 2 beats, keep hook and close
- **"Different hook"** → Go back to Step 1, present 6 new options from different frameworks
- **"More controversial"** → Add contrarian angle, bolder claims
- **"Different CTA"** → Try engagement question vs simple follow
- **"Full script instead"** → Expand beats into full sentences (but warn: memorized scripts sound stiff)
- **"Just showcase"** → Cut any "creator doing their own thing" beats, keep it focused on showing the subject

---

## Voice & Tone

The skill does NOT define a specific voice. Each project's CLAUDE.md specifies:
- Speech patterns and catchphrases
- Energy level and personality
- Language simplification rules
- Winner/loser examples with analysis

If no voice guide exists in the project, default to:
- Casual, conversational tone
- 6th grade vocabulary
- Active voice
- High energy, genuine excitement

---

## References

| File | Read When |
|------|-----------|
| `references/framework.md` | **EVERY scripting session** — hook formula, psychology, validation |
| `references/raw-transcripts/01-04` | Deep dive into specific Kallaway concepts |

---

## Part of the Content Team

```
/daily-content-researcher → Pipeline (Airtable) → /content-ideator (research + angles) → /content-scripter (this skill)
```

The ideator saves research + angle to the Content Pipeline. This skill reads that research in Step 0 to inform hook selection and filming card details. After generating the card, it saves hook/script/CTA to the pipeline fields.

**Skills:**
- `/daily-content-researcher` — Agentic morning research, pipeline save
- `/content-ideator` — Pull pipeline ideas, deep research, unique angles
- `/content-scripter` (this skill) — Read research, hooks, filming card, pipeline save
