# Studio: guiding AI towards work that matters

Approved source for the Studio case study, as rewritten on 30 November and refined to 1 December 2026. The page lives in `src/app/work/ai-studio/page.tsx`. It is hidden from Home and Work (`unlisted`) until Mithun decides. (`studio-handover.md` keeps the original copy, which was handed to the staff designer.)

**The core idea (Mithun, 1 Dec): guided AI.** The pieces take AI out of an open chat and put it behind a workflow. A prompt with a keyword such as "API" triggers the matching skill, which leads you into what is achievable and to an output, instead of chatting with an agent hoping it understands. Studio is the home for builders: what they make is managed here, so context lives with the artifact and not the chat, and the output is the hero.

Scope, in his words: Studio was a shared project with a staff designer, in a single repository. He designed the workspaces, the API workbench and tester, and AIPDLC, and explored a concept for making prototypes by chat, which stayed a concept. Everything else was the other designer's. Do not count his parts, do not add status tags, and credit the other designer only as "a staff designer".

**The figures are speculation** (his word): "PRD in 3 min, was 3 days" and "API in 1 day, was 1 week". Always shown as "we expect" / "expected". Never call them measured.

## Hero

**Headline:** Studio: guiding AI towards work that matters.

**Standfirst:** Studio is part of Wibey, Walmart's internal AI platform, where builders make things with AI. I designed the layers that guide it: workspaces, the API workbench and tester, and AIPDLC (the AI Product Development Lifecycle), and explored a concept for making prototypes by chat.

**Role:** Senior UX Designer, co-lead. **Client:** Walmart Global Tech. **Year:** 2026–Present. **Discipline:** AI platform · Product design · Design in code. **Platform:** Web. **Craft:** UX · UI.

**Why it mattered:** AI works better when it's guided. / An open chat leaves people hoping the AI understands. Each piece adds a layer that guides it to what's achievable, and to an output.

**What we built:** A home for what builders make, inside Wibey. / Anything a builder makes lives and is managed here, with its context, so it doesn't stay in the chat. The output is the hero.

**What I did:** I co-designed Studio with a staff designer. / We worked as a pair, in a single repository. I designed the workspaces, the API workbench and tester, and AIPDLC. I also explored a concept for creating prototypes by chat, which stayed a concept.

**Hero images (stack of three):** the scored PRD from AIPDLC (front), the API workbench, and a shared workspace. These are the pieces Mithun designed.

**Metrics strip:** PRD in 3 min (expected, was 3 days). API in 1 day (expected, was 1 week).

## First, what is Wibey?

Wibey is Walmart's internal AI platform for builders. They use it for everyday work, such as designing REST API endpoints, summarising release notes or refining an onboarding workflow. They can also build capabilities for their teams, which I call artifacts.

## Who can build with AI?

Anyone. With AI, you no longer need to write code to build something that works, and Studio walks you through it in conversation.

One persona card, as the hero: **Builders**: with AI, anyone can build, with or without code. Engineers, designers and product managers all can. Personas state broad requirements, never the solution (Mithun, 1 Dec): the requirement drives what we build. Top needs: turn an idea into something that works; trust what the AI produces; reuse what already exists, not start again; keep their context, so they never explain it twice. It broke because an open-ended chat did not gather the details a useful artifact needs, and they had to explain the context again each time.

## Why couldn't builders use real data?

Guided AI needs real data to work on. But real data sources and APIs stay behind Wibey's protection layer, and the market tools builders used could only work on mock data.

**Before Studio:** Work was hard to take into production or share, and teams built similar things separately. **With Studio:** Work moves towards production inside Wibey's protection layer, and existing work is easy to find and reuse.

## The hard part (band, before AIPDLC)

**Breaking away from buttons was the hard part.** / I first built guided flows with buttons. Studio is conversation-led: a prompt triggers the right skill, which leads you to what's achievable and to an output. (A band, not a recording. His early button-led exploration video is optional and can be added later.)

## AIPDLC: What if your sources wrote the first draft?

Written as a pitch in AIPDLC, API and Workspaces: the heading is a question, the text answers it. The Concept is a plain statement, since it did not ship. Layout (after the Design research finding block): text on the left, a dot diagram on the right, the page's two-card system, a one-line "we expect" note, then the clips.

They can. AIPDLC, the AI Product Development Lifecycle, reads your sources directly, Jira, Confluence, Slack and more, and gives you workable insight, not abstraction.

From it you create a product requirements document (PRD), a design, a spec or Jira tickets, each with enough context for whoever works on it.

Diagram (three dots in, AIPDLC, four out): Jira, Confluence and Slack in. A PRD, a design, a spec and tickets out.

**Any AI chat:** A general AI chat gives you abstraction from whatever you paste in. It doesn't know your sources or Walmart's guidelines, and tomorrow you explain it all again.

**AIPDLC:** AIPDLC reads your sources directly, follows Walmart's guidelines and scores the draft. Then it keeps the PRD as context, so you never explain it twice.

