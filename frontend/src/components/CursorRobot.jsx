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
      className="hidden lg:block absolute left-1/2 -translate-x-1/2 bottom-20 animate-float"
    >
      <svg
        width="350"
        height="420"
        viewBox="0 0 350 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-2xl filter drop-shadow-[0_0_30px_rgba(212,175,115,0.3)]"
      >
        {/* Antenna */}
        <line x1="175" y1="45" x2="175" y2="15" stroke="#D4AF73" strokeWidth="5" strokeLinecap="round" />
        <circle cx="175" cy="10" r="8" fill="#C9A25D" className="animate-pulse" />
        <circle cx="175" cy="10" r="5" fill="#FFD700" className="animate-pulse" />

        {/* Robot Head - More detailed */}
        <defs>
          <linearGradient id="headGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4AF73" />
            <stop offset="100%" stopColor="#B8935F" />
          </linearGradient>
          <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D4AF73" />
            <stop offset="100%" stopColor="#A67C52" />
          </linearGradient>
        </defs>

        {/* Head outer shell */}
        <rect x="105" y="45" width="140" height="95" rx="25" fill="url(#headGradient)" />
        <rect x="110" y="50" width="130" height="85" rx="20" fill="#1a1510" />
        
        {/* Head highlights for 3D effect */}
        <rect x="115" y="55" width="60" height="8" rx="4" fill="#D4AF73" opacity="0.3" />

        {/* Eyes Container - Larger and more expressive */}
        <g ref={eyesRef} className="transition-transform duration-200 ease-out">
          {/* Left Eye - Multi-layered */}
          <circle cx="145" cy="95" r="20" fill="#D4AF73" />
          <circle cx="145" cy="95" r="16" fill="#2a2a2a" />
          <circle cx="145" cy="95" r="10" fill="#FFD700" className="animate-pulse" />
          <circle cx="145" cy="95" r="6" fill="#000" />
          <circle cx="148" cy="92" r="3" fill="#fff" />
          <circle cx="143" cy="98" r="1.5" fill="#fff" opacity="0.5" />

          {/* Right Eye - Multi-layered */}
          <circle cx="205" cy="95" r="20" fill="#D4AF73" />
          <circle cx="205" cy="95" r="16" fill="#2a2a2a" />
          <circle cx="205" cy="95" r="10" fill="#FFD700" className="animate-pulse" />
          <circle cx="205" cy="95" r="6" fill="#000" />
          <circle cx="208" cy="92" r="3" fill="#fff" />
          <circle cx="203" cy="98" r="1.5" fill="#fff" opacity="0.5" />
        </g>

        {/* Eye lids for more expression */}
        <path d="M 130 90 Q 145 88 160 90" stroke="#1a1510" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M 190 90 Q 205 88 220 90" stroke="#1a1510" strokeWidth="3" strokeLinecap="round" fill="none" />

        {/* Smile - More detailed */}
        <path d="M 140 115 Q 175 128 210 115" stroke="#D4AF73" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M 145 117 Q 175 125 205 117" stroke="#C9A25D" strokeWidth="2" strokeLinecap="round" fill="none" />

        {/* Body - Larger and detailed */}
        <rect x="85" y="150" width="180" height="200" rx="25" fill="url(#bodyGradient)" />
        <rect x="92" y="157" width="166" height="186" rx="20" fill="#1a1510" />

        {/* Body panel details */}
        <rect x="110" y="175" width="130" height="70" rx="12" fill="#D4AF73" opacity="0.2" />
        
        {/* Chest light - Multi-layered */}
        <circle cx="175" cy="210" r="18" fill="#D4AF73" opacity="0.3" />
        <circle cx="175" cy="210" r="14" fill="#C9A25D" className="animate-pulse" />
        <circle cx="175" cy="210" r="10" fill="#FFD700" className="animate-pulse" />
        <circle cx="177" cy="208" r="4" fill="#FFF" opacity="0.6" />

        {/* Control buttons */}
        <circle cx="145" cy="270" r="8" fill="#D4AF73" opacity="0.5" />
        <circle cx="175" cy="270" r="8" fill="#C9A25D" opacity="0.5" />
        <circle cx="205" cy="270" r="8" fill="#D4AF73" opacity="0.5" />

        {/* Screen panel */}
        <rect x="120" y="290" width="110" height="35" rx="8" fill="#2a2a2a" />
        <rect x="125" y="295" width="100" height="25" rx="6" fill="#1a1510" />
        <line x1="135" y1="307" x2="155" y2="307" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />
        <line x1="165" y1="307" x2="185" y2="307" stroke="#C9A25D" strokeWidth="2" strokeLinecap="round" />

        {/* Arms - More articulated */}
        <g>
          {/* Left arm */}
          <rect x="40" y="170" width="30" height="100" rx="12" fill="url(#bodyGradient)" />
          <rect x="45" y="175" width="20" height="90" rx="8" fill="#1a1510" />
          <circle cx="55" cy="220" r="6" fill="#D4AF73" opacity="0.5" />
          
          {/* Left hand */}
          <rect x="35" y="270" width="40" height="30" rx="10" fill="#D4AF73" />
          <rect x="40" y="275" width="30" height="20" rx="8" fill="#1a1510" />
          <line x1="48" y1="285" x2="48" y2="290" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />
          <line x1="55" y1="285" x2="55" y2="290" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />
          <line x1="62" y1="285" x2="62" y2="290" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />

          {/* Right arm */}
          <rect x="280" y="170" width="30" height="100" rx="12" fill="url(#bodyGradient)" />
          <rect x="285" y="175" width="20" height="90" rx="8" fill="#1a1510" />
          <circle cx="295" cy="220" r="6" fill="#D4AF73" opacity="0.5" />
          
          {/* Right hand */}
          <rect x="275" y="270" width="40" height="30" rx="10" fill="#D4AF73" />
          <rect x="280" y="275" width="30" height="20" rx="8" fill="#1a1510" />
          <line x1="288" y1="285" x2="288" y2="290" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />
          <line x1="295" y1="285" x2="295" y2="290" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />
          <line x1="302" y1="285" x2="302" y2="290" stroke="#D4AF73" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Legs - More detailed */}
        <g>
          {/* Left leg */}
          <rect x="120" y="350" width="45" height="65" rx="12" fill="url(#bodyGradient)" />
          <rect x="125" y="355" width="35" height="55" rx="10" fill="#1a1510" />
          <circle cx="142.5" cy="385" r="5" fill="#D4AF73" opacity="0.5" />
          
          {/* Right leg */}
          <rect x="185" y="350" width="45" height="65" rx="12" fill="url(#bodyGradient)" />
          <rect x="190" y="355" width="35" height="55" rx="10" fill="#1a1510" />
          <circle cx="207.5" cy="385" r="5" fill="#D4AF73" opacity="0.5" />
        </g>
      </svg>
    </div>
  );
};

export default CursorRobot;