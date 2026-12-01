import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * Filio: a freelance project management platform that keeps a construction team's site photos
 * and documents in one place. The results are real numbers from the project.
 */
const IMG = "/assets/projects/filio";

export const FILIO_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "media", label: "01 Media" },
  { id: "reports", label: "02 Reports" },
  { id: "outcome", label: "03 Outcome" },
];

export function FilioContent({ onClose }: { onClose: () => void }) {
  void onClose;
  return (
    <div className="flow-wrap wrap">
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>Filio</span>
          <span>Web platform</span>
          <span>Freelance</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          Every site photo in <A>one place</A>
        </h1>
        <div className="copy">
          <p>
            Filio is a project management platform for construction teams. It lets them view, organize, tag and map
            site photos and documents, so everyone sees the same picture of a project.
          </p>
          <p>I designed the product, from the media library to the reports.</p>
        </div>
        <dl className="meta">
          <div>
            <dt>My role</dt>
            <dd>Product designer · freelance</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>Web platform</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Photo library · map · reports</dd>
          </div>
        </dl>
        <figure className="hero ios-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`${IMG}/cover.webp`)}
            alt="The Filio media library with a map, and the report builder on a monitor"
            width={1600}
            height={1200}
          />
        </figure>
      </section>

      <Flow />

      <Card
        id="media"
        no="01"
        label="Media"
        mine
        title={<>Photos on a list and <A>on a map</A></>}
        intro="Each photo carries its tags, an AI caption and where it was taken, next to a map and a project timeline."
      >
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${IMG}/web.webp`)} alt="Filio media list with a map of photo locations and a projects chart" width={1500} height={980} loading="lazy" />
        </figure>
      </Card>

      <Flow />

      <Card
        id="reports"
        no="02"
        label="Reports"
        mine
        title={<>Branded reports, <A>built by drag</A></>}
        intro="Teams create project reports with custom cover pages, media summaries and maps, ready to export."
      >
        <figure className="shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${IMG}/monitor.webp`)} alt="The Filio report builder with an elements panel and page thumbnails" width={1500} height={1059} loading="lazy" />
        </figure>
      </Card>

      <Flow />

      <Card id="outcome" no="03" label="Outcome" title={<>What <A>changed</A></>}>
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
    </div>
  );
}
