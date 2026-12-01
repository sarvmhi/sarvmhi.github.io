import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * Brain Bucks: a freelance mobile quiz game where people connect and play together.
 * Screens are Sarvin's own designs; the pieces are cut clean from her presentation shots.
 */
const IMG = "/assets/projects/brain-bucks";

export const BRAIN_BUCKS_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "play", label: "01 Play" },
  { id: "compete", label: "02 Compete" },
  { id: "connect", label: "03 Connect" },
];

function Img({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(`${IMG}/${src}.webp`)} alt={alt} width={w} height={h} loading="lazy" />;
}

export function BrainBucksContent({ onClose }: { onClose: () => void }) {
  void onClose;
  return (
    <div className="flow-wrap wrap">
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>Brain Bucks</span>
          <span>Mobile game</span>
          <span>Freelance</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          A quiz game you play <A>with other people</A>
        </h1>
        <div className="copy">
          <p>
            Brain Bucks is an online group game where players connect, challenge each other and play quiz rounds in
            real time.
          </p>
          <p>I designed the whole app: the duels, the challenges and the social layer around them.</p>
        </div>
        <dl className="meta">
          <div>
            <dt>My role</dt>
            <dd>Product designer · freelance</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>Mobile app</dd>
          </div>
          <div>
            <dt>Focus</dt>
            <dd>Real-time duels · challenges · friends</dd>
          </div>
        </dl>
        <figure className="hero ios-hero">
          <Img src="cover" alt="Three Brain Bucks screens: profile, a quiz question and the explore feed" w={1600} h={1200} />
        </figure>
      </section>

      <Flow />

      <Card
        id="play"
        no="01"
        label="Play"
        mine
        title={<>Head-to-head, <A>in real time</A></>}
        intro="Players enter a duel, answer timed questions and use lifelines to outscore their opponent."
      >
        <div className="bb-row duo">
          <Img src="duel" alt="A real-time duel between two players" w={700} h={900} />
          <Img src="sessions" alt="Five duel session types: standard, elimination, time attack, topic challenge and streak breaker" w={492} h={762} />
        </div>
        <p className="pull">Five session types keep a duel fresh: standard, elimination, time attack, topic and streak breaker.</p>
      </Card>

      <Flow />

      <Card
        id="compete"
        no="02"
        label="Compete"
        mine
        title={<>Reasons to <A>come back</A></>}
        intro="Seasonal challenges, topics, achievements and daily streaks give every game a bigger goal."
      >
        <div className="bb-row">
          <Img src="profile" alt="The player profile with level, wins and losses" w={440} h={870} />
          <Img src="question" alt="A quiz question with a timer and three lifelines" w={430} h={860} />
          <div className="bb-stack">
            <Img src="topics" alt="Topic picker: history, math, literature, science, geography and sports" w={400} h={640} />
            <Img src="achievements" alt="Achievement badges per topic" w={441} h={437} />
          </div>
        </div>
      </Card>

      <Flow />

      <Card
        id="connect"
        no="03"
        label="Connect"
        mine
        title={<>A light <A>social layer</A></>}
        intro="An explore feed, friend lists and friend requests help players find each other and stay in the community."
      >
        <div className="bb-row duo">
          <Img src="explore" alt="The explore feed with posts from the Brain Bucks team" w={625} h={900} />
        </div>
      </Card>
    </div>
  );
}
