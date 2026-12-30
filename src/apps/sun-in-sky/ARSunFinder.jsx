import { useEffect, useRef, useState } from 'react';
import { cameraQuaternion, headingToAlpha, locateSun, realSun } from './arMath.js';
import { cardinal, timezoneLongitude, wrap360 } from './solar.js';

const VERTICAL_FOV = 65; // typical phone camera held upright; browsers do not report it

const screenAngle = () => window.screen.orientation?.angle ?? window.orientation ?? 0;

/**
 * Points at the real sun for the current time and place, over the camera feed.
 *
 * @param {Promise<string>} permission motion-sensor permission, requested by the
 *   tap that opened this view (iOS refuses requests made later)
 * @param {number} fallbackLatitude used if the device will not give its location
 */
export default function ARSunFinder({ permission, fallbackLatitude, onClose }) {
  const videoRef = useRef(null);
  const closeRef = useRef(null);
  const [orientation, setOrientation] = useState(null);
  const [denied, setDenied] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [place, setPlace] = useState(null);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const clock = setInterval(() => setNow(new Date()), 5000);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearInterval(clock);
      opener?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    let live = true;
    const approximate = () => live && setPlace({ latitude: fallbackLatitude, longitude: timezoneLongitude(), approximate: true });
    if (!navigator.geolocation) approximate();
    else {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => live && setPlace({ latitude: coords.latitude, longitude: coords.longitude }),
        approximate,
        { timeout: 10000 },
      );
    }
    return () => {
      live = false;
    };
  }, [fallbackLatitude]);

  useEffect(() => {
    let live = true;
    let stream;
    Promise.resolve(navigator.mediaDevices?.getUserMedia({ video: { facingMode: 'environment' }, audio: false }))
      .then((s) => {
        if (!s) throw new Error('No camera');
        if (!live) return s.getTracks().forEach((t) => t.stop());
        stream = s;
        videoRef.current.srcObject = s;
        return undefined;
      })
      .catch(() => live && setCameraError(true));
    return () => {
      live = false;
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  useEffect(() => {
    let live = true;
    let frame = null;
    let latest = null;
    let compassOffset = null;
    let hasAbsolute = false;

    const onOrientation = (e) => {
      if (e.alpha === null || e.beta === null) return;
      let alpha = e.alpha;
      let compass = true;
      if (typeof e.webkitCompassHeading === 'number') {
        // iOS: alpha starts at an arbitrary direction. Learn the offset from
        // the compass while the phone is flat, where its heading is reliable.
        if (Math.abs(e.beta) < 45 && Math.abs(e.gamma) < 45) {
          compassOffset = wrap360(headingToAlpha(e.webkitCompassHeading) - e.alpha);
        }
        compass = compassOffset !== null;
        alpha = e.alpha + (compassOffset ?? 0);
      } else if (e.type === 'deviceorientationabsolute' || e.absolute) {
        hasAbsolute = true;
      } else {
        if (hasAbsolute) return;
        compass = false;
      }
      latest = { alpha, beta: e.beta, gamma: e.gamma ?? 0, screen: screenAngle(), compass };
      // Draw at most once per frame.
      frame ??= requestAnimationFrame(() => {
        frame = null;
        setOrientation(latest);
      });
    };

    Promise.resolve(permission).then(
      (result) => {
        if (!live) return;
        if (result !== 'granted') return setDenied(true);
        window.addEventListener('deviceorientationabsolute', onOrientation);
        window.addEventListener('deviceorientation', onOrientation);
      },
      () => live && setDenied(true),
    );
    return () => {
      live = false;
      if (frame !== null) cancelAnimationFrame(frame);
      window.removeEventListener('deviceorientationabsolute', onOrientation);
      window.removeEventListener('deviceorientation', onOrientation);
    };
  }, [permission]);

  const sun = place && realSun(now, place.latitude, place.longitude);
  const target = sun && orientation && locateSun(
    cameraQuaternion(orientation.alpha, orientation.beta, orientation.gamma, orientation.screen),
    sun.azimuth,
    sun.altitude,
    { verticalFov: VERTICAL_FOV, aspect: window.innerWidth / window.innerHeight },
  );
  const aligned = target && target.offset < 8;

  return (
    <div className="ar" role="dialog" aria-modal="true" aria-label="AR Sun Finder">
      <video ref={videoRef} autoPlay playsInline muted />

      {target && (target.inView ? (
        <div className={`ar-sun ${aligned ? 'aligned' : ''}`} style={{ left: `${50 + target.x * 50}%`, top: `${50 - target.y * 50}%` }}>☀️</div>
      ) : (
        <div className="ar-arrow" style={{ transform: `translate(-50%, -50%) rotate(${target.bearing}deg)` }}>
          <span>▲</span>
        </div>
      ))}

      <span className="ar-badge">EXPERIMENTAL</span>
      <button ref={closeRef} className="ar-close" onClick={onClose} aria-label="Close AR Sun Finder">✕</button>

      <div className="ar-messages" role="status">
        {denied && <p>Motion sensor access was refused. Allow it in your browser settings, then try again.</p>}
        {!denied && !orientation && <p>Waiting for motion sensors… If nothing happens, this device may not have them.</p>}
        {orientation && !orientation.compass && <p>No compass reading yet, so the direction may be wrong. Hold the phone flat for a moment.</p>}
        {cameraError && <p>Camera unavailable{target ? ', but the arrow still works' : ''}.</p>}
        {place?.approximate && <p>Location unavailable: using latitude {fallbackLatitude}° and your time zone.</p>}
        {sun && sun.altitude < 0 && <p>The sun is below the horizon right now.</p>}
      </div>

      <div className="ar-info">
        {sun ? (
          <>
            <strong>{!target ? 'The sun is now at' : aligned ? 'Aligned with the sun' : 'Turn toward the arrow'}</strong>
            <span>{sun.azimuth.toFixed(0)}° {cardinal(sun.azimuth)} · {sun.altitude.toFixed(0)}° elevation</span>
          </>
        ) : <span>Finding your location…</span>}
        <span>Never look directly at the sun. Phone compasses can be off by several degrees.</span>
      </div>
    </div>
  );
}
