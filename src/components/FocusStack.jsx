import { useState } from 'react';
import { Link } from 'react-router';
import { focusAreas } from '../data/focus.js';

// The five focus areas drawn as layers of one system, from what a person sees
// down to the data. Pointing at a label lifts its layer.

const W = 150; // half the width of a layer
const H = 62; // half its height
const GAP = 84; // distance between layers
const TOP = 78;

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' };
const solid = { fill: 'currentColor' };

// Each drawing uses a flat 100 x 100 square, which is then laid on its layer.
const drawings = {
  ai: (
    <>
      <path d="M22 50 50 24M22 50 50 76M50 24 78 50M50 76 78 50M50 24V76" {...line} />
      {[
        [22, 50],
        [50, 24],
        [50, 76],
        [78, 50],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" {...solid} />
      ))}
    </>
  ),
  fullstack: (
    <>
      <rect x="16" y="20" width="68" height="60" rx="5" {...line} />
      <path d="M16 34H84" {...line} />
      <rect x="25" y="43" width="20" height="28" rx="2" {...solid} />
      <path d="M54 48H75M54 58H75M54 68H66" {...line} />
    </>
  ),
  backend: (
    <>
      {[20, 43, 66].map((y) => (
        <g key={y}>
          <rect x="18" y={y} width="64" height="15" rx="4" {...line} />
          <circle cx="28" cy={y + 7.5} r="2.8" {...solid} />
          <path d={`M54 ${y + 7.5}H73`} {...line} />
        </g>
      ))}
    </>
  ),
  distributed: (
    <>
      <path d="M36 28H64M36 72H64M28 36V64M72 36V64" {...line} strokeDasharray="4 6" />
      {[
        [18, 18],
        [62, 18],
        [18, 62],
        [62, 62],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="20" height="20" rx="4" {...line} />
      ))}
    </>
  ),
  data: (
    <>
      <path d="M18 82H84" {...line} />
      {[
        [22, 30],
        [38, 44],
        [54, 22],
        [70, 54],
      ].map(([x, height]) => (
        <rect key={x} x={x} y={78 - height} width="10" height={height} rx="1.5" {...solid} />
      ))}
    </>
  ),
};

function Layer({ id, index, active }) {
  const cy = TOP + index * GAP;
  const k = W / 100;
  const v = H / 100;
  return (
    <g className="transition-transform duration-300" style={{ transform: `translateY(${active ? -9 : 0}px)` }}>
      <path
        d={`M10 ${cy}V${cy + 10}L${10 + W} ${cy + H + 10}L${10 + 2 * W} ${cy + 10}V${cy}L${10 + W} ${cy + H}Z`}
        className={`transition-colors duration-300 ${active ? 'fill-blue-deep' : 'fill-line'}`}
      />
      <path
        d={`M${10 + W} ${cy - H}L${10 + 2 * W} ${cy}L${10 + W} ${cy + H}L10 ${cy}Z`}
        strokeWidth="1.5"
        className={`transition-colors duration-300 ${active ? 'fill-blue-deep stroke-blue' : 'fill-panel stroke-line'}`}
      />
      <g
        transform={`matrix(${k} ${v} ${-k} ${v} ${10 + W} ${cy - H})`}
        className={`transition-colors duration-300 ${active ? 'text-text' : 'text-blue'}`}
      >
        {drawings[id]}
      </g>
    </g>
  );
}

export default function FocusStack() {
  const [active, setActive] = useState('ai');
  const height = TOP + (focusAreas.length - 1) * GAP + H + 14;
  // Draw from the bottom up so that higher layers cover lower ones.
  const layers = focusAreas.map((area, index) => ({ ...area, index })).reverse();

  return (
    <div className="flex items-stretch">
      <svg viewBox={`0 0 ${2 * W + 20} ${height}`} aria-hidden="true" className="w-[52%] shrink-0 self-start sm:w-[58%]">
        {layers.map((area) => (
          <Layer key={area.id} id={area.id} index={area.index} active={area.id === active} />
        ))}
      </svg>
      <ul aria-label="Areas I focus on" className="relative flex-1">
        {focusAreas.map((area, index) => (
          <li
            key={area.id}
            className="absolute inset-x-0 -translate-y-1/2"
            style={{ top: `${((TOP + index * GAP) / height) * 100}%` }}
          >
            <Link
              to="/#focus"
              onPointerEnter={() => setActive(area.id)}
              onFocus={() => setActive(area.id)}
              className={`flex min-h-11 items-center gap-2 transition-colors sm:gap-3 ${area.id === active ? 'text-text' : 'text-muted hover:text-text'}`}
            >
              <span aria-hidden="true" className={`h-px w-3 shrink-0 transition-colors sm:w-8 ${area.id === active ? 'bg-blue' : 'bg-line'}`} />
              <span className="font-display text-base leading-tight font-medium sm:text-lg">{area.short ?? area.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
