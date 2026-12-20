"use client";
import { useState, useRef, useEffect } from "react";
const scenes = [
  [
    "2 short",
    5,
    4,
    "Reserved",
    0,
    "Two short. Five available at the warehouse.",
    "Reserve 2 from warehouse →",
  ],
  [
    "Reserved",
    3,
    4,
    "Reserved",
    2,
    "Two reserved. Sales can’t sell them twice.",
    "Confirm transfer to shop →",
  ],
  [
    "Ready to ship",
    3,
    6,
    "To ship",
    6,
    "All six are ready. No call needed.",
    "Dispatch order →",
  ],
  [
    "Dispatched",
    3,
    0,
    "Shipped",
    6,
    "Six shipped. Sales and packing see the same update.",
    "Try it yourself →",
  ],
];

const times = [2100, 2400, 2600];
export default function Dashboard({ quote }: { quote: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0),
    [auto, setAuto] = useState(false),
    [visible, setVisible] = useState(false),
    [version, setVersion] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const model = useRef<ReturnType<typeof import("./street").street>>();
  const current = useRef(0);
  useEffect(() => {
    current.current = step;
    model.current?.advance(step);
  }, [step]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let active = true;
    import("./street")
      .then(({ street }) => {
        if (active && scene.current)
          model.current = street(scene.current, current.current);
      })
      .catch(() => {});
    return () => {
      active = false;
      model.current?.dispose();
      model.current = undefined;
    };
  }, []);
  // Each step owns its clock so cleanup cannot overwrite the next duration.
  const clock = useRef({ remaining: times[0] });
  function go(n: number, run: boolean) {
    clock.current = { remaining: times[n] ?? 0 };
    setStep(n);
    setAuto(run && n < 3);
    setVersion((v) => v + 1);
  }
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    setAuto(!motion.matches);
    function stop() {
      if (motion.matches) setAuto(false);
    }
    function check() {
      const r = root.current!.getBoundingClientRect();
      setVisible(
        !document.hidden &&
          Math.min(innerHeight, r.bottom) - Math.max(0, r.top) >=
            Math.min(innerHeight, r.height) * 0.72,
      );
    }
    check();
    motion.addEventListener("change", stop);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("resize", check);
    window.addEventListener("scroll", check, { passive: true });
    return () => {
      motion.removeEventListener("change", stop);
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("resize", check);
      window.removeEventListener("scroll", check);
    };
  }, []);
  useEffect(() => {
    if (!auto || !visible || step === 3) return;
    const active = clock.current;
    const start = performance.now();
    const left = active.remaining;
    const timer = setTimeout(() => go(step + 1, true), left);
    return () => {
      clearTimeout(timer);
      active.remaining = Math.max(0, left - (performance.now() - start));
    };
  }, [auto, visible, step]);
  return (
    <div
      className="illustration dispatch"
      id="demo"
      ref={root}
      data-step={step}
    >
      <div className="dashTop">
        <b>
          <i></i> Order demo
        </b>
        <div className="playbar">
          <button
            id="play"
            onClick={() => (step === 3 ? go(0, true) : setAuto(!auto))}
          >
            {step === 3 ? "↻ Replay" : auto ? "Ⅱ Pause" : "▶ Play"}
          </button>
          <button id="reset" onClick={() => go(0, false)}>
            Reset
          </button>
        </div>
      </div>
      <div className="meter" aria-hidden="true">
        <div
          key={version + "-" + step}
          id="fill"
          style={
            {
              transform: "scaleX(" + step / 3 + ")",
              animation:
                step === 3
                  ? "none"
                  : `hcProgress ${times[step]}ms linear forwards`,
              animationPlayState: auto && visible ? "running" : "paused",
              "--end": (step + 1) / 3,
            } as React.CSSProperties
          }
        ></div>
      </div>
      <div className="scene" ref={scene} aria-hidden="true">
        <svg viewBox="0 0 520 176" aria-hidden="true">
          <defs>
            <linearGradient id="sky" x2="0" y2="1">
              <stop stopColor="#ffcea2" />
              <stop offset="1" stopColor="#fff1d9" />
            </linearGradient>
            <g id="tree">
              <path d="M0 0v-35" stroke="#264437" strokeWidth="4" />
              <path
                fill="#58916b"
                d="M0 -35q-10-13-22 2l18 1-12 10Q-3-21 0-30q6 10 17 8l-13-11 17 1q-6-12-18-6l6-11Q-3-45 0-35"
              />
            </g>
            <g id="pkg">
              <path d="M0 0h17v16H0" fill="#da7d3e" />
              <path d="M6 0h5v6H6" fill="#ffedba" />
            </g>
          </defs>
          <rect width="520" height="176" fill="url(#sky)" />
          <circle cx="359" cy="55" r="30" fill="#fff3b3" />
          <path
            className="clouds"
            fill="#fff8e8"
            d="M155 37q2-10 13-10a17 17 0 0 1 32-2q15-3 18 12Zm245-13q2-8 12-8a12 12 0 0 1 22 1q8 0 10 7Z"
          />
          <path
            d="M0 95Q105 44 165 85Q210 49 261 85Q315 54 345 80Q444 30 520 74V128H0"
            fill="#d0c7a0"
          />
          <path
            d="M0 106Q105 73 160 97Q210 68 300 98Q412 55 520 100V123H0"
            fill="#9db498"
          />
          <path d="M0 108H520V146H0" fill="#80b6ad" />
          <path
            d="M163 116h25m48 6h50m48-8h19m-57 13h33"
            stroke="#d3e3ca"
            strokeWidth="2"
          />
          <g stroke="#fff3d9" strokeWidth="2" fill="none">
            <path d="M128 104L220 51L273 104L323 51L407 104M164 104L220 51L248 104M300 104L323 51L375 104" />
            <path strokeWidth="5" d="M220 115V46M323 115V46M120 104H410" />
          </g>
          <use href="#tree" x="154" y="132" />
          <use href="#tree" x="379" y="130" />
          <rect y="132" width="520" height="44" fill="#fbefcc" />
          <rect y="140" width="520" height="29" fill="#345749" />
          <path
            d="M0 157H520"
            stroke="#fff8df"
            strokeDasharray="16 12"
            strokeWidth="2"
          />
          <g transform="translate(19 60)">
            <path fill="#fff6e3" d="M0 16L54 -8L108 16V75H0Z" />
            <path
              d="M-4 16L54 -10L112 16"
              stroke="#164738"
              strokeWidth="7"
              fill="none"
            />
            <rect x="12" y="29" width="84" height="46" fill="#396859" />
            <path d="M12 34H96M12 40H96" stroke="#81a493" strokeWidth="3" />
            <use href="#pkg" x="19" y="59" />
            <use href="#pkg" x="38" y="59" />
            <use href="#pkg" x="57" y="59" />
            <g className="load">
              <use href="#pkg" x="19" y="41" />
              <use href="#pkg" x="38" y="41" />
            </g>
          </g>
          <g transform="translate(397 66)">
            <rect width="101" height="69" fill="#fff6dc" />
            <rect x="8" y="24" width="85" height="45" fill="#184438" />
            <path d="M65 25V69" stroke="#fff6dc" strokeWidth="4" />
            <path d="M0 0H101L108 23H-7Z" fill="#f56838" />
            <path
              d="M18 0L13 23M50 0V23M82 0L87 23"
              stroke="#fff4d5"
              strokeWidth="14"
            />
            <g className="shelf">
              <use href="#pkg" x="12" y="52" />
              <use href="#pkg" x="31" y="52" />
              <use href="#pkg" x="12" y="35" />
              <use href="#pkg" x="31" y="35" />
              <g className="incoming">
                <use href="#pkg" x="49" y="35" />
                <use href="#pkg" x="49" y="52" />
              </g>
            </g>
          </g>
          <g id="truck">
            <ellipse cx="41" cy="44" rx="42" ry="4" fill="#102d2466" />
            <rect width="55" height="36" rx="4" fill="#ff652d" />
            <path d="M55 10H72L84 24V36H55Z" fill="#fff8e2" />
            <path d="M61 14H70L78 24H61Z" fill="#1b473a" />
            <path
              d="M14 18h22m-7-8 8 8-8 8"
              fill="none"
              stroke="#fff6da"
              strokeWidth="4"
            />
            <g fill="#fcf4d5" stroke="#132e29" strokeWidth="5">
              <circle cx="15" cy="36" r="6" />
              <circle cx="68" cy="36" r="6" />
            </g>
          </g>
        </svg>
      </div>
      <div className="panel">
        <div className="dashTop">
          <b>Order #1044</b>
          <span id="state" key={step}>
            {scenes[step][0]}
          </span>
        </div>
        <div className="sub">George Town · 6 boxes requested</div>
        <div className="stocks">
          <div>
            Warehouse
            <strong id="wh" key={step}>
              {scenes[step][1]}
            </strong>
          </div>
          <div>
            Shop
            <strong id="sh" key={step}>
              {scenes[step][2]}
            </strong>
          </div>
          <div id="bucket">
            <span id="label" key={"label-" + step}>
              {scenes[step][3]}
            </span>
            <strong id="held" key={step}>
              {scenes[step][4]}
            </strong>
          </div>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <p id="info" key={step}>
            {scenes[step][5]}
          </p>
        </div>
        <button
          className="btn"
          id="act"
          onPointerDown={() => setAuto(false)}
          onFocus={(e) => {
            if (e.target.matches(":focus-visible")) setAuto(false);
          }}
          onClick={() => go((step + 1) % 4, false)}
        >
          {scenes[step][6]}
        </button>
        <a className="under" id="orderQuote" onClick={quote} href="#brief">
          Estimate my order tracker ↗
        </a>
        <div className="dashFoot">
          <span id="stepNo">
            {step === 3 ? "Order complete" : `Step ${step + 1} of 3`}
          </span>
          <span>Sample data · No messages sent</span>
        </div>
      </div>
    </div>
  );
}
