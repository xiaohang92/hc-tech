import { useState, useRef, useEffect } from "react";

function Villa() {
  return (
    <svg
      viewBox="0 0 420 330"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="420" height="330" fill="#f6bc78" />
      <circle cx="281" cy="97" r="63" fill="#fff1bd" />
      <path d="M0 95Q80 55 189 129T420 105V330H0" fill="#d68051" />
      <path d="M0 186Q210 190 420 76V330H0" fill="#7b995d" />
      <path d="M0 194Q132 108 420 170V330H0" fill="#326757" />
      <path d="M-10 260H430V340H-10" fill="#6abbb4" />
      <path d="M0 260H420L262 317H0" fill="#298782" />
      <path d="M132 261V131H360V261" fill="#feebc5" />
      <path d="M132 131L203 94H385L360 131" fill="#ce5c33" />
      <path d="M360 261V131L385 94V244" fill="#ad4d30" />
      <path
        d="M155 260V205a36 36 0 0 1 72 0V260M252 260V205a36 36 0 0 1 72 0V260"
        fill="#133f37"
      />
      <path
        d="M169 260V205q0-22 18-30V260M266 260V205q0-22 18-30V260"
        fill="#45706a"
      />
      <path d="M14 260V175L152 175V260" fill="#ee8651" />
      <path d="M7 175L43 151H173L152 175" fill="#ffdaa2" />
      <path d="M32 260V205H135V260" fill="#173d34" />
      <path stroke="#be7645" strokeWidth="6" d="M66 205V260M102 205V260" />
      <path d="M0 260H390L365 271H0" fill="#ffdfac" />
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={
            i ? "translate(408 139) scale(-.59 .59)" : "translate(73 70)"
          }
        >
          <path
            d="M-30 196Q-33 54 0 0"
            stroke="#153f34"
            strokeWidth="10"
            fill="none"
          />
          {[-98, -61, -26, 5, 40, 79, 113, 155].map((a) => (
            <path
              key={a}
              transform={"rotate(" + a + ")"}
              d="M0 0Q40 -40 95 11L58 -2L63 5L31 -3L38 4Z"
              fill="#124939"
            />
          ))}
        </g>
      ))}
      <path
        stroke="#ffe9b0"
        strokeWidth="3"
        d="M76 292h61m89 5h35m40 19h43m-188-9h29m153-23h32"
      />
    </svg>
  );
}

export function Website() {
  const host = useRef<HTMLDivElement>(null);
  const rig = useRef<ReturnType<typeof import("./devices").devices>>();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    const img = new Image();
    const svg = host
      .current!.parentElement!.querySelector("svg")!
      .cloneNode(true) as SVGElement;
    svg.setAttribute("width", "840");
    svg.setAttribute("height", "660");
    img.src =
      "data:image/svg+xml;charset=utf-8," +
      encodeURIComponent(new XMLSerializer().serializeToString(svg));
    Promise.all([img.decode(), import("./devices")])
      .then(([, module]) => {
        if (!active || !host.current) return;
        rig.current = module.devices(host.current, img, () => setDone(true));
        if (rig.current) {
          setReady(true);
          setDone(false);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
      rig.current?.dispose();
      rig.current = undefined;
    };
  }, []);
  const [take, replay] = useState(0);
  const [done, setDone] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    rig.current?.pause(paused);
  }, [paused, ready]);
  return (
    <div className="webStage" data-ready={ready}>
      <div ref={host} className="deviceScene" aria-hidden="true" />
      <div key={take} aria-hidden="true" className="film" data-paused={paused}>
        <div
          className="orbit"
          onAnimationEnd={(e) => {
            if (e.animationName === "dolly") setDone(true);
          }}
        >
          <div className="monitor">
            <div className="foot" />
            <div className="stem" />
            <div className="rim" />

            <div className="desktopSite">
              <div className="chromeLine">
                ● ● ● <span>rumah.example</span>
              </div>
              <div className="villaArt">
                <Villa />
              </div>
              <div className="siteWords">
                <b>✳ Rumah</b>
                <strong>
                  Stay a<br />
                  little
                  <br />
                  longer.
                </strong>
                <span>Check dates ↗</span>
              </div>
            </div>
          </div>
          <div className="handset">
            <div className="metal" />
            <div className="phoneSite">
              <i className="lens" />
              <b>✳ Rumah</b>
              <Villa />
              <strong>Stay a little longer.</strong>
              <span>Check dates ↗</span>
            </div>
            <div className="tapRing" />
          </div>
          <div className="leadNotice">
            <b>✓</b>
            <div>
              New enquiry <small>Two guests · 3 nights</small>
            </div>
          </div>
        </div>
      </div>
      <div className="filmControls">
        <button hidden={done} onClick={() => setPaused(!paused)}>
          {paused ? "▶ Resume" : "Ⅱ Pause"}
        </button>
        <button
          onClick={() => {
            rig.current?.replay();
            setDone(false);
            setPaused(false);
            replay(take + 1);
          }}
        >
          ↻ Replay
        </button>
      </div>
    </div>
  );
}

