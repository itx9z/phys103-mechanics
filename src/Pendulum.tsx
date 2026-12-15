import { useRef, useState, useEffect } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const rad = Math.PI / 180,
  length = 260;
const point = (a: number, r = length) => [
  300 + r * Math.sin(a * rad),
  44 + r * Math.cos(a * rad),
];
const arc = (a: number, b: number, r: number) =>
  "M" +
  point(a, r) +
  " A" +
  r +
  " " +
  r +
  " 0 0 " +
  (a > b ? 1 : 0) +
  " " +
  point(b, r);
export default function Pendulum({ mini = false }: { mini?: boolean }) {
  const [angle, setAngle] = useState(-42);
  const [play, setPlay] = useState(false);
  const [step, setStep] = useState(false);
  const vel = useRef(0);
  const drag = useRef(false);
  const theta = useRef(-42 * rad);
  const move = (a: number) => {
    vel.current = 0;
    theta.current = a * rad;
    setAngle(a);
    setPlay(false);
  };
  // Symplectic integration of a 2.5 m simple pendulum, fixed substeps.
  function advance(dt: number) {
    const n = Math.ceil(dt * 240);
    for (let i = 0; i < n; i++) {
      vel.current -= (((dt / n) * 9.8) / 2.5) * Math.sin(theta.current);
      theta.current += (dt / n) * vel.current;
    }
    setAngle(theta.current / rad);
  }
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function change() {
      setStep(media.matches);
      if (media.matches) setPlay(false);
    }
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!play) return;
    let last = performance.now(),
      handle = 0;
    function tick(now: number) {
      advance(Math.min(0.04, (now - last) / 1000));
      last = now;
      handle = requestAnimationFrame(tick);
    }
    handle = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(handle);
  }, [play]);
  const [x, y] = point(angle);
  const rounded = Math.round(Math.abs(angle));
  const [tx, ty] = point(angle / 2, 111);
  const reset = () => move(-42);
  const label = step ? "تقديم خطوة" : play ? "إيقاف مؤقت" : "تشغيل البندول";
  return (
    <div className={"physics " + (mini ? "mini" : "")}>
      <svg
        viewBox="0 0 600 396"
        aria-label="بندول بسيط، اسحب الكرة لتغيير الزاوية"
        className="lab"
      >
        <defs>
          <radialGradient id="metal" cx=".3" cy=".23" r=".79" fx=".26" fy=".19">
            {[
              "#fffff6",
              "#fff5b5",
              "#ffda72",
              "#ffb531",
              "#cf7009",
              "#8c4107",
              "#582508",
              "#b7610a",
              "#ffcb56",
            ].map((c, i) => (
              <stop
                key={i}
                offset={[0, 0.11, 0.26, 0.51, 0.74, 0.87, 0.94, 0.98, 1][i]}
                stopColor={c}
              />
            ))}
          </radialGradient>
          <radialGradient id="mist">
            <stop stopColor="#ffba38" stopOpacity=".23" />
            <stop offset="1" stopColor="#ffb41d" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="ghost" cx=".25" cy=".22" r=".85">
            <stop stopColor="#cadcfb" stopOpacity=".36" />
            <stop offset=".72" stopColor="#7087ab" stopOpacity=".14" />
            <stop offset="1" stopColor="#8094bc" stopOpacity=".04" />
          </radialGradient>
          <linearGradient id="steel">
            <stop stopColor="#566582" />
            <stop offset=".34" stopColor="#f0f1ed" />
            <stop offset=".61" stopColor="#657083" />
            <stop offset="1" stopColor="#232d42" />
          </linearGradient>
          <filter id="grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency=".72"
              numOctaves="3"
              stitchTiles="stitch"
            />
          </filter>
          <clipPath id="sphere">
            <circle r="41.5" />
          </clipPath>
        </defs>
        <g className="construction" fill="none">
          {[
            [61, 104],
            [519, 58],
            [558, 285],
            [211, 354],
            [184, 32],
            [428, 324],
            [33, 259],
          ].map(([a, b]) => (
            <path key={a} d={`M${a - 4} ${b}h8m-4 -4v8`} />
          ))}
          <path d="M196 44H404 M300 25V356" strokeDasharray="4 6" />
          <path d={arc(-54, 54, 260)} strokeDasharray="5 6" strokeWidth="1.5" />
          <path d={arc(-55, 55, 308)} opacity=".42" />
          {Array.from({ length: 111 }, (_, i) => (
            <path
              opacity={i % 5 ? 0.45 : 1}
              key={i}
              d={
                "M" +
                point(i - 55, 302) +
                "L" +
                point(i - 55, i % 5 ? 299 : i % 10 ? 296 : 290)
              }
            />
          ))}
          {[-42, -21, 0, 21, 42].map((a, i) => (
            <g key={a} opacity={[0.38, 0.46, 0.8, 0.56, 0.75][i]}>
              <path d={"M300 44L" + point(a, 227)} strokeDasharray="4 6" />
              <circle
                cx={point(a)[0]}
                cy={point(a)[1]}
                r="33"
                fill="url(#ghost)"
                strokeDasharray="3 3"
              />
            </g>
          ))}
        </g>
        <path
          d={
            "M300 44L" +
            point(0, 82) +
            arc(0, angle, 82).replace("M" + point(0, 82), "") +
            "Z"
          }
          fill="var(--gold)"
          opacity=".09"
        />
        <path
          d={arc(0, angle, 82)}
          stroke="var(--gold)"
          strokeWidth="1.6"
          fill="none"
        />
        <g transform={`translate(300 44) rotate(${-angle})`}>
          <path stroke="#7e521c" strokeWidth="3.3" d="M0 0V224" />
          <path stroke="#ffdb87" strokeWidth="1.7" d="M0 0V224" />
          <rect
            x="-6"
            width="12"
            y="210"
            height="14"
            rx="3"
            fill="url(#steel)"
          />
          <rect
            x="-9"
            width="18"
            y="217"
            height="6"
            rx="2"
            fill="url(#steel)"
          />
        </g>
        <g transform="translate(300 44)">
          <rect
            x="-56"
            y="-10"
            width="112"
            height="6"
            rx="3"
            fill="url(#steel)"
          />
          <circle r="12" fill="url(#steel)" />
          <circle r="9" fill="#263145" />
          <circle r="5" fill="url(#metal)" />
        </g>
        <g
          direction="ltr"
          fontSize="20"
          fontFamily="Georgia,serif"
          fill="var(--gold)"
          fontStyle="italic"
        >
          <text
            x={angle < -18 ? tx : angle > 18 ? tx : 355}
            y={ty + 6}
            textAnchor="middle"
          >
            θ = {rounded}°
          </text>
          <text
            x={point(angle, 150)[0] + (angle < 0 ? -23 : 17)}
            y={point(angle, 150)[1] - 5}
            fill="var(--sub)"
          >
            L
          </text>
          <g transform={`translate(${x} ${y})`}>
            <circle r="103" fill="url(#mist)" />
            <path
              d="M0 40v43m-5 -8l5 9 5 -9"
              stroke="var(--gold)"
              fill="none"
              strokeWidth="2"
            />
            <text x="12" y="75">
              mg
            </text>
            <g
              role="slider"
              tabIndex={0}
              aria-valuemin={-54}
              aria-valuemax={54}
              aria-valuenow={Math.round(angle)}
              aria-label="زاوية البندول بالدرجات"
              className="bob"
              onKeyDown={(e) => {
                if (e.key.startsWith("Arrow")) {
                  e.preventDefault();
                  move(
                    Math.max(
                      -54,
                      Math.min(
                        54,
                        angle +
                          (["ArrowLeft", "ArrowDown"].includes(e.key) ? -2 : 2),
                      ),
                    ),
                  );
                }
              }}
              onPointerDown={(e) => {
                drag.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                move(angle);
              }}
              onLostPointerCapture={() => (drag.current = false)}
              onPointerMove={(e) => {
                if (!drag.current) return;
                const box =
                  e.currentTarget.ownerSVGElement!.getBoundingClientRect();
                const a = Math.asin(
                  Math.min(
                    0.805,
                    Math.max(
                      -0.805,
                      (((e.clientX - box.left) / box.width) * 600 - 300) /
                        length,
                    ),
                  ),
                );
                move(a / rad);
              }}
            >
              <circle
                r="42"
                fill="url(#metal)"
                stroke="#ffda83"
                strokeWidth=".6"
              />
              <g
                clipPath="url(#sphere)"
                opacity=".2"
                style={{ mixBlendMode: "soft-light" }}
              >
                <rect
                  x="-44"
                  y="-44"
                  width="88"
                  height="88"
                  filter="url(#grain)"
                />
              </g>
            </g>
          </g>
        </g>
      </svg>
      <div className="simControls">
        <button
          className="simPlay"
          aria-label={label}
          title={label}
          onClick={() => {
            if (Math.abs(angle) < 0.1 && !vel.current) reset();
            if (step) advance(0.16);
            else setPlay(!play);
          }}
        >
          {play ? (
            <Pause size={16} fill="currentColor" />
          ) : (
            <Play size={16} fill="currentColor" />
          )}
        </button>
        <button
          onClick={reset}
          title="إعادة ضبط البندول"
          aria-label="إعادة ضبط البندول"
        >
          <RotateCcw size={17} />
        </button>
      </div>
      {mini && (
        <p>
          اسحب الكرة ثم اضغط التشغيل. يتجه وزن الكرة إلى أسفل دائمًا، بينما يتجه
          شدّ الخيط نحو نقطة التعليق. عند القاع تبلغ السرعة أقصاها.
        </p>
      )}
    </div>
  );
}
