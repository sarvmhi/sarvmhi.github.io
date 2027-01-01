import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * Case study of the published paper "Developing a serious game for enhancing student
 * problem-solving: a three-layers effectiveness model" (Entertainment Computing 56, 2026).
 * Figures 1, 3 and 4 come from the paper (open access, CC BY 4.0); every other figure and chart
 * is redrawn here from the paper's tables, in the site's own style.
 */
const IMG = "/assets/projects/research-game";
const PAPER_URL = "https://www.sciencedirect.com/science/article/pii/S1875952125001521";

export const RESEARCH_GAME_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "gap", label: "01 Gap" },
  { id: "approach", label: "02 Approach" },
  { id: "solutions", label: "03 Solutions" },
  { id: "theory", label: "04 Theory" },
  { id: "game", label: "05 The game" },
  { id: "structure", label: "06 Structure" },
  { id: "results", label: "07 Results" },
  { id: "model", label: "08 Model" },
  { id: "next", label: "09 Next" },
];

/* ---------- data, from the paper's tables ---------- */

// Table 13: System Usability Scale score of each of the 20 students
const SUS = [77.5, 50, 82.5, 60, 77.5, 82.5, 80, 70, 75, 80, 62.5, 80, 80, 75, 72.5, 67.5, 67.5, 87.5, 82.5, 85];
const SUS_MEAN = 74.75;

// Tables 6, 7, 8, 10 and 12: Game Experience Questionnaire, mean on a 0–4 scale, tested against 2
const GEQ: { name: string; mean: number; verdict: string; tone: "up" | "even" | "down" }[] = [
  { name: "Immersion", mean: 2.46, verdict: "Above average · p < .001", tone: "up" },
  { name: "Competence", mean: 2.23, verdict: "Above average · p = .012", tone: "up" },
  { name: "Flow", mean: 2.1, verdict: "Average · not significant", tone: "even" },
  { name: "Positive affect", mean: 2.1, verdict: "Average · not significant", tone: "even" },
  { name: "Challenge", mean: 0.96, verdict: "Below average · p < .001", tone: "down" },
];

// Table 4: the 15 solutions; "lit" marks the ones the literature backs as well as the interviews
const SOLUTIONS: [string, boolean][] = [
  ["Strengthen the internal locus of control", false],
  ["Teach problem identification", true],
  ["Build responsibility and accountability", false],
  ["Have a coach", false],
  ["Promote a positive mindset", true],
  ["Solution-focused over emotion-focused", false],
  ["Out-of-the-box thinking", false],
  ["Reflective thinking", true],
  ["Learn from mistakes and successes", false],
  ["Creative thinking techniques", true],
  ["Lateral thinking", false],
  ["Collective thinking", false],
  ["Spot and fix cognitive errors", true],
  ["Holistic thinking", false],
  ["Idea evaluation", true],
];

// Fig. 2: Mezirow's ten stages; the game is built on the first seven
const STAGES = [
  "Disorienting dilemma",
  "Self-examination",
  "Critical assessment of assumptions",
  "Recognition",
  "Exploration",
  "Planning a course of action",
  "Acquiring knowledge and skills",
  "Trying out new roles",
  "Building competence and confidence",
  "Reintegration",
];

// Table 5: the three chapters, the learning phases they cover and the techniques the coach teaches
const CHAPTERS = [
  {
    season: "Winter",
    theme: "Awareness",
    phases: "Phases 1–4",
    text: "Yasaman meets a problem, struggles with the feelings it brings, weighs it up and admits it exists.",
    tools: ["The 5 Whys", "The ABC technique", "The What technique"],
  },
  {
    season: "Spring",
    theme: "Effort",
    phases: "Phase 5",
    text: "She explores possible solutions, faces her own limits and learns to use the tools around her.",
    tools: ["The Ideal Future", "Limitless thinking", "PMI (Plus, Minus, Interesting)"],
  },
  {
    season: "Summer",
    theme: "Blossoming",
    phases: "Phases 6–7",
    text: "She plans how to carry out the chosen solution and picks up the knowledge and skills it needs.",
    tools: ["Planning with the coach", "Acquiring new skills"],
  },
];

