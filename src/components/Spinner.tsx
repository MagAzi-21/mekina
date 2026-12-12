import { useEffect, useState } from 'react';

export function Spinner() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShow(false);
    }, 5000);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div id="spinner" className={`mekina-loader${show ? ' show' : ''}`}>
      <div className="mekina-drift-stage" aria-label="Loading Mekina">
        <div className="mekina-drift-track"></div>
        <div className="mekina-drift-orbit">
          <svg
            className="mekina-drift-car"
            width="28"
            height="48"
            viewBox="0 0 28 48"
            fill="none"
            aria-hidden="true"
          >
            {/* Wheels */}
            <rect x="1" y="7" width="4" height="9" rx="1.5" fill="currentColor" />
            <rect x="23" y="7" width="4" height="9" rx="1.5" fill="currentColor" />
            <rect x="1" y="32" width="4" height="9" rx="1.5" fill="currentColor" />
            <rect x="23" y="32" width="4" height="9" rx="1.5" fill="currentColor" />
            {/* Body */}
            <rect x="4" y="3" width="20" height="42" rx="7" fill="currentColor" />
            {/* Windshield & Roof */}
            <rect x="7" y="13" width="14" height="19" rx="4" fill="#EA001E" />
            {/* Headlights */}
            <rect x="6" y="4" width="5" height="2" rx="1" fill="#ffffff" />
            <rect x="17" y="4" width="5" height="2" rx="1" fill="#ffffff" />
            {/* Taillights */}
            <rect x="6" y="42" width="5" height="2" rx="1" fill="#EA001E" />
            <rect x="17" y="42" width="5" height="2" rx="1" fill="#EA001E" />
          </svg>
        </div>
      </div>
      <div className="mekina-loader-label">MEKINA</div>
    </div>
  );
}
