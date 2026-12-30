import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import ErrorBoundary from './ErrorBoundary.jsx';
import Segmented from './Segmented.jsx';

const EarthVisualization = lazy(() => import('../EarthVisualization.jsx'));

const loading = (
  <div className="loading">
    <div className="spinner" />
    <p>Loading 3D Earth...</p>
  </div>
);

const FRAMES = [
  { value: 'sun-fixed', text: '☀️ Fixed', label: 'Sun fixed, Earth rotates', title: 'Sun stays still, planet turns (what actually happens)' },
  { value: 'earth-fixed', text: '🌍 Fixed', label: 'Earth fixed, Sun moves', title: 'Planet stays still, sun moves (what we observe)' },
];

export default function EarthSection({ referenceFrame, onFrame, describedBy, ...scene }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => typeof IntersectionObserver === 'undefined');

  // Three.js is large, so wait until the view is nearly on screen.
  useEffect(() => {
    if (visible) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: '100px' },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section aria-label="3D view">
      <div ref={ref} className="earth" role="img" aria-label="3D view of the planet and sun" aria-describedby={describedBy}>
        {visible ? (
          <ErrorBoundary message="The 3D view could not be loaded on this device.">
            <Suspense fallback={loading}>
              <EarthVisualization referenceFrame={referenceFrame} {...scene} />
            </Suspense>
          </ErrorBoundary>
        ) : loading}
      </div>
      <div className="earth-footer">
        <span>3D View: Purple marker shows your location. Drag to rotate, scroll to zoom.</span>
        <Segmented label="Reference frame" accent="#f4d03f" value={referenceFrame} options={FRAMES} onChange={onFrame} />
      </div>
    </section>
  );
}
