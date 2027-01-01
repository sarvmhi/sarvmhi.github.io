import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * Brain Bucks: a Telegram mini app quiz game, made by a team of three designers. Sarvin worked on the UI.
 * The pieces are cut clean from the presentation shots.
 */
const IMG = "/assets/projects/brain-bucks";

export const BRAIN_BUCKS_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "problem", label: "01 Problem" },
  { id: "process", label: "02 Process" },
  { id: "play", label: "03 Play" },
  { id: "compete", label: "04 Compete" },
  { id: "connect", label: "05 Connect" },
  { id: "language", label: "06 Visual language" },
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
          <span>Quiz game</span>
          <span>Telegram mini app</span>
          <span className="open">Concept, not shipped</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          A quiz game you play <A>with other people</A>
        </h1>
        <div className="copy">
          <p>
            Brain Bucks is a Telegram mini app where players duel in real time, answer trivia across many topics and win
            prizes, streaks and achievements. It mixes a quick quiz with Web3 rewards.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>Purpose</dt>
            <dd>Turn a quick quiz into a social, competitive game that people come back to</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>April – June 2025, 2 months</dd>
          </div>
          <div>
            <dt>Made for</dt>
            <dd>Self-initiated team project for our own portfolios. Completed in Tehran</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>UI design, one of three product designers</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>3 product designers</dd>
          </div>
          <div>
            <dt>AI use</dt>
            <dd>Designed without AI help</dd>
          </div>
        </dl>
        <figure className="hero ios-hero">
          <Img src="cover-five" alt="Five Brain Bucks screens: challenges, a quiz question, home, a duel and the win screen" w={1600} h={1200} />
        </figure>
      </section>

      <Flow />

      <Card
        id="problem"
        no="01"
        label="The problem"
        title={<>Standing out in a <A>crowded market</A></>}
        intro="The challenge: a quiz inside Telegram that can attract and keep players in a crowded market, while the game itself stays simple."
      >
        <div className="qs">
          {[
            ["Competitive", "Real-time duels against another player"],
            ["Social", "Friends, requests and a feed around the game"],
            ["Rewarding", "Prizes, levels and streaks that build up"],
          ].map(([k, v]) => (
            <div className="q" key={k}>
              <span className="label">{k}</span>
              <h3>{v}</h3>
            </div>
          ))}
        </div>
      </Card>

      <Flow />

      <Card id="process" no="02" label="Process" title={<>From research to UI <A>in two months</A></>}>
        <div className="steps">
          {[
            ["Step 1", "Product research"],
            ["Step 2", "Prototyping"],
            ["Step 3", "UX design"],
            ["Step 4", "UI design"],
          ].map(([k, v]) => (
            <div className="st" key={k}>
              <span className="s">{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </Card>

      <Flow />

      <Card
        id="play"
        no="03"
        label="Play"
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
        no="04"
        label="Compete"
        title={<>Reasons to <A>come back</A></>}
        intro="Seasonal challenges and topics keep the game fresh. Levels, daily streaks and rewards to claim make progress visible."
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
        no="05"
        label="Connect"
        title={<>A light <A>social layer</A></>}
        intro="An explore feed, friend lists and friend requests help players find each other and stay in the community."
      >
        <div className="bb-row duo">
          <Img src="explore" alt="The explore feed with posts from the Brain Bucks team" w={625} h={900} />
        </div>
      </Card>

      <Flow />

      <Card
        id="language"
        no="06"
        label="Visual language"
        title={<>Dark, vivid and <A>made to reward</A></>}
        intro="Deep surfaces let purple actions and gold rewards stand out. Nunito keeps the type round and friendly, from 32px headlines to 12px captions."
      >
        <ul className="ca-colors bb-colors" aria-label="Colors">
          {[
            ["Background", "#0B0A0F"],
            ["Surface", "#1A1422"],
            ["Elevated", "#2A1B3D"],
            ["Primary Purple", "#7B3FF2"],
            ["Accent Purple", "#A56BFF"],
            ["Reward Gold", "#FFC533"],
            ["Success", "#2ECC71"],
            ["Error", "#FF4D4F"],
            ["Text Light", "#F2EEFF"],
          ].map(([name, color]) => (
            <li key={name}>
              <i style={{ background: color }} />
              {name}
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
