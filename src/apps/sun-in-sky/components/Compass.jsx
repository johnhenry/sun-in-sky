import { useState } from 'react';
import { cardinal, wrap180 } from '../solar.js';

export default function Compass({ azimuth, altitude, children }) {
  // Accumulate rotation so the needle never swings the long way from 359° to 1°.
  const [rotation, setRotation] = useState(azimuth);
  const next = rotation + wrap180(azimuth - rotation);
  if (Math.abs(next - rotation) > 1e-6) setRotation(next);

  return (
    <div className="compass-card">
      <span className="muted">Sun Direction:</span>
      <div className="compass" aria-hidden="true">
        {['N', 'E', 'S', 'W'].map((d) => <span key={d} className={`point point-${d}`}>{d}</span>)}
        <div className="needle" style={{ transform: `translate(-50%, -100%) rotate(${next}deg)` }} />
      </div>
      <div className="compass-values">
        <span className="bearing">{Math.round(azimuth) % 360}° {cardinal(azimuth)}</span>
        <span className="muted">{altitude.toFixed(1)}° elevation</span>
      </div>
      {children}
    </div>
  );
}
