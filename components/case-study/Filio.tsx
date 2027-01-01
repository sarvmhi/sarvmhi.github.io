import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * Filio: a freelance project management platform that keeps a construction team's site photos
 * and documents in one place. The results are real numbers from the project.
 */
const IMG = "/assets/projects/filio";

export const FILIO_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "problem", label: "01 Problem" },
  { id: "media", label: "02 Media" },
  { id: "reports", label: "03 Reports" },
  { id: "markups", label: "04 Markups" },
  { id: "field", label: "05 In the field" },
  { id: "outcome", label: "06 Outcome" },
  { id: "language", label: "07 Visual language" },
];

export function FilioContent({ onClose }: { onClose: () => void }) {
  void onClose;
  return (
    <div className="flow-wrap wrap">
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>Construction</span>
          <span>Web and mobile platform</span>
          <span className="ship">Shipped</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          Every site photo in <A>one place</A>
        </h1>
        <div className="copy">
          <p>
            Filio is a visual asset management platform for construction. Teams capture site photos, videos and field
            data, organize them in one place and turn them into clear reports.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>Purpose</dt>
            <dd>Give everyone on a construction project the same picture of the site</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>Jan – Feb 2024, 2 months for my part</dd>
          </div>
          <div>
            <dt>Made for</dt>
            <dd>Freelance, for an Iranian business in Turkey. Completed in Tehran, shipped</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>UI design, one of three product designers</dd>
          </div>
          <div>
            <dt>Whole project</dt>
            <dd>Over a year, 1,000+ screens for web, desktop, iOS and Android</dd>
          </div>
          <div>
            <dt>AI use</dt>
            <dd>With AI help, mainly for the UI</dd>
          </div>
        </dl>
        <figure className="hero ios-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`${IMG}/cover-tablet.webp`)}
            alt="The Filio media library and plan sheets on a tablet"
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
        title={<>Plenty of photos, <A>hard to find</A></>}
        intro="Construction teams collect large numbers of site photos and documents. Finding the right one and turning it into a report takes time, and three groups need the same picture of the project."
      >
        <div className="qs">
          {[
            ["Project managers", "Follow progress across projects and places"],
            ["Field engineers", "Capture and explain what they see on site"],
            ["Office teams", "Turn site data into documents and reports"],
          ].map(([k, v]) => (
            <div className="q" key={k}>
              <span className="label">{k}</span>
              <h3>{v}</h3>
            </div>
          ))}
        </div>
      </Card>

      <Flow />

      <Card
        id="media"
        no="02"
        label="Media"
        title={<>Photos on a list and <A>on a map</A></>}
        intro="Teams view, organize, tag and map all their media in one place. Each photo carries its tags, an AI caption and where it was taken."
      >
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${IMG}/media-library.webp`)} alt="Filio media list with a map of photo locations and a projects chart" width={1568} height={1040} loading="lazy" />
        </figure>
      </Card>

      <Flow />

      <Card
        id="reports"
        no="03"
        label="Reports"
        title={<>Branded reports, <A>built by drag</A></>}
        intro="Teams create project reports with custom cover pages, media summaries and maps, ready to export."
      >
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${IMG}/monitor.webp`)} alt="The Filio report builder with an elements panel and page thumbnails" width={1500} height={1059} loading="lazy" />
        </figure>
      </Card>

      <Flow />

      <Card
        id="markups"
        no="04"
        label="Markups"
        title={<>Photos that <A>explain themselves</A></>}
        intro="Text, callouts, arrows, shapes and measurements go straight onto a site photo, so an issue is clear and easy to act on."
      >
        <figure className="shot fi-narrow">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${IMG}/markup.webp`)} alt="A photo of a building with a text box being added, and the text settings beside it" width={646} height={555} loading="lazy" />
        </figure>
      </Card>

      <Flow />

      <Card
        id="field"
        no="05"
        label="In the field"
        title={<>The same tools, <A>on site</A></>}
        intro="The mobile app brings markup to the phone and adds 360° capture and measuring on photos, so teams can record conditions and check dimensions where they stand."
      >
        <div className="fi-phones">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`${IMG}/mobile-annotation.webp`)} alt="Two phones: choosing a text style, and drawing a labelled box with an arrow on a photo" width={1116} height={1432} loading="lazy" />
            <figcaption>Annotation</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(`${IMG}/mobile-measure.webp`)} alt="Two phones: capturing a building, and measuring an area on a photo of scaffolding" width={1028} height={1361} loading="lazy" />
            <figcaption>360° capture and measurement</figcaption>
          </figure>
        </div>
      </Card>

      <Flow />

      <Card id="outcome" no="06" label="Outcome" title={<>What <A>changed</A></>}>
        <div className="stats">
          <div className="stat">
            <div className="n">
              +36<i>%</i>
            </div>
            <div className="l">Project visibility across teams</div>
          </div>
          <div className="stat">
            <div className="n">
              +52<i>%</i>
            </div>
            <div className="l">Faster report creation</div>
          </div>
          <div className="stat">
            <div className="n">
              −41<i>%</i>
            </div>
            <div className="l">Time spent finding media</div>
          </div>
        </div>
      </Card>

      <Flow />

      <Card
        id="language"
        no="07"
        label="Visual language"
        title={<>Clean type, <A>one strong color</A></>}
        intro="DM Sans keeps dense screens easy to read. Amber marks what to press, and everything else stays quiet."
      >
        <ul className="ca-colors fi-colors" aria-label="Colors">
          {[
            ["Amber", "#EAAA00"],
            ["Zinc 900", "#18181B"],
            ["Light Gray", "#E4E4E7"],
            ["White", "#FFFFFF"],
          ].map(([name, color]) => (
            <li key={name}>
              <i style={{ background: color }} />
              {name} {color}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
