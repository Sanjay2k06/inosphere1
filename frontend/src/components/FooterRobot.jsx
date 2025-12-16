import React, { useEffect, useRef } from 'react';

const FooterRobot = () => {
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
    <div className="mt-20 flex justify-center">
      <div ref={robotRef} className="relative animate-float">
        <svg
          width="280"
          height="340"
          viewBox="0 0 280 340"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl filter drop-shadow-[0_0_30px_rgba(212,175,115,0.3)]"
        >
          {/* Robot Body */}
          <rect x="45" y="75" width="90" height="110" rx="14" fill="#D4AF73" opacity="0.9" />
          <rect x="50" y="80" width="80" height="100" rx="10" fill="#1a1510" />

          {/* Robot Head */}
          <rect x="55" y="35" width="70" height="55" rx="18" fill="#D4AF73" />
          <rect x="60" y="40" width="60" height="45" rx="13" fill="#1a1510" />

          {/* Antenna */}
          <line x1="90" y1="35" x2="90" y2="18" stroke="#D4AF73" strokeWidth="3" strokeLinecap="round" />
          <circle cx="90" cy="13" r="5" fill="#C9A25D" className="animate-pulse" />

          {/* Eyes Container */}
          <g ref={eyesRef} className="transition-transform duration-200 ease-out">
            {/* Left Eye */}
            <circle cx="73" cy="60" r="11" fill="#D4AF73" />
            <circle cx="73" cy="60" r="5" fill="#000" />
            <circle cx="75" cy="58" r="2" fill="#fff" />

            {/* Right Eye */}
            <circle cx="107" cy="60" r="11" fill="#D4AF73" />
            <circle cx="107" cy="60" r="5" fill="#000" />
            <circle cx="109" cy="58" r="2" fill="#fff" />
          </g>

          {/* Smile */}
          <path d="M 73 75 Q 90 83 107 75" stroke="#D4AF73" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Arms */}
          <rect x="28" y="95" width="13" height="55" rx="6" fill="#D4AF73" opacity="0.8" />
          <rect x="139" y="95" width="13" height="55" rx="6" fill="#D4AF73" opacity="0.8" />

          {/* Chest Panel */}
          <rect x="63" y="95" width="54" height="36" rx="7" fill="#D4AF73" opacity="0.3" />
          <circle cx="90" cy="113" r="7" fill="#C9A25D" className="animate-pulse" />

          {/* Legs */}
          <rect x="63" y="185" width="23" height="32" rx="7" fill="#D4AF73" opacity="0.8" />
          <rect x="94" y="185" width="23" height="32" rx="7" fill="#D4AF73" opacity="0.8" />
        </svg>
      </div>
    </div>
  );
};

export default FooterRobot;