import React, { useEffect, useState } from 'react';

const SplashScreen = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black animate-splash-fade">
      <div className="animate-splash-scale">
        <img
          src="https://customer-assets.emergentagent.com/job_5c13a339-54cf-4bcd-b756-1e8ef8c0e03e/artifacts/ri9x9s1j_image.png"
          alt="Inosphere Logo"
          className="w-48 h-48 object-contain"
        />
      </div>
    </div>
  );
};

export default SplashScreen;