import { latitudePresets } from '../exploration.js';
import { effectiveTilt } from '../solar.js';

export default function LatitudeControl({ latitude, tilt, locating, locationError, onChange, onHere }) {
  const tropic = effectiveTilt(tilt);
  const circle = 90 - tropic;
  const text = `${Number.isInteger(latitude) ? latitude : latitude.toFixed(1)}°`;

  return (
    <div className="latitude">
      <div className="latitude-heading">
        <label htmlFor="latitude">Latitude: <span className="value purple">{text}</span></label>
        <button className="button" onClick={onHere} disabled={locating} aria-label="Set to current latitude" title="Use your device's location">
          {locating ? 'Getting...' : 'Here'}
        </button>
        {tropic > 0 && Math.abs(latitude) > circle && (
          <span className="inside-circle">Inside {latitude > 0 ? 'Arctic' : 'Antarctic'} Circle</span>
        )}
      </div>
      {locationError && <p className="error" role="alert">{locationError}</p>}

      <div className="latitude-bar">
        <input id="latitude" type="range" min={-90} max={90} value={latitude} onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Latitude slider" aria-valuetext={`${text} ${latitude >= 0 ? 'North' : 'South'}`}
          title="Use Up/Down arrows to adjust. Hold Shift for steps of 10°." />
        {tropic > 0 && [[tropic, '#f4d03f'], [-tropic, '#f4d03f'], [circle, '#60a5fa'], [-circle, '#60a5fa']].map(([value, color], i) => (
          <span key={i} className="tick" style={{ left: `${((value + 90) / 180) * 100}%`, background: color }} />
        ))}
      </div>

      <div className="latitude-presets">
        {latitudePresets(tilt).map((p) => (
          <button key={p.id} className="chip purple" aria-pressed={Math.abs(latitude - p.value) <= 0.5} onClick={() => onChange(p.value)}>
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}
