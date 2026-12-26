import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, X } from 'lucide-react';

// A simulation of the approval flow in INGINITRON's API
// (_apply_validated_patch in app/patch_proposals.py). It calls no backend and
// moves only when the visitor makes a choice.

const steps = [
  { id: 'propose', title: 'AI proposes a change', detail: 'Shown as a diff. No file is touched.' },
  { id: 'decide', title: 'A person decides', detail: 'Approval expires after five minutes.' },
  { id: 'test', title: 'A copy is tested', detail: 'Pytest runs in Docker, away from the real project.' },
  { id: 'write', title: 'Back up, then write', detail: 'Refused if the file has changed since.' },
];

const routes = {
  pass: { stops: 4, outcome: 'Tests passed. The change is written and a backup is kept.', tone: 'good' },
  fail: { stops: 3, outcome: 'Tests failed on the copy. The real file was never touched.', tone: 'back' },
  reject: { stops: 2, outcome: 'Rejected. No files were changed.', tone: 'back' },
};

const STEP_MS = 480;

export default function PatchGate() {
  const [route, setRoute] = useState(null);
  const [reached, setReached] = useState(2);
  const timer = useRef(0);

  useEffect(() => () => clearInterval(timer.current), []);

  function choose(name) {
    clearInterval(timer.current);
    setRoute(name);
    const { stops } = routes[name];
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || stops <= 2) {
      setReached(stops + 1);
      return;
    }
    let position = 2;
    setReached(position);
    timer.current = setInterval(() => {
      position += 1;
      setReached(position);
      if (position > stops) clearInterval(timer.current);
    }, STEP_MS);
  }

  function reset() {
    clearInterval(timer.current);
    setRoute(null);
    setReached(2);
  }

  const chosen = route && routes[route];
  const finished = chosen && reached > chosen.stops;

  return (
    <figure className="rounded-xl border border-line bg-panel">
      <figcaption className="border-b border-line px-5 py-4 sm:px-6">
        <span className="block font-display text-lg font-medium">Try the approval flow</span>
        <span className="block text-base text-muted">This is a simulation. It does not run code or contact INGINITRON.</span>
      </figcaption>
      <ol className="px-5 pt-6 sm:px-6">
        {steps.map((step, index) => {
          const number = index + 1;
          const skipped = finished && number > chosen.stops;
          const isReached = number <= reached && !skipped;
          const failedHere = finished && (chosen.tone === 'back' && number === chosen.stops);
          const passed = isReached && !failedHere && (number < reached || (finished && !failedHere));
          return (
            <li key={step.id} className={`relative flex gap-4 pb-6 transition-opacity duration-300 ${skipped ? 'opacity-55' : ''}`}>
              {index < steps.length - 1 && (
                <span aria-hidden="true" className="absolute top-8 bottom-0 left-[0.9375rem] w-0.5 bg-line">
                  <span
                    className={`block h-full w-full origin-top bg-blue transition-transform duration-300 ${number < reached && !(finished && number >= chosen.stops) ? 'scale-y-100' : 'scale-y-0'}`}
                  />
                </span>
              )}
              <span
                aria-hidden="true"
                className={`z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                  failedHere
                    ? 'border-violet bg-panel text-violet'
                    : passed
                      ? 'border-blue-deep bg-blue-deep text-white'
                      : isReached
                        ? 'border-blue bg-panel'
                        : 'border-line bg-panel'
                }`}
              >
                {failedHere ? <X size={16} /> : passed ? <Check size={16} /> : isReached ? <span className="size-2 rounded-full bg-blue" /> : null}
              </span>
              <div className="min-w-0 flex-1">
                <p className={`font-medium ${isReached ? 'text-text' : 'text-muted'}`}>{step.title}</p>
                <p className="text-base leading-snug text-muted">{step.detail}</p>
                {step.id === 'decide' && !route && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Choice primary onClick={() => choose('pass')}>
                      Approve
                    </Choice>
                    <Choice onClick={() => choose('fail')}>Approve a bad fix</Choice>
                    <Choice onClick={() => choose('reject')}>Reject</Choice>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="flex min-h-20 items-center justify-between gap-4 border-t border-line px-5 py-3 sm:px-6">
        <p
          role="status"
          className={`text-base ${finished ? (chosen.tone === 'good' ? 'font-medium text-cyan' : 'font-medium text-violet') : 'text-muted'}`}
        >
          {finished ? chosen.outcome : route ? 'Applying the change' : 'Waiting for your decision'}
        </p>
        {route && (
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-md px-3 text-base text-muted transition-colors hover:bg-raised hover:text-text"
          >
            <RotateCcw size={16} aria-hidden="true" />
            Start again
          </button>
        )}
      </div>
    </figure>
  );
}

function Choice({ primary = false, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-md px-4 text-base font-medium transition-colors ${
        primary ? 'bg-blue-deep text-white hover:bg-blue-bright' : 'border border-line bg-raised text-text hover:border-muted'
      }`}
    >
      {children}
    </button>
  );
}
