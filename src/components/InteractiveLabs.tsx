import React, { useState } from 'react';
import type { InteractiveLabType } from '../types/course';
import { RichText } from './MathTex';

interface LabProps {
  type: InteractiveLabType;
  title?: string;
  prompt?: string;
}

export const InteractivePhysicsLab: React.FC<LabProps> = ({ type, title, prompt }) => {
  return (
    <section className="lab-workbench" aria-label={title || 'مختبر الفيزياء التفاعلي'}>
      {title && (
        <div className="lab-workbench__header">
          <h3 className="lab-workbench__title">{title}</h3>
          <span className="lab-workbench__tag">محاكاة تفاعلية حية</span>
        </div>
      )}
      {prompt && (
        <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBlock: '0 0.85rem' }}>
          <RichText text={prompt} />
        </p>
      )}
      {type === 'inclined-plane' && <InclinedPlaneLab />}
      {type === 'projectile-strobe' && <ProjectileStrobeLab />}
      {type === 'kinematics-1d' && <Kinematics1DLab />}
      {type === 'vector-addition' && <VectorAdditionLab />}
      {type === 'circular-banked' && <CircularBankedLab />}
      {type === 'energy-conservation' && <EnergyConservationLab />}
      {type === 'collision-1d' && <Collision1DLab />}
      {type === 'torque-rotation' && <TorqueRotationLab />}
    </section>
  );
};

