import { formatDay, formatHour, timelineDays } from '../solar.js';

export default function TimeControls({ world, minute, isPlaying, onPlay, onNow, onChange }) {
  const { dayLength, yearLength } = world;
  const minutesPerDay = dayLength * 60;
  const days = timelineDays(yearLength);
  const dayIndex = Math.floor(minute / minutesPerDay);
  const timeOfDay = minute - dayIndex * minutesPerDay;
  const setDay = (d) => onChange(Math.max(0, Math.min(days - 1, d)) * minutesPerDay + timeOfDay);
  const dayText = formatDay(dayIndex + 1, yearLength);
  const hourText = formatHour(timeOfDay / 60);

  return (
    <div className="time-controls">
      <div className="slider-row">
        <span className="slider-name">Time:</span>
        <button className="button" onClick={onNow} aria-label="Set to current date and time" title="Show the real sun for now">Now</button>
        <button className={`play ${isPlaying ? 'playing' : ''}`} onClick={onPlay}
          aria-label={isPlaying ? 'Pause animation' : 'Play animation'} title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}>
          {isPlaying ? '⏸' : '▶'}
        </button>
        <input type="range" min={0} max={Math.floor(minutesPerDay) - 1} step={1} value={Math.floor(timeOfDay)}
          onChange={(e) => onChange(dayIndex * minutesPerDay + Number(e.target.value))}
          aria-label="Time of day" aria-valuetext={hourText} />
        <span className="time-label">{dayText}, {hourText}</span>
      </div>
      {days > 1 && (
        <div className="slider-row">
          <span className="slider-name">Date:</span>
          <button className="button" onClick={() => setDay(dayIndex - 1)} aria-label="Previous day">‹</button>
          <input type="range" min={1} max={days} value={dayIndex + 1} onChange={(e) => setDay(Number(e.target.value) - 1)}
            aria-label="Day of year" aria-valuetext={dayText} />
          <button className="button" onClick={() => setDay(dayIndex + 1)} aria-label="Next day">›</button>
          <input className="field day-number" type="number" min={1} max={days} value={dayIndex + 1}
            onChange={(e) => e.target.value && setDay(Math.round(Number(e.target.value)) - 1)} aria-label="Day number" />
        </div>
      )}
    </div>
  );
}
