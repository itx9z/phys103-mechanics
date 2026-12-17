import React from 'react';
import type { DiagramSpec } from '../types/course';

export const PhysicsDiagram: React.FC<{ spec: DiagramSpec }> = ({ spec }) => {
  return (
    <figure
      style={{
        margin: '1.6rem 0',
        padding: '1rem 1.15rem',
        background: 'var(--bg-canvas)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-md)',
      }}
    >
      {spec.type === 'si-dimensions' && (
        <svg viewBox="0 0 540 165" className="lab-svg" role="img" aria-label={spec.caption}>
          <rect x="30" y="18" width="130" height="36" rx="6" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="1.8" />
          <text x="95" y="41" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="700">الطول L (m)</text>

          <rect x="205" y="18" width="130" height="36" rx="6" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="1.8" />
          <text x="270" y="41" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="700">الزمن T (s)</text>

          <rect x="380" y="18" width="130" height="36" rx="6" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="1.8" />
          <text x="445" y="41" textAnchor="middle" fill="var(--ink-primary)" fontSize="13" fontWeight="700">الكتلة M (kg)</text>

          <line x1="95" y1="54" x2="175" y2="105" stroke="var(--border-strong)" strokeWidth="1.8" />
          <line x1="270" y1="54" x2="175" y2="105" stroke="var(--border-strong)" strokeWidth="1.8" />
          <line x1="175" y1="120" x2="365" y2="120" stroke="var(--border-strong)" strokeWidth="1.8" />
          <line x1="445" y1="54" x2="365" y2="105" stroke="var(--border-strong)" strokeWidth="1.8" />

          <rect x="95" y="105" width="160" height="40" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.8" />
          <text x="175" y="130" textAnchor="middle" fill="var(--color-primary)" fontSize="13" fontWeight="700" direction="ltr">v = LT⁻¹, a = LT⁻²</text>

          <rect x="285" y="105" width="195" height="40" rx="6" fill="var(--color-force-soft)" stroke="var(--color-force)" strokeWidth="1.8" />
          <text x="382" y="130" textAnchor="middle" fill="var(--color-force)" fontSize="13" fontWeight="700" direction="ltr">F = MLT⁻², E = ML²T⁻²</text>
        </svg>
      )}

      {spec.type === 'free-fall-tower' && (
        <svg viewBox="0 0 500 185" className="lab-svg" role="img" aria-label={spec.caption}>
          <rect x="80" y="75" width="75" height="100" fill="var(--bg-subtle)" stroke="var(--border-strong)" strokeWidth="2" />
          <line x1="40" y1="175" x2="460" y2="175" stroke="var(--border-strong)" strokeWidth="2" />
          <path d="M 155 75 Q 200 -25 245 170" fill="none" stroke="var(--color-primary)" strokeWidth="2.2" strokeDasharray="5 4" />
          <circle cx="155" cy="75" r="5" fill="var(--color-primary)" />
          <circle cx="198" cy="24" r="5" fill="var(--color-force)" />
          <circle cx="244" cy="168" r="5" fill="var(--color-primary)" />
          <text x="275" y="34" fill="var(--color-force)" fontSize="12" fontWeight="700" direction="ltr">القمة: vy = 0, ay = -9.8 m/s²</text>
          <text x="275" y="82" fill="var(--color-primary)" fontSize="12" direction="ltr">الإطلاق: yi = 0, vyi &gt; 0</text>
          <text x="275" y="158" fill="var(--ink-secondary)" fontSize="12" direction="ltr">الأرض: Δy = -h (إزاحة سالبة)</text>
        </svg>
      )}

      {spec.type === 'atwood-machine' && (
        <svg viewBox="0 0 500 190" className="lab-svg" role="img" aria-label={spec.caption}>
          <circle cx="250" cy="46" r="24" fill="var(--bg-subtle)" stroke="var(--color-primary)" strokeWidth="2.5" />
          <line x1="250" y1="10" x2="250" y2="46" stroke="var(--ink-secondary)" strokeWidth="3" />
          <line x1="226" y1="46" x2="226" y2="132" stroke="var(--ink-primary)" strokeWidth="2" />
          <line x1="274" y1="46" x2="274" y2="105" stroke="var(--ink-primary)" strokeWidth="2" />
          <rect x="206" y="132" width="40" height="34" rx="4" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2" />
          <text x="226" y="153" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)" direction="ltr">m1</text>
          <rect x="252" y="105" width="44" height="42" rx="4" fill="var(--color-force-soft)" stroke="var(--color-force)" strokeWidth="2" />
          <text x="274" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink-primary)" direction="ltr">m2</text>
          <text x="125" y="110" fontSize="12" fontWeight="600" fill="var(--color-primary)" direction="ltr">T - m1g = m1a (↑+)</text>
          <text x="315" y="110" fontSize="12" fontWeight="600" fill="var(--color-force)" direction="ltr">m2g - T = m2a (↓+)</text>
        </svg>
      )}

      {spec.type === 'dot-product-work' && (
        <svg viewBox="0 0 520 150" className="lab-svg" role="img" aria-label={spec.caption}>
          {/* Case 1: Positive */}
          <rect x="30" y="75" width="46" height="32" rx="4" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2" />
          <line x1="76" y1="91" x2="128" y2="62" stroke="var(--color-success)" strokeWidth="2.5" />
          <text x="75" y="132" textAnchor="middle" fill="var(--color-success)" fontSize="12" fontWeight="700">θ &lt; 90° ← شغل موجب</text>

          {/* Case 2: Zero */}
          <rect x="225" y="75" width="46" height="32" rx="4" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2" />
          <line x1="248" y1="75" x2="248" y2="25" stroke="var(--color-primary)" strokeWidth="2.5" />
          <text x="248" y="132" textAnchor="middle" fill="var(--color-primary)" fontSize="12" fontWeight="700">θ = 90° ← الشغل صفر</text>

          {/* Case 3: Negative */}
          <rect x="415" y="75" width="46" height="32" rx="4" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2" />
          <line x1="415" y1="91" x2="365" y2="91" stroke="var(--color-force)" strokeWidth="2.5" />
          <text x="430" y="132" textAnchor="middle" fill="var(--color-force)" fontSize="12" fontWeight="700">θ = 180° ← شغل سالب</text>
        </svg>
      )}

      {spec.type === 'hooke-spring' && (
        <svg viewBox="0 0 500 165" className="lab-svg" role="img" aria-label={spec.caption}>
          <line x1="70" y1="135" x2="430" y2="135" stroke="var(--ink-primary)" strokeWidth="2" />
          <line x1="90" y1="20" x2="90" y2="145" stroke="var(--ink-primary)" strokeWidth="2" />
          <polygon points="90,135 370,135 370,35" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2" />
          <text x="265" y="105" fill="var(--color-primary)" fontSize="13" fontWeight="700" direction="ltr">Area = W = ½ k x²</text>
          <text x="378" y="38" fill="var(--ink-primary)" fontSize="12" direction="ltr">F = kx</text>
          <text x="365" y="154" fill="var(--ink-primary)" fontSize="12" direction="ltr">x</text>
        </svg>
      )}

      {spec.type === 'impulse-curve' && (
        <svg viewBox="0 0 500 165" className="lab-svg" role="img" aria-label={spec.caption}>
          <line x1="65" y1="135" x2="435" y2="135" stroke="var(--ink-primary)" strokeWidth="2" />
          <rect x="145" y="72" width="190" height="63" fill="var(--color-force-soft)" stroke="var(--color-force)" strokeDasharray="5 3" strokeWidth="1.8" />
          <path d="M 110 135 C 165 135, 195 20, 240 20 C 285 20, 315 135, 370 135" fill="none" stroke="var(--color-primary)" strokeWidth="2.8" />
          <text x="240" y="98" textAnchor="middle" fill="var(--color-force)" fontSize="12" fontWeight="700" direction="ltr">I = F_avg · Δt = Δp</text>
          <text x="145" y="153" fontSize="11" fill="var(--ink-secondary)" direction="ltr">ti</text>
          <text x="332" y="153" fontSize="11" fill="var(--ink-secondary)" direction="ltr">tf</text>
        </svg>
      )}

      {spec.type === 'moment-of-inertia-shapes' && (
        <svg viewBox="0 0 540 155" className="lab-svg" role="img" aria-label={spec.caption}>
          {/* Hoop */}
          <circle cx="85" cy="68" r="34" fill="none" stroke="var(--color-primary)" strokeWidth="5" />
          <text x="85" y="132" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="700" direction="ltr">حلقة: MR²</text>

          {/* Solid Disk */}
          <circle cx="220" cy="68" r="34" fill="var(--bg-tint-primary)" stroke="var(--color-primary)" strokeWidth="2.5" />
          <text x="220" y="132" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="700" direction="ltr">قرص: ½MR²</text>

          {/* Rod Center vs End */}
          <rect x="330" y="62" width="165" height="12" rx="4" fill="var(--color-force-soft)" stroke="var(--color-force)" strokeWidth="2" />
          <line x1="412" y1="26" x2="412" y2="105" stroke="var(--color-primary)" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="332" y1="26" x2="332" y2="105" stroke="var(--color-force)" strokeWidth="2.2" />
          <text x="412" y="132" textAnchor="middle" fill="var(--ink-primary)" fontSize="12" fontWeight="700" direction="ltr">قضيب: 1/12 ML² (مركز) | ⅓ ML² (طرف)</text>
        </svg>
      )}

      <figcaption style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBlockStart: '0.6rem', textAlign: 'center' }}>
        {spec.caption}
      </figcaption>
    </figure>
  );
};
