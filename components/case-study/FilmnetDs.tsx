import type { ReactNode } from "react";
import { asset } from "@/lib/asset";
import { IconArrowNarrowRight, IconArrowsExchange, IconBolt, IconLayoutGrid, IconTrendingUp } from "@tabler/icons-react";
import { A, Card, Flow } from "./parts";

const IMG = "/assets/projects/filmnet-ds";

export const FILMNET_DS_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "problem", label: "01 Problem" },
  { id: "approach", label: "02 Approach" },
  { id: "color", label: "03 Color" },
  { id: "type", label: "04 Type" },
  { id: "icons", label: "05 Icons" },
  { id: "buttons", label: "06 Buttons" },
  { id: "inputs", label: "07 Inputs" },
  { id: "grid", label: "08 Grid & radius" },
  { id: "native", label: "09 Native apps" },
  { id: "rollout", label: "10 Rollout" },
  { id: "impact", label: "11 Impact" },
  { id: "reflection", label: "12 Reflection" },
];

// The Secondary scale (50 → 900), copied from the Filmnet Figma file. Primary and the semantic colors
// are shown on their own boards. The marked steps are the tokens the components use.
const SCALES: { name: string; note: string; steps: string[]; marked: number[] }[] = [
  {
    name: "Secondary",
    note: "Visual variety, support actions",
    steps: ["ffffff", "d9efef", "b0dede", "009393", "008484", "007a7a", "006e6e", "005858", "004242", "000000"],
    marked: [3, 5],
  },
];
const LABELS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"];

// WCAG contrast of white text on each main token, measured (not the labels in the old file)
const CONTRAST: [string, string, number, string][] = [
  ["Primary 500", "a8233c", 7.07, "AAA"],
  ["Primary 300", "d32b4e", 4.97, "AA"],
  ["Error", "e11d48", 4.7, "AA"],
  ["Secondary 500", "007a7a", 5.17, "AA"],
  ["Secondary 300", "009393", 3.75, "Large text only"],
  ["Warn", "ff8904", 2.38, "Needs dark text"],
  ["Success", "22c55e", 2.28, "Needs dark text"],
];

