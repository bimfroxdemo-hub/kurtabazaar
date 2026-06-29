import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#f7f3ee] overflow-hidden">
      
      {/* Soft Gradient Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-[#e6c28b]/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[350px] h-[350px] bg-[#d8b27a]/30 rounded-full blur-3xl animate-pulse" />

      {/* Center Content */}
      <div className="flex flex-col items-center text-center relative">
        
        {/* Logo with soft zoom animation */}
        <img
          src={logo}
          alt="Kurta Bazaar Logo"
          className="w-24 h-24 md:w-32 md:h-32 object-contain animate-[pulse_2s_ease-in-out_infinite]"
        />

        {/* Brand Name */}
        <h1 className="mt-5 text-2xl md:text-5xl font-serif tracking-[10px] text-[#2c2c2c]">
          KURTA BAZAAR
        </h1>

        <p className="mt-2 text-[10px] md:text-xs tracking-[6px] text-gray-500 uppercase">
          Preparing Elegant Collection...
        </p>

        {/* Elegant loading line */}
        <div className="mt-6 w-40 h-[2px] bg-gray-200 overflow-hidden relative">
          <div className="absolute left-0 top-0 h-full w-1/2 bg-[#e6c28b] animate-[loading_1.5s_linear_infinite]" />
        </div>
      </div>
    </div>
  );
}

export default Loader;