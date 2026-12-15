import { useState } from "react";
import Pendulum from "./Pendulum";
import { SlidersHorizontal } from "lucide-react";
import { Formula } from "./Common";

const options: Record<string, [string, string, number, number, number]> = {
  "3.1": ["الموقع القطبي", "الزاوية", 0, 360, 150],
  "3.4": ["مركّبتا متجه", "الزاوية", 0, 360, 35],
  "4.3": ["مسار كرة بسرعة ابتدائية 20 م/ث", "زاوية الانطلاق", 5, 85, 43],
  "5.7": ["تحليل وزن جسم على منحدر", "زاوية الميل", 0, 60, 30],
  "7.4": ["الشغل الخارجي لشدّ نابض ببطء", "الاستطالة بالسنتيمتر", 0, 20, 12],
  "8.1": ["الطاقة المخزّنة في نابض", "الاستطالة بالسنتيمتر", 0, 20, 15],
  "9.2": ["دفع محصّلة ثابتة المقدار", "مدة التأثير بالثواني", 1, 10, 4],
  "10.6": ["عزم قوة مقدارها 20 نيوتن", "الزاوية مع الذراع", 0, 180, 65],
};
export default function Diagram({ id }: { id: string }) {
  const config = options[id];
  const [t, set] = useState(config?.[4]);
  if (id === "5.4")
    return (
      <figure className="demo">
        <figcaption>الوزن والشدّ في البندول</figcaption>
        <Pendulum mini />
      </figure>
    );
  if (!config) return null;
  const [title, label, min, max] = config;
  const a = (t * Math.PI) / 180,
    c = Math.cos(a),
    s = Math.sin(a);
  const round = (x: number) => Number(x.toFixed(2));
  let shape, eq;
  const gold = "var(--gold)",
    mint = "var(--mint)",
    sub = "var(--sub)";
  const axis = <path d="M28 20V205H447" stroke={sub} />;
  const arrow = (x: number, y: number, X: number, Y: number, color: string) => (
    <g stroke={color} strokeWidth="3">
      <path d={`M${x} ${y}L${X} ${Y}`} />
      {Math.hypot(x - X, y - Y) > 12 && (
        <path
          d="M-8 -4L0 0L-8 4"
          transform={`translate(${X} ${Y}) rotate(${(Math.atan2(Y - y, X - x) * 180) / Math.PI})`}
        />
      )}
    </g>
  );
  if (id === "4.3") {
    const range = 80 * s * c,
      h = 20 * s * s;
    shape = (
      <>
        {axis}
        <path
          d={`M28 205q${5 * range} ${-20 * h} ${10 * range} 0`}
          stroke={gold}
          strokeWidth={3}
        />
        <path
          stroke={sub}
          strokeDasharray="4 4"
          d={`M${28 + range * 5} 205v${-10 * h}`}
        />
        <circle cx={28 + range * 5} cy={205 - h * 10} r={7} fill={gold} />
        {arrow(28, 205, 28 + 72 * c, 205 - 72 * s, mint)}
      </>
    );
    eq =
      "R=" +
      round(range) +
      "\\,\\mathrm m,\\quad h_{max}=" +
      round(h) +
      "\\,\\mathrm m,\\quad g=10\\,\\mathrm{m/s^2}";
  } else if (id === "5.7") {
    shape = (
      <g transform={`translate(238 105) rotate(${-t})`}>
        <path d="M-111 20H111" stroke={sub} strokeWidth="2" />
        <rect
          x="-25"
          y="-20"
          width="50"
          height="40"
          fill="var(--raised)"
          stroke={sub}
        />
        {arrow(0, 0, -100 * s, 100 * c, gold)}
        {arrow(0, 0, -100 * s, 0, mint)}
        {arrow(0, 0, 0, 100 * c, mint)}
      </g>
    );
    eq =
      "W=100\\,\\mathrm N,\\quad W_{\\parallel}=" +
      round(100 * s) +
      "\\,\\mathrm N,\\quad W_{\\perp}=" +
      round(100 * c) +
      "\\,\\mathrm N";
  } else if (id === "10.6") {
    shape = (
      <>
        <path d="M33 180H422" stroke={sub} strokeDasharray="6 6" />
        <path d="M33 180H255" stroke={sub} strokeWidth={9} />
        <circle cx={33} cy={180} r={10} fill={mint} />
        {arrow(255, 180, 255 + 135 * c, 180 - 135 * s, gold)}
        {arrow(255, 180, 255, 180 - 135 * s, mint)}
      </>
    );
    eq =
      "r=1\\,\\mathrm m,\\quad \\tau=" + round(20 * s) + "\\,\\mathrm{N\\,m}";
  } else if (id === "7.4" || id === "8.1" || id === "9.2") {
    const force = id === "9.2",
      x = (force ? 38 : 19) * t,
      y = force ? 140 : 8 * t;
    shape = (
      <>
        {axis}
        <path
          d={`M28 205L28 ${force ? 65 : 205}L${28 + x} ${205 - y}v${y}Z`}
          fill={gold}
          fillOpacity=".17"
          stroke={gold}
          strokeWidth="2"
        />
        <text x="36" y="32" fill={sub}>
          F (N)
        </text>
        <text x={385} y={228} fill={sub}>
          {force ? "t (s)" : "x (cm)"}
        </text>
      </>
    );
    eq = force
      ? "F=14\\,\\mathrm N,\\quad J=" + 14 * t + "\\,\\mathrm{N\\,s}"
      : "k=200\\,\\mathrm{N/m},\\quad U_s=" +
        round((t * t) / 100) +
        "\\,\\mathrm J";
  } else {
    shape = (
      <g transform="translate(230 120)">
        <path d="M-180 0H180M0 -112V112" stroke={sub} />
        <circle r="100" stroke={sub} strokeDasharray="4 6" opacity=".5" />
        <path
          d={`M${100 * c} 0V${-100 * s}H0`}
          stroke={mint}
          strokeDasharray="4 3"
        />
        {arrow(0, 0, 100 * c, -100 * s, gold)}
        <text x="190" y="5" fill={sub}>
          x
        </text>
        <text x="7" y="-104" fill={sub}>
          y
        </text>
      </g>
    );
    eq = "r=10,\\quad x=" + round(10 * c) + ",\\quad y=" + round(10 * s);
  }
  return (
    <figure className="demo blueprint">
      <figcaption>
        <SlidersHorizontal size={20} />
        {title}
      </figcaption>
      <svg
        className="diagram"
        viewBox="0 0 460 240"
        fill="none"
        aria-label={title}
      >
        {shape}
      </svg>
      <label>
        {label}{" "}
        <bdi>
          {t}
          {label.includes("زاوية") ? "°" : ""}
        </bdi>
        <input
          type="range"
          dir="ltr"
          min={min}
          max={max}
          value={t}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
      <Formula value={eq} />
    </figure>
  );
}