/* 1. Inclined Plane Free-Body Diagram Explorer (Hero + Ch 5.8) */
const InclinedPlaneLab: React.FC = () => {
  const [angle, setAngle] = useState(28);
  const [mass, setMass] = useState(4);
  const [mu, setMu] = useState(0.35);

  const g = 9.8;
  const rad = (angle * Math.PI) / 180;
  const weight = mass * g;
  const fgSin = weight * Math.sin(rad);
  const fgCos = weight * Math.cos(rad);
  const normal = fgCos;
  const fsMax = mu * normal;
  const isSliding = fgSin > fsMax;
  const friction = isSliding ? mu * 0.85 * normal : fgSin;
  const accel = isSliding ? (fgSin - friction) / mass : 0;

  // SVG coordinates (left-down incline)
  const cx = 210;
  const cy = 135;
  const scale = 1.35;
  const nLen = Math.min(78, normal * scale);
  const sinLen = Math.min(78, fgSin * scale);
  const fLen = Math.min(78, friction * scale);
  const wLen = Math.min(82, weight * scale);

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 230" className="lab-svg" role="img" aria-label="مخطط الجسم الحر على مستوى مائل">
          <defs>
            <marker id="arr-primary" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--color-primary)" />
            </marker>
            <marker id="arr-force" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--color-force)" />
            </marker>
            <marker id="arr-success" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--color-success)" />
            </marker>
          </defs>

          {/* Ground baseline */}
          <line x1="35" y1="198" x2="385" y2="198" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Rotated group around lower-left pivot (70, 198) */}
          <g transform={`translate(70, 198) rotate(${-angle})`}>
            {/* Ramp surface */}
            <line x1="0" y1="0" x2="290" y2="0" stroke="var(--ink-secondary)" strokeWidth="3" />
            {/* Block */}
            <rect
              x="125"
              y="-36"
              width="48"
              height="36"
              rx="4"
              fill="var(--bg-tint-primary)"
              stroke="var(--color-primary)"
              strokeWidth="2"
            />
            {/* Normal force n (perpendicular up from ramp) */}
            <line
              x1="149"
              y1="-18"
              x2="149"
              y2={-18 - nLen}
              stroke="var(--color-primary)"
              strokeWidth="2.6"
              markerEnd="url(#arr-primary)"
            />
            <text x="156" y={-22 - nLen} fill="var(--color-primary)" fontSize="12" fontWeight="700" direction="ltr">
              n
            </text>

            {/* Down-slope component mg sin θ */}
            <line
              x1="149"
              y1="-18"
              x2={149 - sinLen}
              y2="-18"
              stroke="var(--color-force)"
              strokeWidth="2.6"
              markerEnd="url(#arr-force)"
            />
            <text x={142 - sinLen} y="-26" fill="var(--color-force)" fontSize="11" fontWeight="700" direction="ltr">
              mg sinθ
            </text>

            {/* Up-slope Friction f */}
            {fLen > 2 && (
              <>
                <line
                  x1="149"
                  y1="-18"
                  x2={149 + fLen}
                  y2="-18"
                  stroke="var(--color-success)"
                  strokeWidth="2.6"
                  markerEnd="url(#arr-success)"
                />
                <text
                  x={154 + fLen}
                  y="-14"
                  fill="var(--color-success)"
                  fontSize="12"
                  fontWeight="700"
                  direction="ltr"
                >
                  {isSliding ? 'fk' : 'fs'}
                </text>
              </>
            )}
          </g>

          {/* True vertical gravity vector mg from approximate center */}
          <line
            x1={cx}
            y1={cy - 12}
            x2={cx}
            y2={cy - 12 + wLen * 0.72}
            stroke="var(--ink-muted)"
            strokeWidth="1.8"
            strokeDasharray="4 3"
          />
          <text x={cx + 6} y={cy - 6 + wLen * 0.72} fill="var(--ink-secondary)" fontSize="11" direction="ltr">
            mg
          </text>

          {/* Angle label near base */}
          <text x="108" y="191" fill="var(--ink-primary)" fontSize="12" fontWeight="700" direction="ltr">
            θ = {angle}°
          </text>
        </svg>
      </div>

      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>زاوية الميل</span>
            <bdi dir="ltr">{angle}°</bdi>
          </span>
          <input
            type="range"
            min={5}
            max={55}
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            aria-label="زاوية ميل المستوى"
          />
        </label>

        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>معامل الاحتكاك السكوني</span>
            <bdi dir="ltr">μs = {mu.toFixed(2)}</bdi>
          </span>
          <input
            type="range"
            min={0}
            max={0.9}
            step={0.05}
            value={mu}
            onChange={(e) => setMu(Number(e.target.value))}
            aria-label="معامل الاحتكاك السكوني"
          />
        </label>

        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>الكتلة</span>
            <bdi dir="ltr">{mass} kg</bdi>
          </span>
          <input
            type="range"
            min={1}
            max={8}
            step={1}
            value={mass}
            onChange={(e) => setMass(Number(e.target.value))}
            aria-label="كتلة الجسم"
          />
        </label>
      </div>

      <div className="lab-readout" aria-live="polite">
        <span className={`lab-status-pill ${isSliding ? 'lab-status-pill--motion' : 'lab-status-pill--rest'}`}>
          {isSliding ? `ينزلق لأسفل المستوى (a = ${accel.toFixed(2)} m/s²)` : 'متزن ساكن (a = 0 m/s²)'}
        </span>
        <bdi dir="ltr">n = {normal.toFixed(1)} N</bdi>
        <bdi dir="ltr">mg sinθ = {fgSin.toFixed(1)} N</bdi>
        <bdi dir="ltr">
          {isSliding ? 'fk' : 'fs'} = {friction.toFixed(1)} N
        </bdi>
      </div>
    </div>
  );
};

