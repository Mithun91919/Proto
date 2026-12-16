import type { Metadata } from "next";
import { NoteCard } from "@/components/design-system/NoteCard";
import { caseStudyRobots } from "@/content/seo";
import { AlternatingTextMedia } from "@/components/design-system/AlternatingTextMedia";
import { ClipFigure } from "@/components/design-system/ClipFigure";
import { BeforeAfterModel } from "@/components/design-system/BeforeAfterModel";
import { Reveal } from "@/components/Reveal";
import { PullStatement } from "@/components/design-system/PullStatement";
import { ConfidentialNote } from "@/components/design-system/ConfidentialNote";
import { ProofStrip } from "@/components/design-system/ProofStrip";
import { ReframeBlock } from "@/components/design-system/ReframeBlock";
import { EditorialNumberedRows } from "@/components/design-system/EditorialNumberedRow";
import { ArchetypeSection } from "@/components/design-system/ArchetypeSection";
import type { Archetype } from "@/components/design-system/ArchetypeFigure";
import {
  CaseStudyChapter,
  CaseStudyColumn,
  CaseStudyFigure,
  CaseStudySection,
  CaseStudyShell,
} from "@/components/design-system/CaseStudy";
import { getProject } from "@/content/projects";
import { StoreSupportSummary } from "./summary";

/**
 * Store associate app — Walmart Global Tech, on the locked case-study template.
 *
 * Prose from `projects/fixit/web/fixit-web.md` (the path `projects.ts`
 * points at). Three things the draft predates, all read off the shipped
 * screens rather than invented: the taxonomy has five top-level groups,
 * asset-tag scanning is a first-class entry point, and the work-order
 * surface carries notes, photos, escalation and rating.
 *
 * The spine is the product's own argument, in four beats: one app for
 * anything that breaks; on a phone rather than the manager's desktop;
 * fix it yourself before raising a ticket; and a tracked loop after. The
 * four screen recordings carry those beats as S12 feature rows.
 *
 * The draft predates the post-launch figures. The outcome strip carries the
 * three the owner supplied: closing time, tickets raised, and the
 * do-it-yourself fixes created. The 40% of tickets an associate could have
 * cleared (the discovery finding) is a different number and stays footnoted
 * as a description of the tickets before the redesign.
 */

export const metadata: Metadata = {
  title: "Store associate app — try the fix first, raise a ticket only if it fails",
  description:
    "Redesigning frontline support so store associates can fix an issue themselves instead of raising a ticket — facilities and technology, on a phone, across a ~580K-device footprint.",  robots: caseStudyRobots,
};


/**
 * The two people on either end of a report. Drawn from what the page already
 * says about each: the friction is the problem as it was, the wants are what
 * the flow was built to give them. No invented name or biography.
 */
const ARCHETYPES: Archetype[] = [
  {
    name: "Store associate",
    side: "Finds it",
    behaviour: "Finds the fault on the floor, mid-shift, and has to fix it or report it from where they stand.",
    story: {
      as: "a store associate on the floor, mid-shift",
      want: "to keep the equipment working, and raise the right ticket when I can’t",
      soThat: "I don’t have to find a manager and a desktop to report a fault",
    },
    wants: [
      "Keep all the equipment in working order.",
      "Raise the right ticket, with enough information in it.",
      "Acknowledge the fix once it is done.",
    ],
    friction: [
      "Reporting meant finding a manager and a desktop.",
      "Little troubleshooting guidance, and search returned a list with no next step.",
    ],
  },
  {
    name: "Support desk",
    side: "Receives it",
    behaviour: "Receives what associates raise, and sends a technician to deal with it.",
    story: {
      as: "someone on the support desk",
      want: "reports that arrive with the detail, the location and what was already tried",
      soThat: "technicians go only where a technician is needed",
    },
    wants: [
      "Reports that arrive with the detail, the location and what was already tried.",
      "Technicians sent only where a technician is needed.",
    ],
    friction: [
      "Reports written from memory, minutes or hours after the fault.",
      "Around two in five tickets were something the associate could have cleared.",
    ],
  },
];

