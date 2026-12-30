import { effectiveTilt, isRetrograde } from '../solar.js';
import { PLANETS, PLANET_NOTES, matchPlanet } from '../planets.js';

/** Slider over several orders of magnitude, snapping to Earth's values. */
function LogSlider({ label, value, min, max, snap, unit, color, onChange, title }) {
  const position = Math.round((Math.log(value / min) / Math.log(max / min)) * 1000);
  const toValue = (p) => {
    const raw = min * (max / min) ** (p / 1000);
    return Math.abs(raw / snap - 1) < 0.02 ? snap : Number(raw.toPrecision(3));
  };
  const text = `${Number(value.toPrecision(6)).toLocaleString('en-US')}${unit}`;
  return (
    <label className="parameter">
      <span>{label}: <span className="value" style={{ color }}>{text}</span></span>
      <input type="range" min={0} max={1000} value={position} onChange={(e) => onChange(toValue(Number(e.target.value)))}
        aria-label={`${label} slider`} aria-valuetext={text} title={title} style={{ accentColor: color }} />
    </label>
  );
}

export default function PlanetControls({ world, onChange }) {
  const { tilt, dayLength, yearLength } = world;
  const planet = matchPlanet(world);
  const tropic = effectiveTilt(tilt);

  return (
    <div className="planet-controls">
      <h2>Planetary Parameters</h2>
      <div className="chip-row">
        {PLANETS.map(({ name, ...values }) => (
          <button key={name} className="chip blue" aria-pressed={planet === name} onClick={() => onChange(values)}>{name}</button>
        ))}
      </div>

      <div className="parameters">
        <label className="parameter">
          <span>Axial Tilt: <span className="value blue">{tilt.toFixed(1)}°</span></span>
          <input type="range" min={0} max={180} step={0.1} value={tilt} onChange={(e) => onChange({ tilt: Number(e.target.value) })}
            aria-label="Axial tilt slider" aria-valuetext={`${tilt.toFixed(1)} degrees`} title="Above 90° the planet spins backwards." style={{ accentColor: '#6ab0f3' }} />
        </label>
        <LogSlider label="Day Length" value={dayLength} min={1} max={6000} snap={24} unit="h" color="#4ade80"
          title="Hours from noon to noon. Earth is 24." onChange={(v) => onChange({ dayLength: v })} />
        <LogSlider label="Year Length" value={yearLength} min={0.5} max={100000} snap={365} unit=" days" color="#fb923c"
          title="Local days per orbit. Earth is 365." onChange={(v) => onChange({ yearLength: v })} />
      </div>

      <p className="small">
        Tropics: ±{tropic.toFixed(1)}° · Polar circles: ±{(90 - tropic).toFixed(1)}°
        {isRetrograde(tilt) && ' · Spins backwards: the sun rises in the west'}
      </p>
      {PLANET_NOTES[planet] && <p className="small">{PLANET_NOTES[planet]}</p>}
      <details className="small">
        <summary>About this model</summary>
        <p>
          Sun positions are for the centre of the sun over a flat horizon, with no atmospheric refraction. Earth
          includes its elliptical orbit and the equation of time; other planets are drawn with circular orbits, and
          their dates are numbered from the start of an arbitrary year.
        </p>
      </details>
    </div>
  );
}
