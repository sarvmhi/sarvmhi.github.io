import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * CheckApp: an AI wellness companion for iOS. The pictures are cut from the case study page. Team of three designers; Sarvin worked on the UI.
 */
const IMG = "/assets/projects/checkapp";

export const CHECKAPP_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "problem", label: "01 Problem" },
  { id: "companion", label: "02 Companion" },
  { id: "onboarding", label: "03 Onboarding" },
  { id: "home", label: "04 Home" },
  { id: "checkin", label: "05 Check-in" },
  { id: "results", label: "06 Results" },
  { id: "language", label: "07 Visual language" },
];

function Img({ src, alt, w, h, className }: { src: string; alt: string; w: number; h: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={asset(`${IMG}/${src}.webp`)} alt={alt} width={w} height={h} loading="lazy" />;
}

/** One app screen in a plain phone frame */
function Phone({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="ca-phone">
      <Img src={`screen-${src}`} alt={alt} w={900} h={1948} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

export function CheckAppContent() {
  return (
    <div className="flow-wrap wrap">
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>AI health app</span>
          <span>iOS application</span>
          <span className="open">Not shipped yet</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          A daily health check-in that feels like <A>talking to a friend</A>
        </h1>
        <div className="copy">
          <p>
            CheckApp is an AI wellness companion. Every day, people record a short video. Their companion reads visual
            cues such as tongue color, coating, moisture and texture, explains the result in plain language and suggests
            simple next steps.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>Purpose</dt>
            <dd>Turn a daily health check into a small ritual people look forward to</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>Summer 2026, 3 months</dd>
          </div>
          <div>
            <dt>Made for</dt>
            <dd>An Iranian business in the UK. Completed in Tehran</dd>
          </div>
          <div>
            <dt>My contribution</dt>
            <dd>UI design, one of three product designers. 62 screens, 9 core flows</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>3 product designers</dd>
          </div>
          <div>
            <dt>AI use</dt>
            <dd>With AI help, mainly for the UI</dd>
          </div>
        </dl>
        <figure className="hero ca-hero">
          <Img src="cover-companions" alt="The CheckApp home screen on a tilted phone, next to the three companions: Didi, Cosmo and Milo" w={1600} h={1200} />
        </figure>
      </section>

      <Flow />

      <Card
        id="problem"
        no="01"
        label="The problem"
        title={<>Easy to download, <A>easy to forget</A></>}
        intro="People want to know how they're doing, but most health tools feel like paperwork. So the app gets opened once, then forgotten."
      >
        <div className="qs">
          {[
            ["Feels clinical", "Jargon and forms make it feel like a doctor's visit"],
            ["No daily habit", "Nothing brings people back, so trends stay invisible"],
            ["Unclear results", "Raw scores with no context and no next step"],
          ].map(([k, v]) => (
            <div className="q" key={k}>
              <span className="label">{k}</span>
              <h3>{v}</h3>
            </div>
          ))}
        </div>
        <p className="pull">How might we turn a daily health check into a small ritual people look forward to?</p>
      </Card>

      <Flow />

      <Card
        id="companion"
        no="02"
        label="Companion"
        title={<>A character, not a <A>dashboard</A></>}
        intro="People choose a companion who guides every check-in, celebrates streaks and explains results in a familiar voice."
      >
        <Img className="ca-img" src="companions-v2" alt="Three companions: Didi the curious one, Cosmo the calm one and Milo the precise one" w={1618} h={844} />
      </Card>

      <Flow />

      <Card
        id="onboarding"
        no="03"
        label="Onboarding"
        title={<>Setup as a <A>first conversation</A></>}
        intro="No long forms. After choosing a companion, people share their date of birth, height, weight and gender inside the chat, with native pickers."
      >
        <div className="ca-phones">
          <Phone src="ready" alt="Didi waves while the app gets ready" caption="Didi gets ready" />
          <Phone src="dob" alt="Date of birth picker opened inside the chat" caption="Date of birth, in chat" />
          <Phone src="gender" alt="Gender picker opened inside the chat" caption="Gender in one tap" />
        </div>
      </Card>

      <Flow />

      <Card
        id="home"
        no="04"
        label="Home and streaks"
        title={<>One action, and a reason <A>to return</A></>}
        intro="Check Me, the one primary action, sits right under the companion. Streak cards show the week at a glance, and gentle nudges invite people back."
      >
        <div className="ca-phones">
          <Phone src="home" alt="Home screen with Didi, the Check Me button and a weekly streak card" />
        </div>
      </Card>

      <Flow />

      <Card
        id="checkin"
        no="05"
        label="Daily check-in"
        title={<>Check in with <A>one short video</A></>}
        intro="Check Me opens a chat where Didi asks for a quick selfie video. Recording, upload, analysis and reply all happen in the same conversation."
      >
        <div className="ca-split">
          <Img className="ca-cut" src="chat-result" alt="The check-in chat: the video, its status and a short plain-language result" w={906} h={1054} />
          <ol className="bts">
            <li>
              <div>
                <h3>Didi starts the check-in</h3>
                <p>A friendly message asks for a quick video.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>Record a short video</h3>
                <p>A circular recorder with a live timer keeps it light.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>Upload and analyze</h3>
                <p>The video stays in the chat while Didi works on it.</p>
              </div>
            </li>
            <li>
              <div>
                <h3>Results, right in the chat</h3>
                <p>A status and a short summary, with the full scan one tap away.</p>
              </div>
            </li>
          </ol>
        </div>
      </Card>

      <Flow />

      <Card
        id="results"
        no="06"
        label="AI results"
        title={<>AI that <A>shows its work</A></>}
        intro="Health results can feel like a black box, so the scan becomes something people can read and act on."
      >
        <div className="ca-split">
          <Phone src="scan" alt="Scan details: overall status, four markers, a summary and recommended next steps" />
          <ul className="dots">
            <li>
              <b>Visible thinking:</b> each analysis step is listed while Didi works, so waiting feels transparent
            </li>
            <li>
              <b>Status at a glance:</b> Looks Good, Worth Watching, Needs Attention or Scan Again
            </li>
            <li>
              <b>Four readable markers:</b> tongue color, coating, moisture and surface texture, in plain words
            </li>
            <li>
              <b>Clear next steps:</b> a short summary, recommended actions and the full conversation
            </li>
          </ul>
        </div>
      </Card>

      <Flow />

      <Card
        id="language"
        no="07"
        label="Visual language"
        title={<>Soft, friendly and <A>quietly trustworthy</A></>}
        intro="A light, calm interface built on olive greens, generous radii and Inter, with soft 3D characters that make health feel approachable instead of clinical."
      >
        <ul className="ca-colors" aria-label="Colors">
          {[
            ["Olive Deep", "#2f4409"],
            ["Primary", "#658532"],
            ["Leaf", "#92b050"],
            ["Mint Tint", "#e6eadb"],
            ["Streak", "#ff8b00"],
            ["Ink", "#111111"],
          ].map(([name, color]) => (
            <li key={name}>
              <i style={{ background: color }} />
              {name}
            </li>
          ))}
        </ul>
        <div className="ca-ui">
          <Img src="ui-picker" alt="Date of birth picker with a Confirm button" w={836} h={780} />
          <div>
            <Img src="ui-action" alt="Check Me button and weekly streak card" w={854} h={516} />
            <Img src="ui-markers" alt="Four scan markers with their results" w={842} h={494} />
          </div>
        </div>
      </Card>
    </div>
  );
}