**Note:** The result? We expect a PRD in 3 minutes, down from 3 days.

**My call:** workable insight with enough context for whoever picks it up, not a summary.

Clips: 1. Point it at your data (three linked sources, two in Jira and one in Confluence, with the signals from each). 2. It tells you what's missing (a problem, a hypothesis and a solution, a few quick questions, a scored draft). 3. Then it keeps going (a design, Jira tickets and a dependency map, all from the same context). The approval flow is deliberately not shown: the third clip is cropped to the documents, with the chat panel cut off.

## API: What if you could just ask for an API?

You can. Chat with Wibey, and it checks the API Catalog for what already exists before it builds anything. Then the contract takes shape beside the chat, and you run it on the same screen.

AI can write your endpoints, simplify a complex one, find and fix an issue, write the spec, and run test cases whose results help you decide. It keeps only the controls agentic workflows need.

Diagram: Chat → AI → API, with AI lit. "An API, powered by AI."

**Any AI chat:** A general AI chat writes a spec from nothing. It doesn't know which APIs already exist, and you copy the spec elsewhere to review and test it.

**The API workbench:** The workbench checks the catalog first, so nobody rebuilds what exists. Then it holds the contract as structure beside the chat, and runs it on the same screen.

**Note:** The result? We expect a first API contract in 1 day, down from 1 week.

**My call:** only the controls an agentic workflow needs, and conversation does the rest.

Clips: 1. Ask, and it checks what already exists (ask for an API in chat; before it creates anything, Wibey scans the API Catalog and lists similar APIs to clone or use as a reference, or offers to start from scratch). 2. The contract beside the chat, and a way to run it (the chat on the left and the API on the right, ready to save or send for review; run an endpoint from the same screen). Link: the full tool is in API Lifecycle.

## Workspaces: Where does the context go when the chat ends?

Into the workspace. Everything a builder makes, and the chats that made it, in one folder.

Teams organise, share and track their work in one place.

Diagram: one dashed Workspace boundary holding agents, MCPs, skills, APIs, prototypes, AIPDLC items, chats and people (equal clusters, one colour, no counts). "Everything a builder makes, and the chats that made it, in one workspace."

**Without a workspace:** Without one, the context stays in the chat and the work it made is somewhere else. Every time you come back, you explain it again.

**A workspace:** With one, the work and its chats stay together. Pick up where you left off, and share it with a team.

**My call:** the output is the hero, so the context lives with the artifact and not in the chat.

Clips: 1. Everything in one place (a builder's own workspace holds their artifacts, filtered by type, with their chat sessions beside them; Recents and Shared with me gather work from every workspace). 2. A workspace, its people and its work. 3. Find anything across workspaces.

## Concept: Describe it in chat, and get a prototype built to Living Design

A designer describes the screens they need in chat, and Wibey builds them in stages from Living Design, Walmart's design system, checking each one against it as it is made, not afterwards.

The aim was to give designers the right skills and agents to build with any tool, so a prototype starts on the design system instead of being corrected afterwards.

Two clips from the research page ("Watch it build", "Check it against Living Design"). Note under the clips: It stayed a concept because of priorities, and the data in it is fictional. How the research led to it is in Discovery user research.

## The coded prototype (band)

For Studio, the design delivery was a coded prototype. / Built over several iterations in Cursor and VS Code, it became a shared source of truth for key decisions.

## What I learned

1. **Guide the AI.** Don't make people chat their way to what they need.
2. **Start from the conversation, not the buttons.** Moving from a traditional GUI to conversation design took time.

## Close

When everyone can build, the workflow around what they build matters most. / This is a glimpse of the work, not all of it. Some detail is confidential. I can talk through the decisions and what changed in an interview. Get in touch.

## Summary view

A four-step scroll story, registered so the "Case study | Summary" switch shows on Studio. The concept is left to the full case study. Opening: the page's own standfirst, with the scored PRD from AIPDLC. Steps: **Why it mattered** (AI works better when it's guided; an open chat leaves people hoping; each piece adds a layer that guides it to what's achievable and to an output; a connected row, AI → A guiding layer → Work that matters, with the middle dot lit), **The hard part** (breaking away from buttons; the API chat clip, a prompt in conversation leading to the result), **What I designed** (AIPDLC reads Jira, Confluence and Slack directly; the API workbench checks the catalog first; the AIPDLC clip), **Where it lives** (a workspace keeps the context with the work; the workspace clip, a person's own workspace with its artifacts and chat sessions). Results: "We expect a PRD in 3 minutes and a first API contract in 1 day." These are estimates, not measured times; a shared project with a staff designer. Figures: 3 min (was 3 days), 1 day (was 1 week).

## Still open

- Optional: his early button-led exploration video, as a clip under "The hard part".

The Work page line (`src/content/work-page.ts`) now reads: "I design AI products, such as Studio, where builders make things with AI."
