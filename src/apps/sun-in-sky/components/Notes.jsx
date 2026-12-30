import { effectiveTilt } from '../solar.js';

function Note({ color, title, children }) {
  return (
    <div className="note" role="note" style={{ borderLeftColor: color }}>
      <strong style={{ color }}>{title}:</strong> {children}
    </div>
  );
}

export default function Notes({ latitude, tilt, declination, dayType, viewMode }) {
  const tropic = effectiveTilt(tilt);
  const isDay = viewMode === 'day';
  return (
    <>
      {tilt === 0 && (
        <Note color="#6ab0f3" title="No axial tilt">
          There are no seasons and the sun&apos;s path is the same every day. Everywhere has 12 hours of daylight,
          except at the poles, where the sun stays on the horizon.
        </Note>
      )}
      {tropic > 50 && (
        <Note color="#e67e22" title="Extreme tilt">
          The polar circles are now at {(90 - tropic).toFixed(0)}° latitude. Most of the planet has midnight sun or
          polar night for part of the year.
        </Note>
      )}
      {isDay && dayType === 'midnight-sun' && (
        <Note color="#f4d03f" title="Midnight Sun">
          At this latitude and date the sun never sets. It happens inside the polar circles during local summer.
        </Note>
      )}
      {isDay && dayType === 'polar-night' && (
        <Note color="#60a5fa" title="Polar Night">
          At this latitude and date the sun never rises. It happens inside the polar circles during local winter.
        </Note>
      )}
      {isDay && latitude === 0 && Math.abs(declination) < 2 && (
        <Note color="#4ade80" title="Equator at Equinox">
          The noon sun passes almost directly overhead, and day and night are each about 12 hours.
        </Note>
      )}
    </>
  );
}
