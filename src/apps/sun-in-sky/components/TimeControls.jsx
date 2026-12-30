import { formatDay, formatHour, timelineDays } from '../solar.js';

export default function TimeControls({ world, minute, isPlaying, onPlay, onNow, onChange }) {
  const { dayLength, yearLength } = world;
  const minutesPerDay = dayLength * 60;
  const days = timelineDays(yearLength);
  const dayIndex = Math.floor(minute / minutesPerDay);
  const timeOfDay = minute - dayIndex * minutesPerDay;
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
        {/* One slider for the whole year, so dragging runs through the days and seasons. */}
        <input type="range" min={0} max={Math.floor(days * minutesPerDay) - 1} step={15} value={Math.floor(minute)}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label="Time navigation slider" aria-valuetext={`${dayText}, ${hourText}`} />
        <span className="time-label">{dayText}, {hourText}</span>
      </div>
    </div>
  );
}
