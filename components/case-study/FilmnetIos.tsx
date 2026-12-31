import { asset } from "@/lib/asset";
import { A, Card, Flow } from "./parts";

/*
 * Filmnet iOS: a full redesign of the iPhone app on Apple's Human Interface Guidelines and the
 * Liquid Glass material. Screens are Sarvin's own designs, shown in phone frames; the long
 * screens (home, title page) scroll inside their frame.
 */
const IMG = "/assets/projects/filmnet-ios";

export const FILMNET_IOS_SECTIONS = [
  { id: "start", label: "Intro" },
  { id: "problem", label: "01 Problem" },
  { id: "approach", label: "02 Approach" },
  { id: "glass", label: "03 Liquid Glass" },
  { id: "signin", label: "04 Sign in" },
  { id: "home", label: "05 Home" },
  { id: "browse", label: "06 Browse" },
  { id: "title", label: "07 Title page" },
  { id: "subscribe", label: "08 Subscribe" },
  { id: "nav", label: "09 Navigation" },
  { id: "outcome", label: "10 Outcome" },
];

/** A screen in an iPhone 18 Pro Max frame. `scroll` lets a long screen scroll inside the frame. */
function Phone({ src, alt, scroll, caption }: { src: string; alt: string; scroll?: boolean; caption?: string }) {
  return (
    <figure className="ios-fig">
      <div className={`ios-phone${scroll ? " scroll" : ""}`}>
        <div className="ios-screen" tabIndex={scroll ? 0 : undefined} aria-label={scroll ? `${alt} (scrolls)` : undefined}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(`${IMG}/iphone-18/${src}.webp`)} alt={alt} loading="lazy" />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="ios-frame" src={asset(`${IMG}/iphone-18/frame.svg`)} alt="" aria-hidden />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Text beside one or two phones */
function Screen({ children, phones, flip }: { children: React.ReactNode; phones: React.ReactNode; flip?: boolean }) {
  return (
    <div className={`ios-row${flip ? " flip" : ""}`}>
      <div className="ios-text">{children}</div>
      <div className="ios-phones">{phones}</div>
    </div>
  );
}

export function FilmnetIosContent({ onClose }: { onClose: () => void }) {
  return (
    <div className="flow-wrap wrap">
      {/* INTRO */}
      <section className="card" id="cs-start">
        <div className="tagline">
          <span>Filmnet</span>
          <span>iOS app</span>
          <span className="ship">Shipped</span>
        </div>
        <h1 style={{ marginTop: 18 }}>
          A streaming app that feels <A>native to iPhone</A>
        </h1>
        <div className="copy">
          <p>
            Filmnet&apos;s iOS app looked years out of date and followed neither the Filmnet design system nor
            Apple&apos;s Human Interface Guidelines. For iPhone users, it felt like a foreign object on their phone.
          </p>
          <p>
            I redesigned the app end to end on <b>Apple&apos;s Human Interface Guidelines and Liquid Glass</b>, so it
            behaves the way iPhone users already expect. After launch, its App Store rating rose from{" "}
            <b>3.7 to 4.5</b> and active users grew by <b>20%</b>.
          </p>
        </div>
        <dl className="meta">
          <div>
            <dt>My role</dt>
            <dd>Product designer · designed every screen end to end</dd>
          </div>
          <div>
            <dt>Timeline</dt>
            <dd>About 3 weeks</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>iOS · Human Interface Guidelines · Liquid Glass</dd>
          </div>
        </dl>
        <figure className="hero ios-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(`${IMG}/cover-iphone-18.webp`)}
            alt="Three iPhone screens of the Filmnet app: categories, home and a series page"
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
        title={<>Old, and <A>off-platform</A></>}
        intro="The app worked, but it didn't feel like it belonged on an iPhone, and it drifted further from the rest of Filmnet every release."
      >
        <div className="qs">
          {[
            ["Dated", "The look and patterns were years behind current iOS"],
            ["Off-system", "No link to the Filmnet design system used on web and TV"],
            ["Off-platform", "Controls and navigation ignored Apple's Human Interface Guidelines"],
          ].map(([k, v]) => (
            <div className="q" key={k}>
              <span className="label">{k}</span>
              <h3>{v}</h3>
            </div>
          ))}
        </div>
        <p className="pull">How do we make Filmnet feel like it was made for iPhone, without losing what makes it Filmnet?</p>
      </Card>

      <Flow />

      <Card
        id="approach"
        no="02"
        label="Approach"
        title={<>Follow the platform, <A>keep the brand</A></>}
        intro="iPhone users already know how an iOS app should behave. Instead of teaching them new patterns, the redesign borrows the ones they use every day, and lets Filmnet's colour and content carry the brand."
      >
        <div className="ios-principles">
          <div>
            <span className="ios-num">1</span>
            <h3>Human Interface Guidelines</h3>
            <p>Native navigation, sheet presentation, system spacing and touch targets, right-to-left throughout.</p>
          </div>
          <div>
            <span className="ios-num">2</span>
            <h3>Liquid Glass</h3>
            <p>Apple&apos;s newest material for controls and bars, so the app looks current next to the system UI.</p>
          </div>
          <div>
            <span className="ios-num">3</span>
            <h3>Filmnet design system</h3>
            <p>Brand colour, type and components shared with web and TV, so Filmnet still feels like one product.</p>
          </div>
        </div>
        <p className="pull">Goal: an iPhone user should never stop to wonder how something works.</p>
      </Card>

      <Flow />

      <Card
        id="glass"
        no="03"
        label="Liquid Glass"
        mine
        title={<>Glass, all the way <A>down</A></>}
        intro="The creative step: Liquid Glass isn't only on the bars. I carried it into the logo, the inputs and every control, so the whole app reads like a piece of iOS itself."
      >
        <div className="ios-glass-grid">
          <div className="ios-glass-demo">
            <div className="ios-glass-stage">
              <svg viewBox="136 60 104 105" className="ios-glass-logo" aria-hidden>
                <path d="M167.074 101.889C160.339 103.147 153.828 105.033 147.597 107.464C156.888 127.822 170.609 145.748 187.516 160C192.657 155.669 197.492 151.002 202.005 146.042C192.937 138.65 184.889 130.043 178.098 120.486C181.2 120.165 184.344 119.997 187.516 119.997C198.149 119.997 208.348 121.842 217.822 125.237C221.399 119.564 224.612 113.626 227.435 107.478C215.055 102.657 201.6 100.003 187.516 100.003C180.515 99.9887 173.697 100.645 167.074 101.889Z" />
                <path d="M187.502 60C176.478 60 165.733 61.1877 155.38 63.4512C148.743 64.9043 142.274 66.7906 136 69.082C137.076 75.8027 138.585 82.3698 140.527 88.7551C146.703 86.3659 153.088 84.4237 159.683 82.9985C168.653 81.0424 177.959 80.0084 187.502 80.0084C204.073 80.0084 219.904 83.1103 234.477 88.7551C236.405 82.3698 237.928 75.8027 239.004 69.082C222.95 63.1997 205.596 60 187.502 60Z" />
              </svg>
            </div>
            <h3>The logo</h3>
            <p>Filmnet&apos;s mark rendered in glass: translucent rose with an inner highlight, on the sign-in screen.</p>
          </div>
          <div className="ios-glass-demo">
            <div className="ios-glass-stage">
              <div className="ios-glass-input">
                <span>شماره تلفن همراه</span>
              </div>
              <div className="ios-glass-btn">ادامه</div>
            </div>
            <h3>Inputs and buttons</h3>
            <p>Fields and buttons share the glass treatment, with the error state tinting the same material red.</p>
          </div>
          <div className="ios-glass-demo">
            <div className="ios-glass-stage">
              <div className="ios-glass-bar">
                <i />
                <i />
                <i className="on" />
                <i />
              </div>
              <div className="ios-glass-search" />
            </div>
            <h3>Floating tab bar</h3>
            <p>A glass tab bar floating over the content, with search as its own glass button beside it.</p>
          </div>
        </div>
      </Card>

      <Flow />

      <Card
        id="signin"
        no="04"
        label="Sign in and register"
        mine
        title={<>Three users, <A>three doors</A></>}
        intro="Filmnet serves people inside Iran and Iranians abroad, and they can't all sign in the same way. Each one gets the shortest path that works for them."
      >
        <div className="ios-paths">
          <div className="ios-path">
            <span className="ios-path-who">In Iran · registered</span>
            <ol>
              <li>Phone number</li>
              <li>One-time code by SMS</li>
              <li className="end">Signed in</li>
            </ol>
          </div>
          <div className="ios-path">
            <span className="ios-path-who">In Iran · new</span>
            <ol>
              <li>Phone number</li>
              <li>One-time code by SMS</li>
              <li>Choose a password</li>
              <li className="end">Account ready</li>
            </ol>
          </div>
          <div className="ios-path">
            <span className="ios-path-who">Outside Iran</span>
            <ol>
              <li>Email</li>
              <li>Password</li>
              <li className="end">Signed in</li>
            </ol>
            <p>No access to an Iranian phone number, so no SMS step.</p>
          </div>
        </div>
        <Screen
          phones={
            <>
              <Phone src="login-phone" alt="Sign-in screen asking for a phone number, with a Continue button" caption="Step 1: phone number" />
              <Phone src="login-password" alt="Password step with an error message, a sign in by SMS option and password recovery" caption="Step 2: password, or SMS instead" />
            </>
          }
        >
          <h3>One field at a time</h3>
          <p>
            The first screen asks for one thing only. The second keeps the number visible with an edit button, shows
            errors right under the field, and always offers a way out: sign in by SMS instead, or recover the password.
          </p>
        </Screen>
      </Card>

      <Flow />

      <Card
        id="home"
        no="05"
        label="Home"
        mine
        title={<>From opening the app <A>to watching</A></>}
        intro="Home leads with one featured title and a single clear action, then lines up the rows people use most."
      >
        <Screen
          flip
          phones={<Phone src="home" alt="Home screen: featured banner, then Featured, New on Filmnet, Filmnet picks, Online cinema and Continue watching rows" scroll caption="Scroll inside the phone" />}
        >
          <h3>One hero, one action</h3>
          <p>The banner carries the title, its year and a single primary button: subscribe and watch, or watch now.</p>
          <h3>Rows that answer “what now?”</h3>
          <ul className="ios-list">
            <li>Featured</li>
            <li>New on Filmnet</li>
            <li>Filmnet picks</li>
            <li>Online cinema, with large posters for new releases</li>
            <li>Continue watching, with progress, to get back in one tap</li>
          </ul>
        </Screen>
      </Card>

      <Flow />

      <Card
        id="browse"
        no="06"
        label="Browse and filter"
        mine
        title={<>Finding something <A>to watch</A></>}
        intro="Categories narrow things down with one tap; the filter sheet goes deeper without leaving the page."
      >
        <Screen
          phones={
            <>
              <Phone src="browse" alt="Categories screen with chips for Category, Film, Series, Iranian and Kids, over a grid of category covers" caption="Chips switch the type" />
              <Phone src="filter" alt="Filter bottom sheet over the results with Type, Category, Genre, Country and Features" caption="Filter as a bottom sheet" />
            </>
          }
        >
          <h3>Chips first</h3>
          <p>Film, series, Iranian, kids: the most common splits are one tap away, at the top of the list.</p>
          <h3>A sheet, not a new page</h3>
          <p>
            Sort and filter open as a native bottom sheet over the results, so people keep their place and see what they
            are filtering. Type, category, genre, country and features each open in place.
          </p>
        </Screen>
      </Card>

      <Flow />

      <Card
        id="title"
        no="07"
        label="Title page"
        mine
        title={<>Everything about a title, <A>in one scroll</A></>}
        intro="The single page for each film or series answers the questions people have before pressing play, in the order they ask them."
      >
        <Screen
          flip
          phones={<Phone src="title" alt="Series page: poster, Watch button, details, cast, episodes with approval percentages, similar titles and comments" scroll caption="Scroll inside the phone" />}
        >
          <ol className="ios-steps">
            <li>
              <b>Watch</b> straight from the top, with save beside it
            </li>
            <li>
              <b>Details</b>: length, year, age rating, country, genres
            </li>
            <li>
              <b>Cast and crew</b>, with roles
            </li>
            <li>
              <b>Episodes</b> by season, each with how much viewers liked it
            </li>
            <li>
              <b>Similar titles</b>, so there is always a next thing
            </li>
            <li>
              <b>Comments</b> from other viewers
            </li>
          </ol>
        </Screen>
      </Card>

      <Flow />

      <Card
        id="subscribe"
        no="08"
        label="Subscribe"
        mine
        title={<>Choosing a plan, <A>without the maths</A></>}
        intro="Plans are grouped by type and laid out the same way, so comparing them is a glance, not a calculation."
      >
        <Screen
          phones={<Phone src="subscribe" alt="Buy subscription screen: auto-renew and regular subscription groups, with plans and their prices" caption="Plans in expandable groups" />}
        >
          <h3>Two kinds, clearly apart</h3>
          <p>Auto-renewing and regular subscriptions sit in their own expandable groups, so nobody signs up for the wrong one.</p>
          <h3>Same row for every plan</h3>
          <p>Length, discounted price and original price always in the same place, then one button to buy.</p>
        </Screen>
      </Card>

      <Flow />

      <Card
        id="nav"
        no="09"
        label="Navigation and search"
        mine
        title={<>A tab bar that <A>gets out of the way</A></>}
        intro="Home, categories, online cinema and account live in a floating glass tab bar, the way current iOS apps work."
      >
        <div className="ios-nav-note">
          <div className="ios-glass-stage wide">
            <div className="ios-glass-bar big">
              <i />
              <i />
              <i />
              <i className="on" />
            </div>
            <div className="ios-glass-search big" />
          </div>
          <div>
            <h3>Why search sits apart</h3>
            <p>
              Search isn&apos;t another tab: it opens its own field. Giving it a separate button beside the bar makes it
              always reachable with the thumb and keeps the four tabs for places, not actions.
            </p>
          </div>
        </div>
      </Card>

      <Flow />

      <Card id="outcome" no="10" label="Outcome" title={<>What <A>changed</A></>}>
        <div className="stats ios-stats">
          <div className="stat">
            <div className="n">
              3.7<i>→</i>4.5
            </div>
            <div className="l">App Store rating after launch</div>
          </div>
          <div className="stat">
            <div className="n">
              +20<i>%</i>
            </div>
            <div className="l">Active users</div>
          </div>
          <div className="stat">
            <div className="n">
              3<i> weeks</i>
            </div>
            <div className="l">From first screen to handoff</div>
          </div>
        </div>
        <ol className="bts">
          <li>
            <div>
              <h3>Easier to use</h3>
              <p>People found their way around faster, because the app worked like the rest of their iPhone.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>Easier to find content</h3>
              <p>Chips, the filter sheet and clearer home rows made it quicker to get to something worth watching.</p>
            </div>
          </li>
          <li>
            <div>
              <h3>What I took from it</h3>
              <p>
                On a platform with strong conventions, the most creative move can be to follow them closely, and then
                push one idea, here Liquid Glass, further than anyone expects.
              </p>
            </div>
          </li>
        </ol>
        <div className="end">
          <span className="small">Filmnet · iOS</span>
          <button type="button" className="pill glass" onClick={onClose}>
            Close case study
          </button>
        </div>
      </Card>
    </div>
  );
}
