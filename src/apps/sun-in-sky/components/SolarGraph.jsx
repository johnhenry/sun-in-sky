import { useEffect, useMemo, useRef, useState } from 'react';
import {
  altAz, formatDay, formatHour, seasonFractions,
  sunAt, timelineDays, usesCalendar, wrap180, yearEnvelope,
} from '../solar.js';

const HEIGHT = 280;
const PAD = { top: 20, right: 12, bottom: 48, left: 52 };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_STARTS = [1, 32, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
const SEASON_COLORS = ['#4ade80', '#f4d03f', '#fb923c', '#60a5fa'];
/** Points drawn per local day in the year view. */
const SAMPLES_PER_DAY = 16;
/** Past this many days the daily swings merge on screen, so the year is filled in as a band. */
const MAX_TRACED_DAYS = 2500;

function useWidth() {
  const ref = useRef(null);
  const [width, setWidth] = useState(800);
  useEffect(() => {
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return [ref, Math.max(width, 200)];
}

function domain(values, mode) {
  if (mode === 'fixed') return [-90, 90];
  if (mode === 'wide') return [-135, 135];
  const low = Math.min(...values);
  const high = Math.max(...values);
  const pad = Math.max((high - low) * 0.15, 8);
  let min = Math.floor((low - pad) / 10) * 10;
  let max = Math.ceil((high + pad) / 10) * 10;
  if (low < 0 && high > 0) {
    min = Math.min(min, -15);
    max = Math.max(max, 15);
  }
  return [Math.max(min, -90), Math.min(max, 90)];
}

const path = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' ');

export default function SolarGraph({ world, viewMode, yAxisMode, minute, sun, day, label, describedBy }) {
  const [wrapRef, width] = useWidth();
  const [hover, setHover] = useState(null); // position along the x axis, 0 to 1
  const { latitude, tilt, dayLength, yearLength, orbit, meanTime } = world;
  const isDay = viewMode === 'day';
  const minutesPerDay = dayLength * 60;
  const days = timelineDays(yearLength);
  const dayIndex = Math.floor(minute / minutesPerDay);

  const curve = useMemo(() => {
    if (!isDay) return null;
    const w = { latitude, tilt, dayLength, yearLength, orbit, meanTime };
    return Array.from({ length: 241 }, (_, i) => {
      // Stop just short of the last instant so it stays on this day.
      const hour = Math.min(i / 240, 0.999999) * dayLength;
      return { position: i / 240, altitude: sunAt((dayIndex * dayLength + hour) * 60, w).altitude };
    });
  }, [isDay, latitude, tilt, dayLength, yearLength, orbit, meanTime, dayIndex]);

  const envelope = useMemo(
    () => (isDay ? null : yearEnvelope({ latitude, tilt, orbit, yearLength })),
    [isDay, latitude, tilt, orbit, yearLength],
  );

  // The year view traces the sun hour by hour through every day.
  const yearCurve = useMemo(() => {
    if (isDay || days > MAX_TRACED_DAYS) return null;
    const w = { latitude, tilt, dayLength, yearLength, orbit, meanTime };
    const samples = Math.max(720, days * SAMPLES_PER_DAY);
    const total = days * dayLength * 60;
    return Array.from({ length: samples + 1 }, (_, i) => {
      const position = i / samples;
      return { position, altitude: sunAt(Math.min(position, 0.999999) * total, w).altitude };
    });
  }, [isDay, latitude, tilt, dayLength, yearLength, orbit, meanTime, days]);

  const seasons = useMemo(() => seasonFractions(orbit), [orbit]);

  const values = isDay ? curve.map((p) => p.altitude) : envelope.flatMap((p) => [p.max, p.min]);
  const [yMin, yMax] = domain(values, yAxisMode);

  const graphWidth = width - PAD.left - PAD.right;
  const graphHeight = HEIGHT - PAD.top - PAD.bottom;
  const bottom = PAD.top + graphHeight;
  const toX = (position) => PAD.left + position * graphWidth;
  const toY = (altitude) => PAD.top + ((yMax - altitude) / (yMax - yMin)) * graphHeight;
  const clampY = (altitude) => Math.min(bottom, Math.max(PAD.top, toY(altitude)));

  const step = yMax - yMin <= 50 ? 10 : yMax - yMin <= 100 ? 15 : yMax - yMin <= 150 ? 20 : 30;
  const gridLines = [];
  for (let a = Math.ceil(yMin / step) * step; a <= yMax; a += step) gridLines.push(a);

  // Thousands of points: rebuild the path only when its shape changes, not on every tick of playback.
  const yearPath = useMemo(() => {
    if (!yearCurve) return null;
    const x = (position) => PAD.left + position * graphWidth;
    const y = (altitude) => PAD.top + ((yMax - altitude) / (yMax - yMin)) * graphHeight;
    return path(yearCurve.map((p) => [x(p.position), y(p.altitude)]));
  }, [yearCurve, graphWidth, graphHeight, yMin, yMax]);

  const currentX = toX(isDay ? sun.hourOfDay / dayLength : minute / (days * minutesPerDay));
  const currentY = toY(sun.altitude);

  const equinox = isDay && tilt > 0 && Math.abs(sun.declination) > 2
    ? path(
        Array.from({ length: 121 }, (_, i) => {
          const hourAngle = wrap180((i / 120 - 0.5) * 360 + (meanTime ? sun.eot : 0));
          return [toX(i / 120), toY(altAz(latitude, 0, hourAngle).altitude)];
        }),
      )
    : null;

  const xTicks = (() => {
    if (isDay) {
      return [0, 0.25, 0.5, 0.75, 1].map((p) => ({
        position: p,
        text: `${Math.round(p * dayLength)}h`,
        anchor: p === 1 ? 'end' : 'middle',
      }));
    }
    if (usesCalendar(yearLength)) {
      const every = graphWidth < 420 ? 2 : 1;
      return MONTH_STARTS.map((d, i) => ({
        position: (d - 1) / days,
        text: i % every === 0 ? MONTHS[i] : '',
        anchor: 'start',
      }));
    }
    const count = days < 8 ? days : 4;
    return Array.from({ length: count }, (_, i) => {
      const d = Math.floor((i / count) * days) + 1;
      return { position: (d - 1) / days, text: `Day ${d}`, anchor: 'start' };
    });
  })();

  const readout = (() => {
    if (hover === null) return null;
    if (isDay) {
      const hour = Math.min(hover, 0.999999) * dayLength;
      const altitude = sunAt((dayIndex * dayLength + hour) * 60, world).altitude;
      return { altitude, lines: [`${altitude.toFixed(1)}°`, formatHour(hover * dayLength), altitude >= 0 ? 'Above horizon' : 'Below horizon'] };
    }
    const at = Math.min(hover, 0.999999) * days * minutesPerDay;
    const { altitude } = sunAt(at, world);
    return {
      altitude,
      lines: [`${altitude.toFixed(1)}°`, formatHour((at % minutesPerDay) / 60), formatDay(Math.floor(at / minutesPerDay) + 1, yearLength)],
    };
  })();

  const point = (e) => {
    const x = e.clientX - e.currentTarget.getBoundingClientRect().left - PAD.left;
    setHover(x < 0 || x > graphWidth ? null : x / graphWidth);
  };

  const twilight = [
    [0, -6, 'rgba(135, 206, 250, 0.15)'],
    [-6, -12, 'rgba(70, 130, 180, 0.2)'],
    [-12, -18, 'rgba(25, 25, 112, 0.25)'],
    [-18, -200, 'rgba(10, 10, 30, 0.4)'],
  ];

  return (
    <div ref={wrapRef} className="graph">
      <svg
        width={width}
        height={HEIGHT}
        role="img"
        aria-label={label}
        aria-describedby={describedBy}
        onPointerMove={point}
        onPointerDown={point}
        // A finger lifting should leave the reading on screen.
        onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(null)}
      >
        <defs>
          <clipPath id="graphClip">
            <rect x={PAD.left} y={PAD.top} width={graphWidth} height={graphHeight} />
          </clipPath>
          <linearGradient id="sunGradient" gradientUnits="userSpaceOnUse" x1="0" y1={PAD.top} x2="0" y2={bottom}>
            <stop offset="0%" stopColor="#f4d03f" />
            <stop offset="100%" stopColor="#e67e22" />
          </linearGradient>
          <radialGradient id="sunDiskGradient">
            <stop offset="0%" stopColor="#FDB813" />
            <stop offset="70%" stopColor="#f4d03f" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#e67e22" stopOpacity="0.7" />
          </radialGradient>
        </defs>

        <rect x={PAD.left} y={PAD.top} width={graphWidth} height={graphHeight} fill="#27272a" rx="4" />

        <g clipPath="url(#graphClip)">
          {yAxisMode === 'wide' && [[135, 90], [-90, -135]].map(([top, low]) => (
            <rect key={top} x={PAD.left} y={toY(top)} width={graphWidth} height={toY(low) - toY(top)} fill="rgba(226, 95, 115, 0.12)" />
          ))}
          {isDay
            ? twilight.map(([top, low, fill]) => (
                <rect key={top} x={PAD.left} y={clampY(top)} width={graphWidth} height={clampY(low) - clampY(top)} fill={fill} />
              ))
            : <rect x={PAD.left} y={clampY(0)} width={graphWidth} height={bottom - clampY(0)} fill="rgba(35, 35, 52, 0.5)" />}
        </g>

        {!isDay && seasons.map((f, i) => (
          <line key={i} x1={toX((f * yearLength) / days)} x2={toX((f * yearLength) / days)} y1={PAD.top} y2={bottom}
            stroke={SEASON_COLORS[i]} strokeDasharray="3,3" opacity="0.6" />
        ))}

        {gridLines.map((a) => (
          <g key={a}>
            <line x1={PAD.left} x2={PAD.left + graphWidth} y1={toY(a)} y2={toY(a)} stroke="#393941" />
            <text x={PAD.left - 6} y={toY(a) + 4} textAnchor="end" className="axis">{a}°</text>
          </g>
        ))}
        {xTicks.map((t) => (
          <g key={t.position}>
            <line x1={toX(t.position)} x2={toX(t.position)} y1={PAD.top} y2={bottom} stroke="#393941" />
            <text x={toX(t.position)} y={bottom + 18} textAnchor={t.anchor} className="axis">{t.text}</text>
          </g>
        ))}

        {[[90, 'zenith +90°', 14], [-90, 'nadir -90°', -6]].map(([a, text, dy]) => yMin <= a && yMax >= a && (
          <g key={a}>
            <line x1={PAD.left} x2={PAD.left + graphWidth} y1={toY(a)} y2={toY(a)} stroke="#e25f73" strokeDasharray="4,3" opacity="0.6" />
            <text x={PAD.left + graphWidth - 4} y={toY(a) + dy} textAnchor="end" className="axis" fill="#e25f73">{text}</text>
          </g>
        ))}
        {yMin <= 0 && yMax >= 0 && (
          <g>
            <line x1={PAD.left} x2={PAD.left + graphWidth} y1={toY(0)} y2={toY(0)} stroke="#e67e22" strokeWidth="1.5" strokeDasharray="6,3" />
            <text x={PAD.left + graphWidth - 4} y={toY(0) - 5} textAnchor="end" className="axis horizon">horizon 0°</text>
          </g>
        )}

        <g clipPath="url(#graphClip)">
          {isDay ? (
            <>
              {equinox && <path d={equinox} fill="none" stroke="#a1a1a8" strokeDasharray="3,3" opacity="0.35" />}
              <path d={path(curve.map((p) => [toX(p.position), toY(p.altitude)]))} fill="none" stroke="url(#sunGradient)" strokeWidth="2.5" strokeLinecap="round" />
              {day.type === 'normal' && [[day.sunrise, '#e67e22'], [day.sunset, '#e25f73']].map(([hour, color]) => (
                <circle key={color} cx={toX(hour / dayLength)} cy={toY(0)} r="4" fill={color} />
              ))}
            </>
          ) : yearPath ? (
            <path d={yearPath} fill="none" stroke="url(#sunGradient)" strokeWidth="1.2" strokeLinecap="round" />
          ) : (
            <path
              d={`${path(envelope.map((p) => [toX(p.position), toY(p.max)]))} ${path(envelope.map((p) => [toX(p.position), toY(p.min)]).reverse()).replace('M', 'L')} Z`}
              fill="url(#sunGradient)"
              stroke="url(#sunGradient)"
              fillOpacity="0.55"
            />
          )}
          <circle cx={currentX} cy={currentY} r="12" fill="url(#sunDiskGradient)" opacity="0.4" />
          <circle cx={currentX} cy={currentY} r="8" fill="url(#sunDiskGradient)" stroke="#FDB813" />
        </g>
        <text x={currentX} y={currentY} fontSize="20" textAnchor="middle" dominantBaseline="middle" aria-hidden="true" style={{ pointerEvents: 'none' }}>
          ☀️
        </text>

        {readout && (
          <g style={{ pointerEvents: 'none' }}>
            <line x1={toX(hover)} x2={toX(hover)} y1={PAD.top} y2={bottom} stroke="#a1a1a8" strokeDasharray="2,2" opacity="0.6" />
            <line x1={PAD.left} x2={PAD.left + graphWidth} y1={toY(readout.altitude)} y2={toY(readout.altitude)} stroke="#a1a1a8" strokeDasharray="2,2" opacity="0.5" />
            <g transform={`translate(${Math.min(toX(hover) + 10, width - 132)}, ${Math.max(PAD.top, Math.min(clampY(readout.altitude) - 30, bottom - 56))})`}>
              <rect width="128" height="54" fill="#27272a" stroke="#6ab0f3" strokeWidth="1.5" rx="4" opacity="0.95" />
              {readout.lines.map((line, i) => (
                <text key={i} x="8" y={16 + i * 15} className="axis" fill={i ? '#e9e9ea' : '#f4d03f'}>{line}</text>
              ))}
            </g>
          </g>
        )}

        <text x="12" y={PAD.top + graphHeight / 2} textAnchor="middle" className="axis" transform={`rotate(-90, 12, ${PAD.top + graphHeight / 2})`}>
          Altitude (°)
        </text>
        <text x={PAD.left + graphWidth / 2} y={HEIGHT - 6} textAnchor="middle" className="axis">
          {isDay ? (meanTime ? 'Local Mean (Clock) Time' : 'Local Solar Time') : usesCalendar(yearLength) ? 'Month' : 'Local day'}
        </text>
      </svg>
    </div>
  );
}
