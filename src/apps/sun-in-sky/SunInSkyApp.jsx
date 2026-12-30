import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import SolarGraph from './components/SolarGraph.jsx';
import TimeControls from './components/TimeControls.jsx';
import Compass from './components/Compass.jsx';
import Segmented from './components/Segmented.jsx';
import LatitudeControl from './components/LatitudeControl.jsx';
import PlanetControls from './components/PlanetControls.jsx';
import Notes from './components/Notes.jsx';
import EarthSection from './components/EarthSection.jsx';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import BadgeToast from '../../shared/components/BadgeToast/BadgeToast.jsx';
import { useBadges } from '../../shared/hooks/useBadges.js';
import { useSimulation } from './useSimulation.js';
import { useKeyboard } from './useKeyboard.js';
import { usePlayback } from './usePlayback.js';
import { PLANETS, matchPlanet } from './planets.js';
import { latitudeIds } from './exploration.js';
import {
  cardinal, dayInfo, formatDay, formatHour, seasonFractions, skyPhase, sunAt, timelineDays, usesCalendar,
} from './solar.js';
import './SunInSky.css';

const LearnPanel = lazy(() => import('../../shared/components/LearnPanel/LearnPanel.jsx'));
const ChallengePanel = lazy(() => import('../../shared/components/ChallengePanel/ChallengePanel.jsx'));
const ARSunFinder = lazy(() => import('./ARSunFinder.jsx'));

const SEASONS = [
  { id: 'mar', name: 'Mar Equinox', other: 'Equinox 1' },
  { id: 'jun', name: 'Jun Solstice', other: 'Solstice 1' },
  { id: 'sep', name: 'Sep Equinox', other: 'Equinox 2' },
  { id: 'dec', name: 'Dec Solstice', other: 'Solstice 2' },
];
const TIMES = [
  { id: 'midnight', name: 'Midnight', fraction: 0 },
  { id: 'morning', name: 'Morning', fraction: 0.25 },
  { id: 'noon', name: 'Noon', fraction: 0.5 },
  { id: 'evening', name: 'Evening', fraction: 0.75 },
];

