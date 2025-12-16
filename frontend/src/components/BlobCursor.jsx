import React, { useEffect, useRef } from 'react';

const BlobCursor = () => {
  const blobRef = useRef(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      if (!blobRef.current) return;

      positionRef.current.x += (targetRef.current.x - positionRef.current.x) * 0.15;
      positionRef.current.y += (targetRef.current.y - positionRef.current.y) * 0.15;

      blobRef.current.style.left = `${positionRef.current.x}px`;
      blobRef.current.style.top = `${positionRef.current.y}px`;

      requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove);
    animate();

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={blobRef}
      className="hidden md:block fixed w-8 h-8 rounded-full pointer-events-none z-[9999] mix-blend-difference"
      style={{
        background: 'radial-gradient(circle, #D4AF73 0%, #C9A25D 50%, transparent 70%)',
        transform: 'translate(-50%, -50%)',
        filter: 'blur(8px)',
      }}
    />
  );
};

export default BlobCursor;