/* 2. Stroboscopic Projectile Motion Explorer (Ch 4.3) */
const ProjectileStrobeLab: React.FC = () => {
  const [v0, setV0] = useState(24);
  const [theta, setTheta] = useState(35);
  const [showComplement, setShowComplement] = useState(true);

  const g = 9.8;
  const rad = (theta * Math.PI) / 180;
  const vx = v0 * Math.cos(rad);
  const vy0 = v0 * Math.sin(rad);
  const tFlight = (2 * vy0) / g;
  const range = vx * tFlight;
  const hMax = (vy0 * vy0) / (2 * g);

  const compTheta = 90 - theta;
  const compRad = (compTheta * Math.PI) / 180;
  const compT = (2 * v0 * Math.sin(compRad)) / g;

  // Map physics meters (max range ~95m, max height ~45m) to SVG (360 x 175)
  const mapX = (x: number) => 30 + (x / 95) * 360;
  const mapY = (y: number) => 195 - (y / 48) * 165;

  const strobePoints = Array.from({ length: 11 }, (_, i) => {
    const t = (tFlight * i) / 10;
    const x = vx * t;
    const y = Math.max(0, vy0 * t - 0.5 * g * t * t);
    const vy = vy0 - g * t;
    return { x, y, vy };
  });

  const compPath = Array.from({ length: 25 }, (_, i) => {
    const t = (compT * i) / 24;
    const x = v0 * Math.cos(compRad) * t;
    const y = Math.max(0, v0 * Math.sin(compRad) * t - 0.5 * g * t * t);
    return `${i === 0 ? 'M' : 'L'}${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`;
  }).join(' ');

  const mainPath = Array.from({ length: 25 }, (_, i) => {
    const t = (tFlight * i) / 24;
    const x = vx * t;
    const y = Math.max(0, vy0 * t - 0.5 * g * t * t);
    return `${i === 0 ? 'M' : 'L'}${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`;
  }).join(' ');

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 225" className="lab-svg" role="img" aria-label="مسار المقذوف المقطع زمنيًا">
          <line x1="20" y1="195" x2="405" y2="195" stroke="var(--border-strong)" strokeWidth="2" />
          {showComplement && theta !== 45 && (
            <path
              d={compPath}
              fill="none"
              stroke="var(--ink-muted)"
              strokeWidth="1.8"
              strokeDasharray="5 4"
            />
          )}
          <path d={mainPath} fill="none" stroke="var(--color-primary)" strokeWidth="2.5" />

          {strobePoints.map((pt, idx) => (
            <g key={idx}>
              <circle cx={mapX(pt.x)} cy={mapY(pt.y)} r="4" fill="var(--color-force)" />
              {idx % 2 === 0 && idx < 10 && (
                <>
                  {/* Constant vx arrow */}
                  <line
                    x1={mapX(pt.x)}
                    y1={mapY(pt.y)}
                    x2={mapX(pt.x) + vx * 0.75}
                    y2={mapY(pt.y)}
                    stroke="var(--color-primary)"
                    strokeWidth="1.6"
                  />
                  {/* Changing vy arrow */}
                  <line
                    x1={mapX(pt.x)}
                    y1={mapY(pt.y)}
                    x2={mapX(pt.x)}
                    y2={mapY(pt.y) - pt.vy * 0.75}
                    stroke="var(--color-force)"
                    strokeWidth="1.6"
                  />
                </>
              )}
            </g>
          ))}
          <text x="32" y="24" fill="var(--color-primary)" fontSize="11" fontWeight="600" direction="ltr">
            θ = {theta}° {showComplement && theta !== 45 ? `(dashed: ${compTheta}°)` : ''}
          </text>
        </svg>
      </div>

      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>سرعة الإطلاق</span>
            <bdi dir="ltr">{v0} m/s</bdi>
          </span>
          <input type="range" min={12} max={30} value={v0} onChange={(e) => setV0(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>زاوية القذف مع الأفقي</span>
            <bdi dir="ltr">{theta}°</bdi>
          </span>
          <input type="range" min={15} max={75} step={5} value={theta} onChange={(e) => setTheta(Number(e.target.value))} />
        </label>
      </div>

      <div className="lab-readout">
        <bdi dir="ltr">vx = {vx.toFixed(1)} m/s (ثابتة)</bdi>
        <bdi dir="ltr">h_max = {hMax.toFixed(1)} m</bdi>
        <bdi dir="ltr">R = {range.toFixed(1)} m</bdi>
        <bdi dir="ltr">T = {tFlight.toFixed(2)} s</bdi>
        <button
          type="button"
          className="btn btn--secondary btn--sm"
          onClick={() => setShowComplement((s) => !s)}
          style={{ marginInlineStart: 'auto' }}
        >
          {showComplement ? 'إخفاء الزاوية المتتامة' : 'مقارنة الزاوية المتتامة'}
        </button>
      </div>
    </div>
  );
};

/* 3. Stroboscopic 1D Motion Lab (Ch 2.3 & 2.5) */
const Kinematics1DLab: React.FC = () => {
  const [v0, setV0] = useState(14);
  const [ax, setAx] = useState(-4);

  const dots = Array.from({ length: 9 }, (_, i) => {
    const t = i * 0.75;
    const x = v0 * t + 0.5 * ax * t * t;
    const v = v0 + ax * t;
    return { t, x, v };
  });

  const mapX = (x: number) => Math.max(24, Math.min(396, 170 + x * 4.2));
  const sameSign = (v0 >= 0 && ax >= 0) || (v0 <= 0 && ax <= 0);

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 140" className="lab-svg" role="img" aria-label="النقاط الزمنية للحركة في بعد واحد">
          <line x1="20" y1="88" x2="400" y2="88" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="170" y1="78" x2="170" y2="98" stroke="var(--ink-primary)" strokeWidth="2" />
          <text x="160" y="116" fill="var(--ink-secondary)" fontSize="11" direction="ltr">
            x = 0
          </text>
          {dots.map((d, idx) => (
            <g key={idx}>
              <circle
                cx={mapX(d.x)}
                cy={88 - idx * 5}
                r={idx === 0 ? 5.5 : 4.2}
                fill={idx === 0 ? 'var(--color-primary)' : 'var(--color-force)'}
                opacity={0.45 + idx * 0.07}
              />
            </g>
          ))}
          <text x="26" y="24" fill="var(--ink-secondary)" fontSize="11">
            النقاط الأعلى أحدث زمنيًا (كل 0.75 ثانية)
          </text>
        </svg>
      </div>
      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>السرعة الابتدائية</span>
            <bdi dir="ltr">v₀ = {v0} m/s</bdi>
          </span>
          <input type="range" min={-16} max={16} step={2} value={v0} onChange={(e) => setV0(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>التسارع الثابت</span>
            <bdi dir="ltr">ax = {ax} m/s²</bdi>
          </span>
          <input type="range" min={-6} max={6} step={1} value={ax} onChange={(e) => setAx(Number(e.target.value))} />
        </label>
      </div>
      <div className="lab-readout">
        <span className="lab-status-pill lab-status-pill--rest">
          {ax === 0
            ? 'سرعة متجهة ثابتة (مسافات متساوية)'
            : sameSign
              ? 'توافق إشارتي v₀ و ax ← يزداد مقدار السرعة من البداية!'
              : 'تعاكس إشارتي v₀ و ax ← يتباطأ أولًا ثم يعكس اتجاهه!'}
        </span>
      </div>
    </div>
  );
};

/* 4. Vector Addition & Components Lab (Ch 3.4) */
const VectorAdditionLab: React.FC = () => {
  const [magA, setMagA] = useState(10);
  const [angA, setAngA] = useState(40);
  const [magB, setMagB] = useState(7);
  const [angB, setAngB] = useState(135);

  const ax = magA * Math.cos((angA * Math.PI) / 180);
  const ay = magA * Math.sin((angA * Math.PI) / 180);
  const bx = magB * Math.cos((angB * Math.PI) / 180);
  const by = magB * Math.sin((angB * Math.PI) / 180);
  const rx = ax + bx;
  const ry = ay + by;
  const rMag = Math.hypot(rx, ry);
  const rAng = ((Math.atan2(ry, rx) * 180) / Math.PI + 360) % 360;

  const ox = 210;
  const oy = 165;
  const s = 6.2;

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 220" className="lab-svg" role="img" aria-label="تمثيل جمع المتجهين A و B">
          <line x1="25" y1={oy} x2="395" y2={oy} stroke="var(--border-strong)" strokeWidth="1.5" />
          <line x1={ox} y1="15" x2={ox} y2="205" stroke="var(--border-strong)" strokeWidth="1.5" />

          {/* Dashed projections of R */}
          <line
            x1={ox + rx * s}
            y1={oy - ry * s}
            x2={ox + rx * s}
            y2={oy}
            stroke="var(--ink-muted)"
            strokeDasharray="4 3"
          />
          <line
            x1={ox + rx * s}
            y1={oy - ry * s}
            x2={ox}
            y2={oy - ry * s}
            stroke="var(--ink-muted)"
            strokeDasharray="4 3"
          />

          {/* Vector A from origin */}
          <line
            x1={ox}
            y1={oy}
            x2={ox + ax * s}
            y2={oy - ay * s}
            stroke="var(--color-primary)"
            strokeWidth="2.8"
          />
          {/* Vector B from head of A */}
          <line
            x1={ox + ax * s}
            y1={oy - ay * s}
            x2={ox + rx * s}
            y2={oy - ry * s}
            stroke="var(--color-success)"
            strokeWidth="2.8"
          />
          {/* Resultant R */}
          <line x1={ox} y1={oy} x2={ox + rx * s} y2={oy - ry * s} stroke="var(--color-force)" strokeWidth="3.2" />
          <circle cx={ox + rx * s} cy={oy - ry * s} r="4.5" fill="var(--color-force)" />
          <text x={ox + rx * s + 6} y={oy - ry * s - 6} fill="var(--color-force)" fontSize="12" fontWeight="700" direction="ltr">
            R
          </text>
        </svg>
      </div>
      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>زاوية المتجه A</span>
            <bdi dir="ltr">{angA}° ({magA} m)</bdi>
          </span>
          <input type="range" min={0} max={330} step={15} value={angA} onChange={(e) => setAngA(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>زاوية المتجه B</span>
            <bdi dir="ltr">{angB}° ({magB} m)</bdi>
          </span>
          <input type="range" min={0} max={330} step={15} value={angB} onChange={(e) => setAngB(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>مقدار A و B</span>
            <bdi dir="ltr">
              A={magA}, B={magB}
            </bdi>
          </span>
          <input
            type="range"
            min={3}
            max={12}
            value={magA}
            onChange={(e) => {
              setMagA(Number(e.target.value));
              setMagB(Math.max(3, 16 - Number(e.target.value)));
            }}
          />
        </label>
      </div>
      <div className="lab-readout">
        <bdi dir="ltr">Rx = {rx.toFixed(2)} m</bdi>
        <bdi dir="ltr">Ry = {ry.toFixed(2)} m</bdi>
        <bdi dir="ltr">|R| = {rMag.toFixed(2)} m</bdi>
        <bdi dir="ltr">θR = {rAng.toFixed(1)}°</bdi>
      </div>
    </div>
  );
};

/* 5. Banked & Flat Circular Curve Lab (Ch 6.1) */
const CircularBankedLab: React.FC = () => {
  const [speed, setSpeed] = useState(18);
  const [radius, setRadius] = useState(60);
  const [bankDeg, setBankDeg] = useState(15);

  const g = 9.8;
  const idealAngle = (Math.atan((speed * speed) / (radius * g)) * 180) / Math.PI;
  const ac = (speed * speed) / radius;
  const neededMuFlat = ac / g;

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 185" className="lab-svg" role="img" aria-label="توازن القوى لسيارة على منعطف مائل">
          <line x1="40" y1="158" x2="380" y2="158" stroke="var(--border-strong)" strokeWidth="2" />
          <g transform={`translate(90, 158) rotate(${-bankDeg})`}>
            <line x1="0" y1="0" x2="230" y2="0" stroke="var(--ink-secondary)" strokeWidth="3" />
            <rect
              x="95"
              y="-28"
              width="52"
              height="28"
              rx="6"
              fill="var(--bg-tint-primary)"
              stroke="var(--color-primary)"
              strokeWidth="2"
            />
            <line x1="121" y1="-14" x2="121" y2="-88" stroke="var(--color-primary)" strokeWidth="2.6" />
            <text x="128" y="-82" fill="var(--color-primary)" fontSize="12" fontWeight="700" direction="ltr">
              n
            </text>
          </g>
          {/* Centripetal acceleration toward center (left) */}
          <line x1="205" y1="108" x2={205 - Math.min(85, ac * 8)} y2="108" stroke="var(--color-force)" strokeWidth="2.8" />
          <text x="35" y="30" fill="var(--color-force)" fontSize="12" fontWeight="700" direction="ltr">
            ac = v²/r = {ac.toFixed(2)} m/s² (نحو مركز المنعطف)
          </text>
        </svg>
      </div>
      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>سرعة السيارة</span>
            <bdi dir="ltr">{speed} m/s</bdi>
          </span>
          <input type="range" min={8} max={32} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>نصف قطر المنعطف</span>
            <bdi dir="ltr">{radius} m</bdi>
          </span>
          <input type="range" min={30} max={150} step={10} value={radius} onChange={(e) => setRadius(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>زاوية إمالة الطريق</span>
            <bdi dir="ltr">{bankDeg}°</bdi>
          </span>
          <input type="range" min={0} max={40} value={bankDeg} onChange={(e) => setBankDeg(Number(e.target.value))} />
        </label>
      </div>
      <div className="lab-readout">
        <bdi dir="ltr">زاوية الإمالة المثالية بلا احتكاك = {idealAngle.toFixed(1)}°</bdi>
        <bdi dir="ltr">لو كان مسطحًا (θ=0°) لاحتجنا μs ≥ {neededMuFlat.toFixed(2)}</bdi>
      </div>
    </div>
  );
};

/* 6. Mechanical Energy & Friction Bar Explorer (Ch 8.2 & 8.5) */
const EnergyConservationLab: React.FC = () => {
  const [progress, setProgress] = useState(55); // 0 to 100 along track
  const [muK, setMuK] = useState(0.1);

  const m = 50;
  const g = 9.8;
  const h0 = 10;
  const totalE = m * g * h0; // 4900 J

  // Height profile drops smoothly from 10m to 0m then rises slightly to 3m
  const t = progress / 100;
  const h = t < 0.7 ? h0 * Math.pow(1 - t / 0.7, 1.5) : 3.2 * ((t - 0.7) / 0.3);
  const dist = t * 28;
  const rawThermal = muK * m * g * 0.85 * dist;
  const potential = m * g * h;
  const thermal = Math.min(totalE - potential, rawThermal);
  const kinetic = Math.max(0, totalE - potential - thermal);
  const speed = Math.sqrt((2 * kinetic) / m);

  const barMax = 130;
  const kH = (kinetic / totalE) * barMax;
  const uH = (potential / totalE) * barMax;
  const thH = (thermal / totalE) * barMax;

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 185" className="lab-svg" role="img" aria-label="أعمدة تحولات الطاقة الميكانيكية">
          <line x1="35" y1="152" x2="385" y2="152" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Kinetic Bar */}
          <rect x="65" y={152 - kH} width="46" height={kH} rx="4" fill="var(--color-success)" />
          <text x="88" y="172" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="600">
            حركية K
          </text>

          {/* Potential Bar */}
          <rect x="145" y={152 - uH} width="46" height={uH} rx="4" fill="var(--color-primary)" />
          <text x="168" y="172" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="600">
            وضع Ug
          </text>

          {/* Thermal Bar */}
          <rect x="225" y={152 - thH} width="46" height={thH} rx="4" fill="var(--color-force)" />
          <text x="248" y="172" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="600">
            حرارية ΔEint
          </text>

          {/* Total Energy Bar */}
          <rect x="315" y={152 - barMax} width="46" height={barMax} rx="4" fill="var(--ink-muted)" opacity="0.55" />
          <text x="338" y="172" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="700">
            الكلية E
          </text>
        </svg>
      </div>
      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>موقع الجسم على المسار</span>
            <bdi dir="ltr">h = {h.toFixed(1)} m</bdi>
          </span>
          <input type="range" min={0} max={100} value={progress} onChange={(e) => setProgress(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>معامل الاحتكاك الحركي</span>
            <bdi dir="ltr">μk = {muK.toFixed(2)}</bdi>
          </span>
          <input type="range" min={0} max={0.35} step={0.05} value={muK} onChange={(e) => setMuK(Number(e.target.value))} />
        </label>
      </div>
      <div className="lab-readout">
        <bdi dir="ltr">K = {(kinetic / 1000).toFixed(2)} kJ</bdi>
        <bdi dir="ltr">Ug = {(potential / 1000).toFixed(2)} kJ</bdi>
        <bdi dir="ltr">ΔE_int = {(thermal / 1000).toFixed(2)} kJ</bdi>
        <bdi dir="ltr">v = {speed.toFixed(1)} m/s</bdi>
      </div>
    </div>
  );
};

/* 7. 1D Elastic vs Perfectly Inelastic Collision Lab (Ch 9.3) */
const Collision1DLab: React.FC = () => {
  const [elastic, setElastic] = useState(true);
  const [m1, setM1] = useState(3);
  const [m2, setM2] = useState(3);
  const [v1i, setV1i] = useState(6);
  const v2i = 0;

  const pInitial = m1 * v1i + m2 * v2i;
  const v1f = elastic ? ((m1 - m2) / (m1 + m2)) * v1i : pInitial / (m1 + m2);
  const v2f = elastic ? ((2 * m1) / (m1 + m2)) * v1i : pInitial / (m1 + m2);
  const ki = 0.5 * m1 * v1i * v1i;
  const kf = 0.5 * m1 * v1f * v1f + 0.5 * m2 * v2f * v2f;

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 150" className="lab-svg" role="img" aria-label="مقارنة السرعات قبل وبعد التصادم">
          <text x="395" y="34" textAnchor="end" fill="var(--ink-secondary)" fontSize="12" fontWeight="600">
            بعد التصادم:
          </text>
          <line x1="25" y1="110" x2="395" y2="110" stroke="var(--border-strong)" strokeWidth="2" />

          {/* Block 1 */}
          <rect x="125" y="72" width="52" height="38" rx="6" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2" />
          <text x="151" y="95" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="700" direction="ltr">
            m1={m1}
          </text>
          {Math.abs(v1f) > 0.1 && (
            <line x1="151" y1="60" x2={151 + v1f * 10} y2="60" stroke="var(--color-primary)" strokeWidth="3" />
          )}

          {/* Block 2 */}
          <rect
            x={elastic ? 225 : 179}
            y="72"
            width="52"
            height="38"
            rx="6"
            fill="var(--color-force-soft)"
            stroke="var(--color-force)"
            strokeWidth="2"
          />
          <text
            x={elastic ? 251 : 205}
            y="95"
            textAnchor="middle"
            fill="var(--ink-primary)"
            fontSize="12"
            fontWeight="700"
            direction="ltr"
          >
            m2={m2}
          </text>
          {Math.abs(v2f) > 0.1 && (
            <line
              x1={elastic ? 251 : 205}
              y1="48"
              x2={(elastic ? 251 : 205) + v2f * 10}
              y2="48"
              stroke="var(--color-force)"
              strokeWidth="3"
            />
          )}
        </svg>
      </div>
      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>الكتلة الأولى m₁</span>
            <bdi dir="ltr">{m1} kg</bdi>
          </span>
          <input type="range" min={1} max={8} value={m1} onChange={(e) => setM1(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>الكتلة الثانية الساكنة m₂</span>
            <bdi dir="ltr">{m2} kg</bdi>
          </span>
          <input type="range" min={1} max={8} value={m2} onChange={(e) => setM2(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>سرعة الأولى قبل التصادم</span>
            <bdi dir="ltr">{v1i} m/s</bdi>
          </span>
          <input type="range" min={2} max={10} value={v1i} onChange={(e) => setV1i(Number(e.target.value))} />
        </label>
      </div>
      <div className="lab-readout">
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => setElastic((e) => !e)}>
          النوع: {elastic ? 'تصادم مرن (Elastic)' : 'عديم المرونة كليًا (ملتحم)'}
        </button>
        <bdi dir="ltr">v1f = {v1f.toFixed(2)} m/s</bdi>
        <bdi dir="ltr">v2f = {v2f.toFixed(2)} m/s</bdi>
        <bdi dir="ltr">p = {pInitial.toFixed(1)} kg·m/s (محفوظ)</bdi>
        <bdi dir="ltr">
          Ki={ki.toFixed(0)} J → Kf={kf.toFixed(0)} J
        </bdi>
      </div>
    </div>
  );
};

/* 8. Torque & Moment Arm Explorer (Ch 10.6 - 10.7) */
const TorqueRotationLab: React.FC = () => {
  const [rCm, setRCm] = useState(20);
  const [force, setForce] = useState(60);
  const [phi, setPhi] = useState(65);

  const rM = rCm / 100;
  const rad = (phi * Math.PI) / 180;
  const momentArm = rM * Math.sin(rad);
  const torque = force * momentArm;
  const inertia = 0.25; // kg·m²
  const alpha = torque / inertia;

  const pivotX = 95;
  const pivotY = 125;
  const armPx = (rCm / 25) * 200;
  const fx = Math.cos(rad) * 65;
  const fy = -Math.sin(rad) * 65;

  return (
    <div>
      <div className="lab-canvas-wrap">
        <svg viewBox="0 0 420 195" className="lab-svg" role="img" aria-label="ذراع القوة وعزم الدوران">
          {/* Wrench/Beam */}
          <rect x={pivotX} y={pivotY - 7} width="220" height="14" rx="7" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
          <circle cx={pivotX} cy={pivotY} r="11" fill="var(--color-primary)" />

          {/* Moment arm dashed perpendicular from pivot */}
          <line
            x1={pivotX}
            y1={pivotY}
            x2={pivotX + armPx * Math.sin(rad) * Math.sin(rad)}
            y2={pivotY - armPx * Math.sin(rad) * Math.cos(rad)}
            stroke="var(--color-success)"
            strokeWidth="2"
            strokeDasharray="4 3"
          />

          {/* Application point & Force Vector */}
          <circle cx={pivotX + armPx} cy={pivotY} r="5" fill="var(--color-force)" />
          <line
            x1={pivotX + armPx}
            y1={pivotY}
            x2={pivotX + armPx + fx}
            y2={pivotY + fy}
            stroke="var(--color-force)"
            strokeWidth="3"
          />
          <text x={pivotX + armPx + fx + 6} y={pivotY + fy} fill="var(--color-force)" fontSize="12" fontWeight="700" direction="ltr">
            F ({phi}°)
          </text>
          <text x="35" y="28" fill="var(--color-primary)" fontSize="12" fontWeight="700" direction="ltr">
            τ = r F sinφ = {torque.toFixed(2)} N·m
          </text>
        </svg>
      </div>
      <div className="lab-controls">
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>بُعد نقطة التأثير r</span>
            <bdi dir="ltr">{rCm} cm</bdi>
          </span>
          <input type="range" min={5} max={25} value={rCm} onChange={(e) => setRCm(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>مقدار القوة F</span>
            <bdi dir="ltr">{force} N</bdi>
          </span>
          <input type="range" min={20} max={100} step={5} value={force} onChange={(e) => setForce(Number(e.target.value))} />
        </label>
        <label className="lab-slider">
          <span className="lab-slider__top">
            <span>الزاوية φ مع الذراع</span>
            <bdi dir="ltr">{phi}°</bdi>
          </span>
          <input type="range" min={0} max={150} step={5} value={phi} onChange={(e) => setPhi(Number(e.target.value))} />
        </label>
      </div>
      <div className="lab-readout">
        <bdi dir="ltr">ذراع القوة d = {(momentArm * 100).toFixed(1)} cm</bdi>
        <bdi dir="ltr">العزم τ = {torque.toFixed(2)} N·m</bdi>
        <bdi dir="ltr">التسارع الزاوي α = {alpha.toFixed(1)} rad/s²</bdi>
      </div>
    </div>
  );
};