export default function SunInSkyApp() {
  const { world, minute, setMinute, setWorld, setSeason, setTimeOfDay, setNow } = useSimulation();
  const [latitude, setLatitude] = useState(45);
  const [longitude, setLongitude] = useState(null);
  const [meanTime, setMeanTime] = useState(false);
  const [viewMode, setViewMode] = useState('day');
  const [yAxisMode, setYAxisMode] = useState('dynamic');
  const [referenceFrame, setReferenceFrame] = useState('sun-fixed');
  const [isPlaying, setIsPlaying] = useState(false);
  const [panel, setPanel] = useState(null); // 'learn' | 'challenge'
  const [opened, setOpened] = useState({ learn: false, challenge: false }); // load panels on first use
  const [locating, setLocating] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [arPermission, setArPermission] = useState(null);
  const { toast, explore } = useBadges();

  const view = useMemo(() => ({ ...world, latitude, meanTime }), [world, latitude, meanTime]);
  const minutesPerDay = world.dayLength * 60;
  const dayIndex = Math.floor(minute / minutesPerDay);
  const sun = sunAt(minute, view);
  const day = dayInfo(dayIndex, view);
  const planet = matchPlanet(world);
  const calendar = usesCalendar(world.yearLength);
  const hasSensors = useMemo(
    () => (navigator.maxTouchPoints > 0 || 'ontouchstart' in window) && typeof DeviceOrientationEvent !== 'undefined',
    [],
  );

  const seasonDays = useMemo(
    () => seasonFractions(world.orbit).map((f) => Math.floor(f * world.yearLength)),
    [world.orbit, world.yearLength],
  );
  const nearSeason = (i) => Math.abs(dayIndex - seasonDays[i]) <= (world.yearLength < 10 ? 0 : 2);

  const closePanel = useCallback(() => setPanel(null), []);
  const closeAr = useCallback(() => setArPermission(null), []);
  const togglePanel = (name) => {
    setOpened((o) => ({ ...o, [name]: true }));
    setPanel((p) => (p === name ? null : name));
  };

  usePlayback({ isPlaying, setIsPlaying, viewMode, days: timelineDays(world.yearLength), setMinute });
  useKeyboard({
    disabled: panel !== null || arPermission !== null,
    viewMode, setViewMode, setYAxisMode, setIsPlaying, setMinute, setLatitude,
  });

  // Exploration badges. Wait for the controls to settle so that sweeping a
  // slider past a value does not count as visiting it.
  const nearbySeason = calendar && world.orbit === 'earth' ? SEASONS.find((_, i) => nearSeason(i))?.id : undefined;
  const latitudeKey = latitudeIds(latitude, world.tilt).join(' ');
  const phenomenon = viewMode === 'day' && day.type !== 'normal' ? day.type : undefined;
  useEffect(() => {
    const timer = setTimeout(() => {
      if (latitudeKey) explore('latitudes', latitudeKey.split(' '));
      if (phenomenon) explore('phenomena', [phenomenon]);
      if (nearbySeason) explore('seasons', [nearbySeason]);
      if (planet) explore('planets', [planet]);
    }, 800);
    return () => clearTimeout(timer);
  }, [latitudeKey, phenomenon, nearbySeason, planet, explore]);

  const locate = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    setLocationError('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLatitude(Math.round(coords.latitude * 10) / 10);
        setLongitude(coords.longitude);
        setLocating(false);
      },
      (error) => {
        setLocating(false);
        setLocationError(
          {
            1: 'Location permission denied. Enable location access in your browser settings.',
            2: 'Location information is unavailable.',
            3: 'Location request timed out.',
          }[error.code] ?? 'Unable to get your location.',
        );
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 0 },
    );
  };

  const showNow = () => {
    setIsPlaying(false);
    setMeanTime(false);
    setNow(longitude);
  };

  const openAr = () => {
    // iOS only allows this request while handling the tap itself.
    const request = DeviceOrientationEvent.requestPermission;
    setArPermission(typeof request === 'function' ? request.call(DeviceOrientationEvent) : Promise.resolve('granted'));
  };

  /** Settings from a button in a lesson. */
  const applyLesson = (s) => {
    setIsPlaying(false);
    if (s.planet) {
      const { name: _name, ...values } = PLANETS.find((p) => p.name === s.planet);
      setWorld(values);
    }
    if (s.tilt !== undefined) setWorld({ tilt: s.tilt });
    if (s.latitude !== undefined) setLatitude(s.latitude);
    if (s.view) setViewMode(s.view);
    if (s.frame) setReferenceFrame(s.frame);
    if (s.clock) setMeanTime(s.clock === 'mean');
    if (s.date) setSeason(SEASONS.findIndex((season) => season.id === s.date));
    if (s.time) setTimeOfDay(TIMES.find((t) => t.id === s.time).fraction);
    if (s.play) setIsPlaying(true);
  };

  const dateText = formatDay(dayIndex + 1, world.yearLength);
  const hourText = formatHour(sun.hourOfDay);
  const noonAltitude = sunAt((dayIndex + 0.5) * minutesPerDay, view).altitude;
  const description =
    `${dateText} at ${hourText}, latitude ${latitude}°. The sun is ${Math.abs(sun.altitude).toFixed(1)}° ` +
    `${sun.altitude >= 0 ? 'above' : 'below'} the horizon, toward ${cardinal(sun.azimuth)} (${skyPhase(sun.altitude).toLowerCase()}). ` +
    (day.type === 'normal'
      ? `Sunrise ${formatHour(day.sunrise)}, sunset ${formatHour(day.sunset)}. `
      : day.type === 'midnight-sun' ? 'The sun does not set today. ' : 'The sun does not rise today. ') +
    `Noon altitude ${noonAltitude.toFixed(1)}°.`;

  return (
    <main className="sun-app">
      <header className="app-header">
        <div>
          <h1>Sun in Sky</h1>
          <p>Interactive solar position visualization</p>
        </div>
        <div className="panel-buttons">
          {[['learn', 'Learn'], ['challenge', 'Challenge']].map(([name, text]) => (
            <button key={name} className={`panel-button ${name}`} aria-expanded={panel === name} onClick={() => togglePanel(name)}>
              {text}
            </button>
          ))}
        </div>
      </header>

      <div className="graph-header">
        <div>
          <h2>Solar Altitude Throughout {viewMode === 'day' ? 'Day' : 'Year'}</h2>
          <p className="keyboard-hint">Arrow keys step time and latitude (Shift for more), Space plays, D switches view</p>
        </div>
        <div className="graph-options">
          <Segmented label="Y-axis mode" accent="#6ab0f3" value={yAxisMode} onChange={setYAxisMode}
            options={[
              { value: 'dynamic', text: 'Auto', label: 'Y-axis automatic mode' },
              { value: 'fixed', text: '±90°', label: 'Y-axis fixed ±90° mode' },
              { value: 'wide', text: '±135°', label: 'Y-axis wide ±135° mode' },
            ]} />
          <Segmented label="View mode" accent="#8c7ae6" value={viewMode} onChange={setViewMode}
            options={[{ value: 'day', text: 'Day', label: 'Day view' }, { value: 'year', text: 'Year', label: 'Year view' }]} />
        </div>
      </div>

      <p id="sky-description" className="visually-hidden">{description}</p>
      <SolarGraph world={view} viewMode={viewMode} yAxisMode={yAxisMode} minute={minute} sun={sun} day={day}
        label={`Solar altitude graph. Current altitude ${sun.altitude.toFixed(1)}°`} describedBy="sky-description" />

      <TimeControls world={world} minute={minute} isPlaying={isPlaying} onPlay={() => setIsPlaying((p) => !p)}
        onNow={showNow} onChange={setMinute} />

      <Compass azimuth={sun.azimuth} altitude={sun.altitude}>
        {hasSensors && (
          <button className="button ar-button" onClick={openAr} aria-label="AR Sun Finder" title="Point your device at the sun">
            <span aria-hidden="true">📱</span> Find Sun <span className="experimental">EXPERIMENTAL</span>
          </button>
        )}
      </Compass>

      <div className="presets">
        {/* A year of only a day or two (Mercury, Venus) has no dates to jump between. */}
        {world.yearLength >= 4 && (
          <div className="chip-row" role="group" aria-label="Date presets">
            {calendar && (
              <button className="chip yellow" aria-pressed={dayIndex === 0} onClick={() => setMinute((m) => m % minutesPerDay)}>Jan 1</button>
            )}
            {SEASONS.map((season, i) => (
              <button key={season.id} className="chip yellow" aria-pressed={nearSeason(i)} onClick={() => setSeason(i)}>
                {world.orbit === 'earth' ? season.name : season.other}
              </button>
            ))}
          </div>
        )}
        <div className="chip-row" role="group" aria-label="Time presets">
          {TIMES.map((t) => (
            <button key={t.id} className="chip purple" aria-pressed={Math.abs(sun.hourOfDay / world.dayLength - t.fraction) < 0.01}
              onClick={() => setTimeOfDay(t.fraction)}>
              {t.name}
            </button>
          ))}
        </div>
      </div>

      <div className="stats" role="status" aria-live={isPlaying ? 'off' : 'polite'} aria-label="Current solar statistics">
        <span><span className="muted">Altitude: </span><b className={sun.altitude >= 0 ? 'yellow' : 'blue'}>{sun.altitude.toFixed(1)}°</b></span>
        <span><span className="muted">Declination: </span>{sun.declination >= 0 ? '+' : ''}{sun.declination.toFixed(1)}°</span>
        <span>{skyPhase(sun.altitude)}</span>
        <span><span className="muted">Daylight: </span><b className="purple">{day.daylight.toFixed(1)}h</b></span>
        {day.type === 'normal' && (
          <>
            <span><span className="orange" aria-label="Sunrise">↑</span> {formatHour(day.sunrise)}</span>
            <span><span className="red" aria-label="Sunset">↓</span> {formatHour(day.sunset)}</span>
          </>
        )}
        {day.type === 'midnight-sun' && <b className="yellow">☀ Midnight Sun</b>}
        {day.type === 'polar-night' && <b className="purple">● Polar Night</b>}
        {world.orbit === 'earth' && (
          <span><span className="muted">Sundial vs clock: </span>{sun.eot >= 0 ? '+' : ''}{(sun.eot * 4 * world.dayLength / 24).toFixed(0)} min</span>
        )}
        <label className="toggle">
          <input type="checkbox" checked={meanTime} onChange={(e) => setMeanTime(e.target.checked)} /> Clock time
        </label>
      </div>
      {longitude === null && world.orbit === 'earth' && (
        <p className="small">&quot;Now&quot; estimates your longitude from your time zone. Press &quot;Here&quot; for your exact sun.</p>
      )}

      <div className="sliders">
        <LatitudeControl latitude={latitude} tilt={world.tilt} locating={locating} locationError={locationError}
          onChange={setLatitude} onHere={locate} />
        <PlanetControls world={world} onChange={setWorld} />
      </div>

      <Notes latitude={latitude} tilt={world.tilt} declination={sun.declination} dayType={day.type} viewMode={viewMode} />

      <EarthSection referenceFrame={referenceFrame} onFrame={setReferenceFrame} describedBy="sky-description"
        latitude={latitude} longitude={longitude ?? 0} tilt={world.tilt} orbit={world.orbit} planet={planet}
        solarLongitude={sun.longitude} declination={sun.declination} hourAngle={sun.hourAngle} />

      {opened.learn && (
        <ErrorBoundary message="The lessons could not be loaded. Reload the page to try again.">
          <Suspense fallback={null}>
            <LearnPanel isOpen={panel === 'learn'} onClose={closePanel} onAppControl={applyLesson} />
          </Suspense>
        </ErrorBoundary>
      )}
      {opened.challenge && (
        <ErrorBoundary message="The quiz could not be loaded. Reload the page to try again.">
          <Suspense fallback={null}>
            <ChallengePanel isOpen={panel === 'challenge'} onClose={closePanel} />
          </Suspense>
        </ErrorBoundary>
      )}
      {arPermission && (
        <ErrorBoundary message="The sun finder could not be loaded.">
          <Suspense fallback={null}>
            <ARSunFinder permission={arPermission} fallbackLatitude={latitude} onClose={closeAr} />
          </Suspense>
        </ErrorBoundary>
      )}
      <BadgeToast badge={toast} />
    </main>
  );
}