const CHAPTERS = [
  { id: "mobile", label: "On the floor" },
  { id: "who", label: "Who it is for" },
  { id: "report", label: "What the data said" },
  { id: "fixit", label: "Fix it first" },
  { id: "loop", label: "The loop" },
  { id: "system", label: "The migration" },
  { id: "outcomes", label: "What changed" },
  { id: "learned", label: "What I learned" },
];

export default function StoreSupportPage() {
  const onward = getProject("bb-daily");

  return (
    <CaseStudyShell
      closingNote={<ConfidentialNote />}
      slug="store-support"
      summary={{
        title: "Store associate app",
        standfirst:
          "I designed the app where store associates report and fix faults from the floor, with the fix coming before the ticket. Tickets now close in 1 day instead of 3, and 40% fewer are raised.",
        body: <StoreSupportSummary />,
        ownOpener: true,
      }}
      evidenceMetricsLabel="The impact"
      evidence={[
        {
          label: "Why it mattered",
          lead: (
            <>
              Reporting a fault meant finding{" "}
              <span className="ds-accent-text">a manager and a desktop</span>.
            </>
          ),
          detail:
            "An associate who found a cooler failing could not report it from the floor. There was little help with fixing it, search gave a plain list with no next step, and the form came before anyone had tried the obvious fix.",
        },
        {
          label: "What we built",
          lead: (
            <>
              One app for the building and <span className="ds-accent-text">the technology inside it</span>.
            </>
          ),
          detail:
            "We built one app covering the building and the technology inside it, for associates looking after ~580K devices and for the central support teams who receive their tickets.",
        },
        {
          label: "What I did",
          lead: (
            <>
              I put guided resolution <span className="ds-accent-text">before the ticket form</span>.
            </>
          ),
          detail:
            "I rebuilt the list of issue types by having associates sort problems into groups, made the fix step one of two when reporting, and let associates track, add to and escalate their work orders.",
        },
      ]}
      chapters={CHAPTERS}
      hero={{
        headline: (
          <>
            Store associate app:{" "}
            <span style={{ color: "var(--ds-mint)" }}>try the fix first</span>, raise a ticket only if it fails.
          </>
        ),
        meta: [
          { label: "Role", value: "UX Designer" },
          { label: "Client", value: "Walmart Global Tech" },
          { label: "Year", value: "2020–2021" },
          { label: "Discipline", value: "Frontline operations" },
        ],
        // height was 1389 here against a 2188px file — stale since the
        // composite was rebuilt taller, so the reserved box was the wrong
        // shape until the image loaded.
        src: "/work/store-support/hero-composite.png",
        width: 2400,
        height: 2188,
        standfirst:
          "A cooler, a forklift, a handheld, the network — reported and fixed mid-shift, on the floor. Built for the people who find the fault, for new starters still learning their way around, and for the support desks receiving what they send.",
        alt: "Three screens from the app: the home screen with refrigeration alarms, the work-order calendar and submitted issues; the submit-an-issue screen with its five categories; and the refrigeration alarms list.",
        figureNote: "Confidential internal work. Data and some product names have been replaced.\nScreens as shipped, built on Walmart’s Living Design system.",
      }}
      next={
        onward
          ? { href: `/work/${onward.slug}`, number: onward.number, label: onward.label, title: onward.title }
          : { href: "/work", number: "—", label: "All work", title: "See the rest of the work." }
      }
    >
      {/* Beat two: the surface change that makes the rest possible. */}
      <div id="mobile" className="mt-14 md:mt-20">
        <ReframeBlock
          bleed
          mark="distribute"
          eyebrow="The reframe"
          heading="Support used to start at the manager’s desk"
          body="Raising an issue meant finding a manager and finding a computer — so the person who discovered the problem was rarely the person who reported it. Detail was lost in the retelling, and the report waited for someone to be free. Putting support on a phone puts it in the hands of whoever is standing in front of the broken thing, at the moment they find it."
        />
      </div>

      <CaseStudyColumn>
        <CaseStudySection id="who" boundary={false} className="pt-16 md:pt-20">
          <ArchetypeSection
            heading="One person finds the fault. Another receives the report."
            intro="An associate finds and fixes what breaks on the floor. The support desk receives what they cannot fix."
            archetypes={ARCHETYPES}
            variant="cards"
          />
        </CaseStudySection>

        <CaseStudySection id="report">
          <CaseStudyChapter
            eyebrow="What the data said"
            heading="Two in five tickets did not need a technician"
            body={[
              "I sat with store associates and managers and went through the ticket record with them. Around 40% of what was raised could have been resolved by the person who raised it* — a setting, a reset, a step someone already knew if they had been told it.",
              "Every one of those became a technician visit the company paid for. And because reporting ran on a desktop, away from the fault, people documented less: a report written from memory, minutes or hours after the thing was seen.",
              "So the product offers a fix before it offers a form. Tapping Fix it on an alarm opens the steps to clear it, and a ticket exists only if those steps do not work.",
            ]}
            footnote="* Reviewed with store and support teams during discovery. It describes the tickets that existed before the redesign, not an effect of it."
          />
        </CaseStudySection>

        <CaseStudySection id="fixit">
          <CaseStudyChapter
            layout="flow"
            eyebrow="The submit flow"
            heading="A ticket is the fallback, not the first move"
            body={[
              "The cheaper project was to fix the form: make it quicker, put it on the phone, route it better. The product owner wanted that, and I argued against it.",
              "A faster form still sends a technician for two in five faults that never needed one. How long the form took was never the problem. The problem was that the form was the only thing an associate could do.",
              "So I put the fix first. An associate tries it while standing in front of the fault, and raises a ticket only if it does not work — which makes tickets rarer, and the ones that arrive better.",
            ]}
          />
          {/* No rule and no label: the diagram is this paragraph's own
              evidence, not a separate beat, and the cards already say Before
              and After. Both together made one thought read as two sections. */}
          <CaseStudyFigure>
            <BeforeAfterModel
              before={{
                heading: "Every issue became a ticket",
                body: "Find a manager, find a desktop, describe the fault from memory, and wait for someone to be sent. Nothing else was on offer, whether or not the fix was something the associate could have done.",
                steps: {
                  label: "Before: an issue, then a ticket, then waiting, with no end the associate could reach",
                  items: [
                    { label: "Issue", done: true, icon: "warning" },
                    { label: "Raise a ticket", done: true, icon: "work" },
                    { label: "Wait", end: true, icon: "wait" },
                  ],
                },
              }}
              after={{
                heading: "The ticket became the fallback, not the starting point",
                body: "The steps to clear it come first, and answering yes ends the journey. A ticket is raised only where they did not hold — and it carries the failed attempt with it.",
                steps: {
                  label: "After: an issue, the steps to fix it, and back to work",
                  items: [
                    { label: "Issue", done: true, icon: "warning" },
                    { label: "Fix it", done: true, icon: "build" },
                    { label: "Back to work", flagged: true, icon: "test" },
                  ],
                },
              }}
            />
          </CaseStudyFigure>
        </CaseStudySection>
      </CaseStudyColumn>

      {/* S12 · the two halves of self-service. Portrait shape so each phone
          clip takes only the width it needs and the text keeps the
          flexible column. */}
      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-8 mt-14 md:mt-16">
        <AlternatingTextMedia
          numbered
          mediaShape="portrait"
          align="start"
          rows={[
            {
              eyebrow: "Fix it",
              title: "The alarm carries its own way out",
              body:
                "An associate opens the refrigeration alarm and the next control is Fix it, not Report. It answers with the steps to clear that alarm, in photographs where the repair is physical, so the associate matches a picture to the case in front of them. The steps also work as a first check that they are equipped to do it. Where they cannot clear it, the work order is raised automatically and the technician is already dispatched.",
              media: (
                <ClipFigure
                  variant="beside"
                  mp4="/work/store-support/refrigeration-alarms.mp4"
                  poster="/work/store-support/refrigeration-alarms-poster.jpg"
                  width={716}
                  height={1432}
                  alt="A refrigeration alarm opening into photographic troubleshooting steps showing the case and its temperature display, then into a dispatched work order showing the assigned technician."
                  caption="The alarm, the Fix it steps, and — where they cannot clear it — a work order raised with the technician already dispatched."
                />
              ),
            },
            {
              eyebrow: "Step 2 of 2",
              title: "The ticket only exists if the fix did not hold",
              body:
                "Where an associate starts from scratch, the same order applies: say what happened, get the resolution, and answer one question: did that resolve your issue? Yes ends it. No opens step two, which collects photographs and contacts and carries the failed attempt with it, so the technician arrives knowing what has been tried. The five starting categories came from card sorts I ran with associates, grouping problems by where they occur, not by which team receives them.",
              media: (
                <ClipFigure
                  variant="beside"
                  mp4="/work/store-support/submit-resolution.mp4"
                  poster="/work/store-support/submit-resolution-poster.jpg"
                  width={704}
                  height={1432}
                  alt="The submit flow: a problem-details form giving way to a Resolution step labelled 1 of 2 with numbered instructions and the question “Did the above resolve your issue?”, then Step 2 of 2 collecting photographs and contact details."
                  caption="Step 1 is the fix. Step 2 is the ticket, and only if the fix did not hold."
                />
              ),
            },
          ]}
        />
      </div>

      <CaseStudyColumn>
        <CaseStudySection id="loop" boundary={false} className="pt-16 md:pt-20">
          <CaseStudyChapter
            layout="flow"
            eyebrow="The loop"
            heading="And when it does need a person, the associate keeps hold of it"
            body={[
              "Self-service only earns trust if the fallback is good. I built everything after the ticket so the person who raised it can still see it, add to it and chase it.",
              "The same applies to what travels with the report. I moved location down to aisle level, so a technician is sent somewhere they can walk to instead of a store number, and nobody has to ring back to ask where.",
            ]}
          />
        </CaseStudySection>
      </CaseStudyColumn>

      <div className="mx-auto w-full max-w-[85rem] px-5 md:px-8 mt-10 md:mt-12">
        <AlternatingTextMedia
          numbered
          startIndex={2}
          mediaShape="portrait"
          align="start"
          rows={[
            {
              eyebrow: "Track and escalate",
              title: "A work order you can follow, add to and chase",
              body:
                "A raised issue becomes a work order carrying its trade, equipment, problem code and status. For an alarm the system raises it automatically, with priority and affected units attached. The associate can see it scheduled and who is coming, and add photographs and notes. When a repair does not hold they have three routes out: recall the technician, escalate through the help desk, or call facilities. None opens a second ticket that loses the first one\u2019s history.",
              media: (
                <ClipFigure
                  variant="beside"
                  mp4="/work/store-support/work-orders.mp4"
                  poster="/work/store-support/work-orders-poster.jpg"
                  width={704}
                  height={1432}
                  alt="A work order opened from the list — trade, equipment, problem code, and status — then notes added with attached photographs, and an escalate screen offering to recall the technician, escalate through the help desk, or call facilities."
                  caption="Tracking a work order, adding photographs to it, and the routes out when a repair does not hold."
                />
              ),
            },
            {
              eyebrow: "Rate and close",
              title: "Feedback that asks more than how many stars",
              body:
                "Scheduled work is laid out by day, so an associate can see what is coming to the store rather than only what they personally raised. After resolution, feedback moved past a star rating to ask whether the work was actually complete and to specification, with room for comments — so the support teams find out whether a repair actually worked, not just that someone closed it.",
              media: (
                <ClipFigure
                  variant="beside"
                  mp4="/work/store-support/rate-work-orders.mp4"
                  poster="/work/store-support/rate-work-orders-poster.jpg"
                  width={704}
                  height={1432}
                  alt="The work-order calendar showing scheduled jobs by day, then the rating screen — stars, a yes/no question on whether the work was complete to specification, and a comments field."
                  caption="Scheduled work by day, and feedback that asks more than a star rating."
                />
              ),
            },
          ]}
        />
      </div>

      <CaseStudyColumn>
        {/* In the column, not a `.ds-pull` band. The bleed treatment is the
            page's loudest, and it belongs to the reframe and the closing
            statement; giving a design-system migration the same weight put a
            supporting point at the volume of the argument. */}
        <CaseStudySection id="system" boundary={false} className="pt-16 md:pt-20">
          <CaseStudyChapter
            layout="stacked"
            eyebrow="The migration"
            heading="Migrating inside the redesign, instead of owing it afterwards"
            body={[
              "The product ran on a third-party UI library while the organisation was introducing its own enterprise design system.",
              "Rather than treat the redesign and the migration as two projects, I rebuilt the areas I touched on Living Design — so the app looked and worked like the other apps associates already used, built on parts that were more accessible, with the migration done now and not left for later.",
            ]}
          />
          <CaseStudyFigure>
            <NoteCard
              label="The system"
              heading="Living Design is Walmart's design system"
              body="One library across the company's products, so a component fixed once is fixed everywhere and an associate meets the same controls in every tool they open. Rebuilding on it is why this work outlived the redesign."
              mark="LD"
            />
          </CaseStudyFigure>
        </CaseStudySection>

        <CaseStudySection id="outcomes" boundary={false} className="pt-16 md:pt-20">
          <CaseStudyChapter
            layout="stacked"
            eyebrow="What changed"
            heading="From “which form?” to “what happened?”"
            body={[
              "The question the product asks first is different. An associate who finds a cooler failing no longer goes looking for a manager, or a desktop, or the words to describe from memory something they are standing in front of. They say what happened and get the steps back, and where those work nobody is dispatched at all.",
              "Every store associate has the app, and they are still using it on the floor.",
              "Tickets that took three days to close now close in one, and fewer are raised in the first place. Where there were no do-it-yourself fixes, there are now 40.",
            ]}
          />
          <CaseStudyFigure>
            <ProofStrip
              items={[
                { from: "3 days", value: "1 day", label: "to close a ticket", glyph: "time" },
                { value: "40%", label: "fewer tickets raised", glyph: "decrease" },
                { from: "0", value: "40", label: "do-it-yourself fixes created", glyph: "increase" },
              ]}
            />
          </CaseStudyFigure>
        </CaseStudySection>

        <CaseStudySection id="learned">
          <Reveal>
            <div className="[&>h2]:max-w-[26ch]">
              <p className="eyebrow">Reflection</p>
              <h2 className="display-title display-section mt-3 text-[var(--ink)]">What I learned</h2>
            </div>
          </Reveal>
          <div className="mt-6">
            <Reveal delay={80}>
              <EditorialNumberedRows
                rows={[
                  {
                    glyph: "modules",
                    title: "Organise by what the person saw, not who fixes it",
                    detail:
                      "The old app mirrored how support teams were organised. Card sorting with associates regrouped issues into four starting points they recognised.",
                  },
                  {
                    glyph: "decrease",
                    title: "One extra step can remove a ticket",
                    detail:
                      "The guided checks add a screen, yet 40% fewer tickets were raised. The step pays for itself across the service, not on the screen.",
                  },
                  {
                    glyph: "people",
                    title: "Test with people who don’t know the workarounds",
                    detail:
                      "Most feedback came from experienced associates who already knew the internal terms. Next time I’d bring in first-day associates before the decision tree is fixed.",
                  },
                ]}
              />
            </Reveal>
          </div>
        </CaseStudySection>
      </CaseStudyColumn>

      <div className="mt-16 md:mt-20">
        <Reveal>
          <PullStatement eyebrow="What I believe now" mark="exchange">
            Sometimes the most useful thing a product can do is help someone avoid entering the support system at
            all.
          </PullStatement>
        </Reveal>
      </div>
    </CaseStudyShell>
  );
}