function Fig({ src, alt, w, h, caption }: { src: string; alt: string; w: number; h: number; caption?: ReactNode }) {
  return (
    <figure className="fig">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={asset(`${IMG}/${src}`)} alt={alt} width={w} height={h} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

type BoardImage = { src: string; alt: string; w: number; h: number; caption: string };

/**
 * Text beside a title, then two pictures from the design system file, whole and uncut. Side by side
 * they share the width by their proportions, so both are equally tall; `stack` puts wide ones under
 * each other. Together a pair takes about half a screen. Clicking a picture opens it full size.
 */
function Pair({ title, images, stack, children }: { title: string; images: BoardImage[]; stack?: boolean; children: ReactNode }) {
  return (
    <div className="cmp-block">
      <div className="cmp-text">
        <h3>{title}</h3>
        <ul className="dots">{children}</ul>
      </div>
      <div className={stack ? "ds-pair stack" : "ds-pair"}>
        {images.map(({ src, alt, w, h, caption }) => {
          const url = asset(`${IMG}/${src}.webp`);
          return (
            <figure className="fig" key={src} style={stack ? undefined : { flexGrow: w / h }}>
              <a href={url} target="_blank" rel="noreferrer" aria-label={`${caption}: open full size`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={alt} width={w} height={h} loading="lazy" />
              </a>
              <figcaption>{caption}</figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

export function FilmnetDsContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flow-wrap wrap">
      {/* INTRO */}
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>Filmnet</span>
          <span>Design System</span>
          <span className="ship">Shipped</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          Building Filmnet&apos;s first <A>design system</A>
        </h1>
        <div className="copy">
          <p>
            After a redesign two to three years earlier, Filmnet had no shared design system on any platform. Colors,
            icons and components drifted from page to page and from platform to platform.
          </p>
          <p>
            I designed the system from zero, starting with the desktop web app. It became the{" "}
            <b>single source of truth</b> for developers and designers, and later grew to mobile, TV, iOS and Android.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>Role</dt>
            <dd>Product Designer, sole designer of the system</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>Front-end developers and the product team</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>About 1 month</dd>
          </div>
        </dl>
        <figure className="hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`${IMG}/cover-v2.webp`)}
            alt="Filmnet design system: Persian type weights, colour scales, primary buttons and icons"
            width={1600}
            height={1200}
          />
        </figure>
      </section>

      <Flow />

      <Card
        id="problem"
        no="01"
        label="The problem"
        title={<>One brand, <A>many versions</A></>}
        intro="Every platform and many pages had their own colors, icons and buttons, so Filmnet never felt like one product. On desktop, where pages changed constantly, every update meant making the same decisions again."
      >
        <div className="qs">
          <div className="q">
            <span className="label">Consistency</span>
            <h3>Why does each page look different?</h3>
            <p>
              Without shared tokens, the same action could have a different color, icon or size on every screen.
            </p>
          </div>
          <div className="q">
            <span className="label">Handoff</span>
            <h3>What should developers build from?</h3>
            <p>
              There was no <b>single source of truth</b>, so specs were explained again for every page.
            </p>
          </div>
          <div className="q">
            <span className="label">Speed</span>
            <h3>Where does a new page start?</h3>
            <p>Product designers had no shared foundations for new pages or redesigns.</p>
          </div>
        </div>
        <div className="stats">
          <div className="stat">
            <div className="n">0</div>
            <div className="l">Shared design systems before this project</div>
          </div>
          <div className="stat">
            <div className="n">
              ~1<i> mo</i>
            </div>
            <div className="l">To design the web system</div>
          </div>
          <div className="stat">
            <div className="n">5</div>
            <div className="l">Platforms it grew to: desktop, mobile web, TV, iOS, Android</div>
          </div>
        </div>
      </Card>

      <Flow />

      <Card
        id="approach"
        no="02"
        label="Approach"
        title={<>Start where change <A>is constant</A></>}
        intro="We began with desktop web, the platform updated most often, so the system paid off right away. Then we extended it platform by platform."
      >
        <ol className="path" aria-label="Order the system was rolled out to platforms">
          {["Desktop web", "Mobile web", "TV", "iOS & Android"].map((step, i) => (
            <li key={step} className={i === 0 ? "on" : undefined}>
              {i > 0 && <IconArrowNarrowRight className="step-arrow" stroke={1.75} aria-hidden />}
              <span className="chip">{step}</span>
            </li>
          ))}
        </ol>
        <p className="note">This case study focuses on the web foundations; the same system was later expanded to the other platforms.</p>
      </Card>

      <Flow />

      <Card
        id="color"
        no="03"
        label="Foundations · Color"
        mine
        title={<>Scales, not <A>single swatches</A></>}
        intro={
          <>
            Each color is a <b>50–900 scale</b>. Components use two main tokens per color: <b>300</b> on light
            surfaces and <b>500</b> on dark ones, each with an <b>8% transparent</b> tint for soft backgrounds.
          </>
        }
      >
        <Pair
          title="Primary and semantic"
          stack
          images={[
            { src: "boards/color-primary", alt: "Primary color: light and dark tokens, solid and transparent, and the full red scale with HEX and RGB values", w: 3200, h: 1086, caption: "Primary" },
            { src: "boards/color-semantic", alt: "Semantic colors: error, success and warn with their scales, HEX and RGB values", w: 3200, h: 1446, caption: "Error, success and warn" },
          ]}
        >
          <li>Primary is for <b>play buttons</b> and key actions.</li>
          <li>Semantic colors show <b>system state</b>.</li>
        </Pair>

        <h3 className="sub-h">Secondary color</h3>
        <div className="palette">
          {SCALES.map((s) => (
            <div className="pal-row" key={s.name}>
              <div className="pal-name">
                <b>{s.name}</b>
                <span>{s.note}</span>
              </div>
              <div className="scale">
                {s.steps.map((hex, i) => (
                  <div
                    key={i}
                    className={`sw ${s.marked.includes(i) ? "main" : ""} ${i < 3 ? "lt" : ""}`}
                    style={{ background: `#${hex}` }}
                    title={`${s.name} ${LABELS[i]} · #${hex}`}
                  >
                    <span>{LABELS[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="sub-h">Measured contrast</h3>
        <p className="sub-p">
          White text on each main token, checked against <b>WCAG 2.2</b>.
        </p>
        <div className="contrast" role="table" aria-label="Contrast of white text on each main color">
          {CONTRAST.map(([name, hex, ratio, level]) => (
            <div className="c-row" role="row" key={name}>
              <span role="cell" className="c-chip" style={{ background: `#${hex}` }}>
                Aa
              </span>
              <span role="cell" className="c-name">
                {name}
              </span>
              <span role="cell" className="c-ratio">
                {ratio.toFixed(2)}:1
              </span>
              <span role="cell" className={`c-level ${ratio >= 4.5 ? "ok" : ratio >= 3 ? "mid" : "low"}`}>
                {level}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Flow />

      <Card
        id="type"
        no="04"
        label="Foundations · Typography"
        mine
        title={<>A Persian-first <A>type scale</A></>}
        intro={
          <>
            The system uses <b>Dana FaNum</b>, a Persian typeface with Persian numerals, in six weights. Text is
            organized by role, not by size, so a designer picks &quot;Headline 2&quot; instead of guessing a number.
          </>
        }
      >
        <div className="two" style={{ marginTop: 26 }}>
          <div>
            <h3>Five roles</h3>
            <ul className="dots">
              <li>
                <b>Headline</b> H1–H6, 28 to 14 px
              </li>
              <li>
                <b>Subtitle</b>, <b>Body</b>, <b>Button</b> and <b>Caption</b>, each with fixed sizes and weights
              </li>
            </ul>
          </div>
          <div>
            <h3>Built for three breakpoints</h3>
            <ul className="dots">
              <li>Every role is defined for desktop (1024+), tablet (768+) and mobile (320+).</li>
              <li>
                Designed <b>right-to-left</b> from the start, not mirrored from an English layout.
              </li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: 40 }}>
          <Pair
            title="Weights and headline scale"
            stack
            images={[
              { src: "type-weights", alt: "Dana FaNum in six weights, Regular 400 to Ultra Bold 900", w: 1800, h: 271, caption: "Six weights" },
              { src: "type-scale", alt: "Headline scale, H1 to H6, with sizes and weights", w: 1800, h: 1080, caption: "Headline scale on desktop" },
            ]}
          >
            <li>Six weights of <b>Dana FaNum</b>.</li>
            <li>Headlines H1 to H6 on desktop.</li>
          </Pair>
        </div>
      </Card>

      <Flow />

      <Card
        id="icons"
        no="05"
        label="Icons"
        mine
        title={<>One icon set, <A>two weights</A></>}
        intro={
          <>
            The old product mixed icons from different sets. The new set pairs an <b>outline</b> and a{" "}
            <b>filled</b> version of every icon, grouped by category: device, audio, video, shop and more. Outline is
            the default; filled shows the active state.
          </>
        }
      >
        <Pair
          title="Audio and video"
          stack
          images={[
            { src: "icons-audio", alt: "Audio icons in outline and filled pairs: volume, play, pause, skip and more", w: 1800, h: 754, caption: "Audio" },
            { src: "icons-video", alt: "Video icons in outline and filled pairs", w: 1800, h: 524, caption: "Video" },
          ]}
        >
          <li>Two of the categories in the set.</li>
          <li>Every icon as an <b>outline</b> and <b>filled</b> pair.</li>
        </Pair>
      </Card>

      <Flow />

      <Card
        id="buttons"
        no="06"
        label="Components · Buttons"
        mine
        title={<>Every state, <A>defined up front</A></>}
        intro={
          <>
            Each button ships with its full <b>state matrix</b> and exact specs, so developers never have to guess
            what a hover or disabled state looks like.
          </>
        }
      >
        <Pair
          title="Primary button"
          images={[
            { src: "boards/button-primary-states", alt: "Desktop primary button: solid and transparent, single and double, in default, hover and disabled", w: 3160, h: 2690, caption: "States" },
            { src: "boards/button-primary-specs", alt: "Primary button sizes with radius, height, width and padding", w: 2620, h: 2010, caption: "Sizes" },
          ]}
        >
          <li><b>Solid</b> and <b>transparent</b>, single or paired.</li>
          <li>Default, hover and disabled, with exact sizes.</li>
        </Pair>
        <Pair
          title="Orange and circle buttons"
          images={[
            { src: "boards/button-orange", alt: "Desktop semantic orange button: solid and transparent, single and double, with sizes", w: 3160, h: 2934, caption: "Semantic orange, desktop" },
            { src: "boards/button-circle", alt: "Mobile circle buttons: support, variant and play, default and hover, with sizes", w: 2620, h: 2590, caption: "Circle, mobile" },
          ]}
        >
          <li>Orange is built on the <b>warn</b> color, for system states.</li>
          <li>Circle buttons cover <b>support</b>, <b>variant</b> and <b>play</b>.</li>
        </Pair>
      </Card>

      <Flow />

      <Card
        id="inputs"
        no="07"
        label="Components · Inputs"
        mine
        title={<>Forms that <A>explain themselves</A></>}
        intro="Inputs and drop-downs share the same width, height and radius, and every state is drawn: empty, filled, hover, focus, error and disabled."
      >
        <Pair
          title="States"
          images={[
            { src: "boards/input-states", alt: "Simple input: empty, password, filled and error, in default, hover, focus and disabled", w: 3828, h: 3224, caption: "Simple input" },
            { src: "boards/dropdown-states", alt: "Drop-down: closed and open, empty and filled, default and hover", w: 2370, h: 2948, caption: "Drop-down" },
          ]}
        >
          <li>Input: empty, password, filled and <b>error</b>.</li>
          <li>Drop-down: <b>closed</b> and <b>open</b>, empty and filled.</li>
        </Pair>
        <Pair
          title="Specs"
          images={[
            { src: "boards/input-specs", alt: "Simple input specs: 296 by 48 px, 8 px radius, with padding", w: 1268, h: 980, caption: "Simple input" },
            { src: "boards/dropdown-specs", alt: "Drop-down specs: 296 px wide, 8 px radius, with padding, closed and open", w: 1960, h: 980, caption: "Drop-down" },
          ]}
        >
          <li>Both fixed at <b>296 × 48 px</b>, so forms line up across pages.</li>
        </Pair>
      </Card>

      <Flow />

      <Card
        id="grid"
        no="08"
        label="Foundations · Grid & radius"
        mine
        title={<>One grid for <A>every layout</A></>}
        intro="A 1328 px container that splits into one to six columns with a 16 px gutter, and a nine-step radius scale from 4 px to fully round."
      >
        <Pair
          title="Grid and radius"
          images={[
            { src: "boards/grids", alt: "Grid: one 1328 px block, then rows of 2, 3, 4 and 6 columns of 656, 432, 320 and 208 px", w: 2708, h: 3484, caption: "Grid" },
            { src: "boards/radius", alt: "Radius scale: 2XS 4, XS 8, SM 12, MD 16, LG 20, XL 24, 2XL 32, 3XL 64 and Full", w: 2256, h: 2056, caption: "Radius" },
          ]}
        >
          <li>Rows, banners and card lists snap to the <b>same widths</b>.</li>
          <li>Nine radius steps, from <b>2XS</b> to <b>Full</b>.</li>
        </Pair>
      </Card>

      <Flow />

      <Card
        id="native"
        no="09"
        label="Native apps"
        title={<>Familiar first, <A>brand second</A></>}
        intro="On iOS and Android, users expect an app to feel familiar from the first tap. So instead of forcing the web look onto phones, we built on each platform's own system."
      >
        <div className="two">
          <div className="q">
            <span className="label">iOS</span>
            <h3>Apple Human Interface Guidelines</h3>
            <p>
              Margins, spacing and layout rules taken directly from the HIG, with <b>SF Symbols</b> for icons.
            </p>
          </div>
          <div className="q">
            <span className="label">Android</span>
            <h3>Google Material Design</h3>
            <p>
              Margins, spacing and layout rules taken directly from Material, with <b>Material Symbols</b> for icons.
            </p>
          </div>
        </div>
        <ul className="dots" style={{ marginTop: 22 }}>
          <li>
            Buttons and icons match each platform exactly, so nothing looks unfamiliar.
          </li>
          <li>Filmnet&apos;s colors and theme were adapted to fit within those rules.</li>
        </ul>
        <Pair
          title="iOS safe areas"
          images={[
            { src: "boards/ios-safe-area-rules", alt: "iOS layout rules for the safe areas, margins and navigation bar, drawn on three iPhone sizes", w: 4906, h: 3336, caption: "Layout rules" },
            { src: "boards/ios-safe-area-table", alt: "Table of frame size, cutout, safe areas and button position for each iPhone model", w: 4522, h: 2283, caption: "Values per iPhone model" },
          ]}
        >
          <li>Where content, the navigation bar and the <b>floating tab bar</b> may sit.</li>
          <li>Exact values for <b>every iPhone model</b>.</li>
        </Pair>
        <p className="pull">
          Jakob&apos;s Law: users spend most of their time in other apps, so they expect yours to work the same way.
        </p>
      </Card>

      <Flow />

      <Card
        id="rollout"
        no="10"
        label="Rollout"
        title={<>Shipped in phases, <A>not all at once</A></>}
        intro="Instead of a risky big-bang release, the system replaced the old UI on the live web app step by step."
      >
        <div className="steps">
          {[
            ["Step 1", <>Colors: the new tokens replaced hard-coded colors across the site.</>],
            ["Step 2", <>Icons: the mixed icon sets were swapped for the new unified set.</>],
            [
              "Step 3",
              <>
                New work: redesigns such as the <b>subscription purchase page</b> were built directly from the
                system&apos;s components.
              </>,
            ],
          ].map(([k, text]) => (
            <div className="st" key={k as string}>
              <div className="s">{k}</div>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <Fig
          src="in-use-subscription.webp"
          alt="The redesigned subscription purchase page on desktop, built from the system"
          w={1827}
          h={1209}
          caption={
            <>
              The subscription page, built from the system. Its new blue <b>semantic color</b> for discount codes
              was added back into the system, so it kept growing.
            </>
          }
        />
      </Card>

      <Flow />

      <Card id="impact" no="11" label="Impact" title={<>One language for <A>every team</A></>}>
        <ul className="changes">
          {(
            [
              [IconArrowsExchange, "Smoother handoff", "Far fewer questions and back-and-forth with developers"],
              [IconLayoutGrid, "A consistent product", "Pages share the same colors, icons and components"],
              [IconBolt, "Faster design work", "New pages and redesigns start from ready-made parts"],
              [IconTrendingUp, "A foundation that scaled", "Extended to mobile, TV, iOS and Android"],
            ] as const
          ).map(([Icon, title, sub]) => (
            <li key={title}>
              <Icon stroke={1.75} aria-hidden />
              <div>
                <b>{title}</b>
                <span>{sub}</span>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Flow />

      <Card id="reflection" no="12" label="Reflection" title={<>What I&apos;d do <A>differently</A></>}>
        <ol className="bts">
          <li>
            <div>
              <h3>Check accessibility from day one</h3>
              <p>
                Several colors were labeled AAA, but measured against WCAG only Primary 500 reaches it. Warn and Success
                need dark text. Today I&apos;d validate every contrast ratio before publishing a token.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3>Separate Error from Primary</h3>
              <p>
                Error and Primary are very close reds, so a main action can be mistaken for an error. I&apos;d give
                Error a clearly different hue or pair it with an icon, so color is never the only signal.
              </p>
            </div>
          </li>
        </ol>
        <div className="end">
          <span className="small">Filmnet Design System · 2025</span>
          <button type="button" className="pill glass" onClick={onClose}>
            Close case study
          </button>
        </div>
      </Card>
    </div>
  );
}