/* ---------- charts ---------- */

/** Bar per student, with the SUS grade bands behind and the average as a line. */
function SusChart() {
  const W = 880;
  const H = 300;
  const L = 44; // room for the y labels
  const R = 112; // room for the band names, right of the bars
  const B = 26; // room for the x labels
  const top = 12;
  const plotH = H - B - top;
  const y = (v: number) => top + plotH * (1 - v / 100);
  const step = (W - L - R) / SUS.length;
  const bands = [
    { from: 85.5, to: 100, name: "Best possible" },
    { from: 71.4, to: 85.5, name: "Excellent" },
    { from: 50.9, to: 71.4, name: "Good" },
  ];
  return (
    <svg className="rg-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="sus-t sus-d">
      <title id="sus-t">System Usability Scale score of each of the 20 students</title>
      <desc id="sus-d">
        Scores range from 50 to 87.5. The average is 74.75, inside the Excellent band (71.4 to 85.5).
      </desc>
      {bands.map((b, i) => (
        <g key={b.name}>
          <rect x={L} y={y(b.to)} width={W - L} height={y(b.from) - y(b.to)} className={`rg-band rg-band-${i}`} />
          <text x={W - R + 12} y={(y(b.to) + y(b.from)) / 2 + 4} className="rg-band-label">
            {b.name}
          </text>
        </g>
      ))}
      {[0, 25, 50, 75, 100].map((v) => (
        <g key={v}>
          <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className="rg-grid" />
          <text x={L - 10} y={y(v) + 4} textAnchor="end" className="rg-axis">
            {v}
          </text>
        </g>
      ))}
      {SUS.map((v, i) => {
        const x = L + i * step + step * 0.2;
        return (
          <g key={i}>
            <rect x={x} y={y(v)} width={step * 0.6} height={y(0) - y(v)} rx={3} className={v > 71.4 ? "rg-bar on" : "rg-bar"}>
              <title>{`Student ${i + 1}: ${v}`}</title>
            </rect>
            <text x={x + step * 0.3} y={H - 8} textAnchor="middle" className="rg-axis">
              {i + 1}
            </text>
          </g>
        );
      })}
      <line x1={L} x2={W - R} y1={y(SUS_MEAN)} y2={y(SUS_MEAN)} className="rg-mean" />
      <text x={L + 8} y={y(SUS_MEAN) - 8} className="rg-mean-label">
        Average 74.75
      </text>
    </svg>
  );
}

/** Each experience dimension as a dot on the 0–4 scale, against the scale's middle (2). */
function GeqChart() {
  const pct = (v: number) => `${(v / 4) * 100}%`;
  return (
    <div className="rg-geq" role="img" aria-label="Game Experience Questionnaire results: means on a 0 to 4 scale against the middle value 2">
      <div className="rg-geq-scale" aria-hidden>
        {["0 Not at all", "1", "2 Somewhat", "3", "4 Very much"].map((t, i) => (
          <span key={t} style={{ left: pct(i) }}>
            {t}
          </span>
        ))}
      </div>
      {GEQ.map((d) => (
        <div key={d.name} className="rg-geq-row">
          <b>{d.name}</b>
          <div className="rg-geq-track">
            <span className="rg-geq-mid" style={{ left: pct(2) }} />
            <span
              className={`rg-geq-fill ${d.tone}`}
              style={{ left: pct(Math.min(d.mean, 2)), width: pct(Math.abs(d.mean - 2)) }}
            />
            <span className={`rg-geq-dot ${d.tone}`} style={{ left: pct(d.mean) }}>
              <i>{d.mean.toFixed(2)}</i>
            </span>
          </div>
          <span className={`rg-geq-v ${d.tone}`}>{d.verdict}</span>
        </div>
      ))}
    </div>
  );
}

