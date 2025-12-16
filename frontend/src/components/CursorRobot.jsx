import React, { useEffect, useRef } from 'react';

const CursorRobot = () => {
  const robotRef = useRef(null);
  const eyesRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!robotRef.current || !eyesRef.current) return;

      const robot = robotRef.current.getBoundingClientRect();
      const robotCenterX = robot.left + robot.width / 2;
      const robotCenterY = robot.top + robot.height / 2;

      const deltaX = e.clientX - robotCenterX;
      const deltaY = e.clientY - robotCenterY;

      const angle = Math.atan2(deltaY, deltaX);
      const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY) / 30, 8);

      const moveX = Math.cos(angle) * distance;
      const moveY = Math.sin(angle) * distance;

      eyesRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={robotRef}
      className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2 animate-float"
    >
      <svg
        width="200"
        height="240"
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-2xl"
      >
        {/* Robot Body */}
        <rect x="50" y="80" width="100" height="120" rx="15" fill="#D4AF73" opacity="0.9" />
        <rect x="55" y="85" width="90" height="110" rx="12" fill="#1a1510" />

        {/* Robot Head */}
        <rect x="60" y="40" width="80" height="60" rx="20" fill="#D4AF73" />
        <rect x="65" y="45" width="70" height="50" rx="15" fill="#1a1510" />

        {/* Antenna */}
        <line x1="100" y1="40" x2="100" y2="20" stroke="#D4AF73" strokeWidth="3" strokeLinecap="round" />
        <circle cx="100" cy="15" r="6" fill="#C9A25D" className="animate-pulse" />

        {/* Eyes Container */}
        <g ref={eyesRef} className="transition-transform duration-200 ease-out">
          {/* Left Eye */}
          <circle cx="80" cy="65" r="12" fill="#D4AF73" />
          <circle cx="80" cy="65" r="6" fill="#000" />
          <circle cx="82" cy="63" r="2" fill="#fff" />

          {/* Right Eye */}
          <circle cx="120" cy="65" r="12" fill="#D4AF73" />
          <circle cx="120" cy="65" r="6" fill="#000" />
          <circle cx="122" cy="63" r="2" fill="#fff" />
        </g>

        {/* Smile */}
        <path d="M 80 80 Q 100 90 120 80" stroke="#D4AF73" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Arms */}
        <rect x="30" y="100" width="15" height="60" rx="7" fill="#D4AF73" opacity="0.8" />
        <rect x="155" y="100" width="15" height="60" rx="7" fill="#D4AF73" opacity="0.8" />

        {/* Chest Panel */}
        <rect x="70" y="100" width="60" height="40" rx="8" fill="#D4AF73" opacity="0.3" />
        <circle cx="100" cy="120" r="8" fill="#C9A25D" className="animate-pulse" />

        {/* Legs */}
        <rect x="70" y="200" width="25" height="35" rx="8" fill="#D4AF73" opacity="0.8" />
        <rect x="105" y="200" width="25" height="35" rx="8" fill="#D4AF73" opacity="0.8" />
      </svg>
    </div>
  );
};

export default CursorRobot;