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
          <defs>
            <linearGradient id="footerHeadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D4AF73" />
              <stop offset="100%" stopColor="#B8935F" />
            </linearGradient>
            <linearGradient id="footerBodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#D4AF73" />
              <stop offset="100%" stopColor="#A67C52" />
            </linearGradient>
          </defs>

          {/* Antenna */}
          <line x1="140" y1="38" x2="140" y2="15" stroke="#D4AF73" strokeWidth="4" strokeLinecap="round" />
          <circle cx="140" cy="10" r="7" fill="#C9A25D" className="animate-pulse" />
          <circle cx="140" cy="10" r="4" fill="#FFD700" className="animate-pulse" />

          {/* Robot Head - Detailed */}
          <rect x="85" y="38" width="110" height="75" rx="20" fill="url(#footerHeadGradient)" />
          <rect x="90" y="43" width="100" height="65" rx="16" fill="#1a1510" />
          <rect x="95" y="48" width="45" height="6" rx="3" fill="#D4AF73" opacity="0.3" />

          {/* Eyes Container - Larger */}
          <g ref={eyesRef} className="transition-transform duration-200 ease-out">
            {/* Left Eye */}
            <circle cx="115" cy="75" r="16" fill="#D4AF73" />
            <circle cx="115" cy="75" r="13" fill="#2a2a2a" />
            <circle cx="115" cy="75" r="8" fill="#FFD700" className="animate-pulse" />
            <circle cx="115" cy="75" r="5" fill="#000" />
            <circle cx="117" cy="73" r="2.5" fill="#fff" />

            {/* Right Eye */}
            <circle cx="165" cy="75" r="16" fill="#D4AF73" />
            <circle cx="165" cy="75" r="13" fill="#2a2a2a" />
            <circle cx="165" cy="75" r="8" fill="#FFD700" className="animate-pulse" />
            <circle cx="165" cy="75" r="5" fill="#000" />
            <circle cx="167" cy="73" r="2.5" fill="#fff" />
          </g>

          {/* Smile */}
          <path d="M 110 93 Q 140 103 170 93" stroke="#D4AF73" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M 113 95 Q 140 101 167 95" stroke="#C9A25D" strokeWidth="2" strokeLinecap="round" fill="none" />

          {/* Body - Detailed */}
          <rect x="68" y="120" width="144" height="160" rx="20" fill="url(#footerBodyGradient)" />
          <rect x="74" y="126" width="132" height="148" rx="16" fill="#1a1510" />

          {/* Body panel */}
          <rect x="88" y="140" width="104" height="56" rx="10" fill="#D4AF73" opacity="0.2" />
          
          {/* Chest light */}
          <circle cx="140" cy="168" r="14" fill="#D4AF73" opacity="0.3" />
          <circle cx="140" cy="168" r="11" fill="#C9A25D" className="animate-pulse" />
          <circle cx="140" cy="168" r="8" fill="#FFD700" className="animate-pulse" />
          <circle cx="142" cy="166" r="3" fill="#FFF" opacity="0.6" />

          {/* Control buttons */}
          <circle cx="115" cy="216" r="6" fill="#D4AF73" opacity="0.5" />
          <circle cx="140" cy="216" r="6" fill="#C9A25D" opacity="0.5" />
          <circle cx="165" cy="216" r="6" fill="#D4AF73" opacity="0.5" />

          {/* Arms - Articulated */}
          <g>
            {/* Left arm */}
            <rect x="32" y="136" width="24" height="80" rx="10" fill="url(#footerBodyGradient)" />
            <rect x="36" y="140" width="16" height="72" rx="7" fill="#1a1510" />
            <circle cx="44" cy="176" r="5" fill="#D4AF73" opacity="0.5" />
            
            {/* Left hand */}
            <rect x="28" y="216" width="32" height="24" rx="8" fill="#D4AF73" />
            <rect x="32" y="220" width="24" height="16" rx="6" fill="#1a1510" />

            {/* Right arm */}
            <rect x="224" y="136" width="24" height="80" rx="10" fill="url(#footerBodyGradient)" />
            <rect x="228" y="140" width="16" height="72" rx="7" fill="#1a1510" />
            <circle cx="236" cy="176" r="5" fill="#D4AF73" opacity="0.5" />
            
            {/* Right hand */}
            <rect x="220" y="216" width="32" height="24" rx="8" fill="#D4AF73" />
            <rect x="224" y="220" width="24" height="16" rx="6" fill="#1a1510" />
          </g>

          {/* Legs - Detailed */}
          <g>
            {/* Left leg */}
            <rect x="96" y="280" width="36" height="52" rx="10" fill="url(#footerBodyGradient)" />
            <rect x="100" y="284" width="28" height="44" rx="8" fill="#1a1510" />
            <circle cx="114" cy="308" r="4" fill="#D4AF73" opacity="0.5" />
            
            {/* Right leg */}
            <rect x="148" y="280" width="36" height="52" rx="10" fill="url(#footerBodyGradient)" />
            <rect x="152" y="284" width="28" height="44" rx="8" fill="#1a1510" />
            <circle cx="166" cy="308" r="4" fill="#D4AF73" opacity="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export default FooterRobot;