/** Fig. 5 redrawn: three nested circles, theory at the core. */
function ThreeLayers() {
  return (
    <svg className="rg-layers" viewBox="0 0 420 420" role="img" aria-labelledby="tl-t">
      <title id="tl-t">
        Three-layers model: theory at the core, pedagogical subject-matter solutions around it, usability on the outside
      </title>
      <circle cx="210" cy="210" r="200" className="l3" />
      <circle cx="210" cy="250" r="150" className="l2" />
      <circle cx="210" cy="290" r="100" className="l1" />
      <text x="210" y="52" textAnchor="middle" className="t">Usability</text>
      <text x="210" y="74" textAnchor="middle" className="s">ease of use</text>
      <text x="210" y="134" textAnchor="middle" className="t">Pedagogical</text>
      <text x="210" y="157" textAnchor="middle" className="t">solutions</text>
      <text x="210" y="177" textAnchor="middle" className="s">subject-matter</text>
      <text x="210" y="290" textAnchor="middle" className="t w">Theory</text>
      <text x="210" y="314" textAnchor="middle" className="s w">underlying framework</text>
    </svg>
  );
}

export function ResearchGameContent() {
  return (
    <div className="flow-wrap wrap">
      {/* INTRO */}
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>Entertainment Computing</span>
          <span>Elsevier</span>
          <span className="ship">Published</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          A diary that coaches students through <A>problem-solving</A>
        </h1>
        <div className="copy">
          <p>
            Problem-solving is one of the soft skills the World Health Organization counts as vital, yet schools still
            teach it through rigid formulas that fall apart on new problems. Games are good at handing players complex
            goals, so we asked whether a game could teach the skill itself.
          </p>
          <p>
            We designed and built <b>a narrative serious game for undergraduates</b>, grounded in Mezirow&apos;s
            transformative learning theory, then tested it with real students. It scored{" "}
            <b>74.75 on the System Usability Scale</b>, and what we learned became a three-layer model of what makes a
            serious game work.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>Purpose</dt>
            <dd>Explore whether a narrative game can support problem-solving, and what makes it work</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>Jan – May 2023. Published online Dec 2025, in print 2026</dd>
          </div>
          <div>
            <dt>Shown in</dt>
            <dd>Entertainment Computing 56, Elsevier, peer-reviewed</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>Co-author: visualization and game development in Unity</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>6 researchers. Made at Shahid Beheshti University, Tehran, with University of Leicester and Drexel University</dd>
          </div>
          <div>
            <dt>AI use</dt>
            <dd>Designed without AI help</dd>
          </div>
        </dl>
        <figure className="hero rg-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`${IMG}/bedroom.webp`)}
            alt="A game scene: Yasaman in bed in her room at night, with a desk lamp, bookshelf and a city skyline through the window"
            width={1600}
            height={858}
          />
        </figure>
      </section>

      <Flow />

      <Card
        id="gap"
        no="01"
        label="The gap"
        title={<>Few games teach <A>the skill itself</A></>}
        intro="Plenty of studies show serious games can support problem-solving, but only a handful set out to build one for it. The ones that did shared the same blind spots."
      >
        <div className="qs rg-qs4">
          {[
            ["Audience", "Rarely aimed at college students"],
            ["Theory", "Little grounding in educational theory"],
            ["Genre", "Few game genres explored"],
            ["Method", "Few qualitative or mixed methods"],
          ].map(([k, v]) => (
            <div className="q" key={k}>
              <span className="label">{k}</span>
              <h3>{v}</h3>
            </div>
          ))}
        </div>
        <p className="pull">How can a narrative game be designed to grow students&apos; problem-solving, and does it work?</p>
      </Card>

      <Flow />

      <Card
        id="approach"
        no="02"
        label="Approach"
        title={<>Three phases, <A>each with its own people</A></>}
        intro="The work followed the software development life cycle: identify the problem, design and validate a solution, build it, then evaluate it."
      >
        <ol className="rg-phases">
          <li>
            <span className="rg-ph">Phase I</span>
            <h3>Find the solutions</h3>
            <p>Semi-structured interviews, coded with Colaizzi&apos;s seven-step method and cross-checked by two experts.</p>
            <div className="rg-who">
              <b>12</b>
              <span>experts: 7 academics, 5 practitioners in education, psychology and soft skills</span>
            </div>
          </li>
          <li>
            <span className="rg-ph">Phase II</span>
            <h3>Design and build the game</h3>
            <p>Two focus groups shaped the mechanics together; the game was then built in Unity for Android and iOS.</p>
            <div className="rg-who">
              <b>15</b>
              <span>academics and practitioners, including serious-game designers</span>
            </div>
          </li>
          <li>
            <span className="rg-ph">Phase III</span>
            <h3>Test it with students</h3>
            <p>Students played the game, then filled in the System Usability Scale and the Game Experience Questionnaire.</p>
            <div className="rg-who">
              <b>20</b>
              <span>undergraduates at Shahid Beheshti University</span>
            </div>
          </li>
        </ol>
      </Card>

      <Flow />

      <Card
        id="solutions"
        no="03"
        label="Phase I · Solutions"
        title={<>15 ways to grow <A>a problem-solver</A></>}
        intro="The interviews and the literature gave 15 solutions. They became the brief for every mechanic, challenge and character in the game."
      >
        <ol className="rg-sol">
          {SOLUTIONS.map(([s, lit], i) => (
            <li key={s} className={lit ? "lit" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {s}
            </li>
          ))}
        </ol>
        <p className="note">
          <span className="rg-key" /> Also backed by the literature, not only the interviews.
        </p>
      </Card>

      <Flow />

      <Card
        id="theory"
        no="04"
        label="Theory"
        title={<>Learning that starts <A>with a dilemma</A></>}
        intro="Mezirow's transformative learning theory says real change begins when old assumptions stop working. That is exactly what solving a problem feels like, so the game's story follows the theory's first seven stages."
      >
        <ol className="rg-stages">
          {STAGES.map((s, i) => (
            <li key={s} className={i < 7 ? "in" : undefined}>
              <span>{i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <p className="note">
          <span className="rg-key" /> Stages 1–7 are played through in the game. Mezirow notes the stages needn&apos;t
          all happen, or happen in order.
        </p>
      </Card>

      <Flow />

      <Card
        id="game"
        no="05"
        label="The game"
        mine
        title={<>Yasaman and <A>Almas</A>, her diary</>}
        intro="A 2D narrative adventure. Yasaman is a student whose everyday problems leave her stressed and stuck. Each night she writes in her diary, Almas, which answers back as a supportive coach."
      >
        <div className="rg-split">
          <figure className="fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset(`${IMG}/diary.webp`)}
              alt="The diary Almas, a red book with a gold diamond, opens and asks Yasaman: Shall we start together?"
              width={1299}
              height={991}
            />
            <figcaption>Almas opens with a question: “Shall we start together?”</figcaption>
          </figure>
          <div className="rg-chars">
            <div>
              <span className="label">Protagonist</span>
              <h3>Yasaman</h3>
              <p>
                Introverted, sensitive and quick to react. She compares herself to others and chases perfection, but
                she is organized and loves reading and the arts.
              </p>
            </div>
            <div>
              <span className="label">Coach</span>
              <h3>Almas</h3>
              <p>
                Reads the day&apos;s events back to her, names the feelings, and walks her through a technique to
                untangle the problem.
              </p>
            </div>
          </div>
        </div>

        <h3 className="sub-h">Three chapters, three seasons</h3>
        <div className="rg-seasons">
          {CHAPTERS.map((c) => (
            <div key={c.season} className={`rg-season ${c.season.toLowerCase()}`}>
              <div className="rg-season-top">
                <h3>{c.season}</h3>
                <span>{c.theme}</span>
              </div>
              <span className="rg-phase-chip">{c.phases}</span>
              <p>{c.text}</p>
              <ul>
                {c.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>

      <Flow />

      <Card
        id="structure"
        no="06"
        label="Structure"
        mine
        title={<>From the menu <A>to the last season</A></>}
        intro="The game's flow: start a new game or continue from a saved scene, play through the three seasons, and pause or quit at any point."
      >
        <figure className="fig">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`${IMG}/flowchart.webp`)}
            alt="Flowchart: Start, Main Menu with Play, Settings and Quit; Play leads to New Game or Continue, then Season 1, 2 and 3 and End; a Pause Menu returns to the menu or quits"
            width={1600}
            height={1203}
          />
          <figcaption>The game&apos;s structure</figcaption>
        </figure>
      </Card>

      <Flow />

      <Card
        id="results"
        no="07"
        label="Phase III · Results"
        title={<>Easy to use, <A>pleasant to play</A></>}
        intro="20 undergraduates played the game, then rated how usable it was and how it felt to play."
      >
        <div className="impact">
          <div className="n">74.75</div>
          <p>
            <span className="k">System Usability Scale</span>
            Average score out of 100, in the <b>Excellent</b> band. 14 of the 20 students scored it above 71.4.
          </p>
        </div>
        <figure className="rg-fig">
          <SusChart />
          <figcaption>Each student&apos;s usability score, with the grade bands behind</figcaption>
        </figure>

        <h3 className="sub-h">How it felt to play</h3>
        <p className="sub-p">
          Game Experience Questionnaire, 33 statements in seven dimensions, each answered from 0 (not at all) to 4
          (very much). Each mean is tested against the middle of the scale, 2.
        </p>
        <GeqChart />
        <div className="stats rg-stats2">
          <div className="stat">
            <div className="n">
              20<i>/20</i>
            </div>
            <div className="l">
              <b>Tension:</b> every player rated it 2 or lower. The game didn&apos;t stress them.
            </div>
          </div>
          <div className="stat">
            <div className="n">
              20<i>/20</i>
            </div>
            <div className="l">
              <b>Negative affect:</b> every player rated it 2 or lower. No real negative feelings.
            </div>
          </div>
        </div>
      </Card>

      <Flow />

      <Card
        id="model"
        no="08"
        label="The model"
        title={<>Why it worked: <A>three layers</A></>}
        intro="Looking back at the scores and at how the game was made, we found three factors behind a serious game's effectiveness. Each layer builds on the one inside it."
      >
        <div className="rg-model">
          <ThreeLayers />
          <ol className="rg-model-list">
            <li>
              <span className="rg-dot l1" />
              <div>
                <h3>Theory, the core</h3>
                <p>
                  A learning theory that matches the goal. Transformative learning starts from a dilemma, just like
                  problem-solving does. Most serious games skip this layer.
                </p>
              </div>
            </li>
            <li>
              <span className="rg-dot l2" />
              <div>
                <h3>Pedagogical solutions, the middle</h3>
                <p>
                  The 15 solutions turned the theory into mechanics, challenges, rewards and characters, with
                  scaffolding and feedback built in.
                </p>
              </div>
            </li>
            <li>
              <span className="rg-dot l3" />
              <div>
                <h3>Usability, the outside</h3>
                <p>
                  An interface that stays out of the way, so players spend their attention on the problem, not on the
                  controls.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </Card>

      <Flow />

      <Card id="next" no="09" label="What's next" title={<>Where it can <A>grow</A></>}>
        <ol className="bts">
          <li>
            <div>
              <h3>Raise the challenge</h3>
              <p>
                Challenge scored 0.96 out of 4, well below the middle. Players found it too easy, and challenge is one
                of the core elements of a game.
              </p>
            </div>
          </li>
          <li>
            <div>
              <h3>Deepen the flow</h3>
              <p>Flow and positive affect sat right at average: players were engaged, but there is room to pull them in further.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Measure the skill itself</h3>
              <p>
                This study tested usability and experience. The next step is to measure how much players&apos;
                problem-solving actually improves.
              </p>
            </div>
          </li>
        </ol>
        <p className="nda">
          Figures of the game screens and flowchart are from{" "}
          <a href={PAPER_URL} target="_blank" rel="noreferrer" style={{ color: "var(--cs-rose)", fontWeight: 700, textDecoration: "underline" }}>
            the paper
          </a>
          , published open access in Entertainment Computing 56 (2026) 101072 under CC BY 4.0. Charts are redrawn from
          its tables.
        </p>
      </Card>
    </div>
  );
}