// One short walkthrough when visible. Any user action takes over immediately.
function useTour(sequence: number[], initial = 0) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(initial);
  const manual = useRef(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>,
      i = 0;
    const watch = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        function next() {
          if (manual.current || i >= sequence.length) return;
          setStep(sequence[i++]);
          timer = setTimeout(next, 1350);
        }
        if (entry.isIntersecting) timer = setTimeout(next, 950);
      },
      { threshold: 0.55 },
    );
    watch.observe(ref.current!);
    return () => {
      watch.disconnect();
      clearTimeout(timer);
    };
  }, [sequence]);
  function choose(n: number) {
    manual.current = true;
    setStep(n);
  }
  return { ref, step, choose };
}
const visits = [1, 2],
  flavours = [1, 2, 0],
  repairs = [76, 32, 94],
  routes = [1, 2, 3],
  sales = [1, 2];
function Booking() {
  const { ref, step, choose } = useTour(visits);
  const [night, setNight] = useState(3);
  return (
    <div ref={ref} className="toy booking">
      <div className="panorama">
        <Villa />
      </div>
      <div className="resort">✳ Rumah</div>
      <div className="reservation" key={step}>
        {step === 2 ? (
          <>
            <b>✓ Enquiry in your inbox</b>
            <span>Villa for 2 · {night} nights</span>
            <button onClick={() => choose(0)}>Try another stay ↻</button>
          </>
        ) : (
          <>
            <b>Plan your stay</b>
            <div className="nightRow">
              {[2, 3, 5].map((n) => (
                <button
                  key={n}
                  aria-pressed={n === night && step === 1}
                  onClick={() => {
                    setNight(n);
                    choose(1);
                  }}
                >
                  {n} nights
                </button>
              ))}
            </div>
            <button onClick={() => choose(2)}>
              Enquire for {night} nights ↗
            </button>
          </>
        )}
      </div>
    </div>
  );
}
function Shop() {
  const { ref, step, choose } = useTour(flavours);
  const [qty, setQty] = useState(0);
  const names = ["Peach", "Lime", "Berry"];
  return (
    <div ref={ref} className="toy popShop" data-flavour={step}>
      <div className="popCan" key={step}>
        <b>Fizz.</b>
        <i>✳</i>
        {names[step]}
      </div>
      <div className="flavours">
        <b>Pick a flavour</b>
        <div>
          {names.map((n, i) => (
            <button
              key={n}
              aria-label={n}
              aria-pressed={step === i}
              onClick={() => choose(i)}
            />
          ))}
        </div>
        <button
          onClick={() => {
            choose(step);
            setQty(qty + 1);
          }}
        >
          Add {names[step]} · RM 8
        </button>
        {qty > 0 ? (
          <button className="basket" key={qty} onClick={() => setQty(0)}>
            Bag ({qty}) · RM {qty * 8} ×
          </button>
        ) : (
          <span>330 ml · Sparkling fruit</span>
        )}
      </div>
    </div>
  );
}
function Repair() {
  const { ref, step, choose } = useTour(repairs, 20);
  return (
    <div ref={ref} className="toy restore">
      <div className="compare">
        <b>Before</b>
        <b>After</b>
      </div>
      <div className="fixedPage">
        <span>✽</span>
        <b>Fresh blooms.</b>
        <strong>Order a bouquet ↗</strong>
      </div>
      <div className="fault" style={{ clipPath: "inset(0 " + step + "% 0 0)" }}>
        <span>⚠</span>
        <b>Order form unavailable</b>
        <strong>Try again later</strong>
      </div>
      <div className="splitLine" style={{ left: 100 - step + "%" }}>
        ↔
      </div>
      <input
        aria-label="Reveal repaired website"
        type="range"
        min="0"
        max="100"
        value={step}
        onChange={(e) => choose(+e.target.value)}
      />
      <small>Drag to see the fix ↔</small>
    </div>
  );
}
function Workflow() {
  const { ref, step, choose } = useTour(routes);
  const list = ["New request", "Sheet updated", "Sales notified"];
  return (
    <div ref={ref} className="toy flow">
      <b>Cleaning quote · #024</b>
      <div className="conveyor">
        {list.map((label, i) => (
          <button
            key={label}
            className={step > i ? "arrived" : ""}
            onClick={() => choose(i + 1)}
          >
            <span>{["✉", "▦", "♟"][i]}</span>
            {label}
            {step > i ? " ✓" : ""}
          </button>
        ))}
        <i style={{ left: (step === 0 ? 0 : step * 33.33 - 16.66) + "%" }} />
      </div>
      <button onClick={() => choose((step + 1) % 4)}>
        {
          [
            "Submit request →",
            "Save to sheet →",
            "Notify sales →",
            "Run again ↻",
          ][step]
        }
      </button>
    </div>
  );
}
function Sync() {
  const { ref, step, choose } = useTour(sales);
  return (
    <div className="toy synchronise" ref={ref}>
      <b>One sale. Two records.</b>
      <div className="ledgers" key={step}>
        {["Shop", "Accounts"].map((n) => (
          <div key={n}>
            {n}
            <strong>RM {step * 48}</strong>
            <div className="bars">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <i key={i} style={{ height: (step > i ? 100 : 9) + "%" }} />
              ))}
            </div>
          </div>
        ))}
        <span>⇄</span>
      </div>
      <button onClick={() => choose(step === 6 ? 0 : step + 1)}>
        {step === 6 ? "Reset sales ↻" : "Record RM 48 sale +"}
      </button>
    </div>
  );
}
export function Example({ index }: { index: number }) {
  return index === 0 ? (
    <Booking />
  ) : index === 1 ? (
    <Shop />
  ) : index === 3 ? (
    <Repair />
  ) : index === 4 ? (
    <Workflow />
  ) : (
    <Sync />
  );
}
