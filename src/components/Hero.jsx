import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

function Hero() {
  const banners = [
    {
      img: "https://thehub.in/cdn/shop/articles/HUB-_BLOG-1_BANNER_2aba9496-d03e-4d9b-a9f0-48a9af8b40ab.jpg?v=1781093820&width=1100",
      title: "New Kurta Collection",
    },
    {
      img: "https://weddingsutra.com/images/Vendor_Images/Grooms-Wear/tasva/tasva-04.jpg",
      title: "Wedding Edit 2026",
    },
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const slide = setInterval(() => {
      setActive((p) => (p + 1) % banners.length);
    }, 5000);

    return () => clearInterval(slide);
  }, [banners.length]);

  return (
    <section className="relative h-[70vh] md:h-screen overflow-hidden">

      {/* IMAGE SLIDER */}
      <AnimatePresence mode="wait">
        <motion.img
          key={active}
          src={banners[active].img}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/50 md:bg-black/60" />

      {/* TEXT CONTENT */}
      <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 md:pb-20 text-center text-white px-4 z-10">

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="tracking-[4px] md:tracking-[6px] text-xs md:text-sm text-[#e8c17c]"
        >
          SITARAM TEXTILE
        </motion.p>

        <motion.h1
          key={active}
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-serif mt-4 leading-tight"
        >
          {banners[active].title}
        </motion.h1>

        <button
          className="
            mt-6 md:mt-8
            border border-white
            px-6 md:px-10
            py-2 md:py-3
            text-sm md:text-base
            hover:bg-white hover:text-black
            transition
          "
        >
          SHOP NOW
        </button>

      </div>

      {/* INDICATORS */}
      <div className="absolute bottom-6 right-4 md:right-10 flex gap-2 md:gap-3 z-20">

        {banners.map((_, i) => (
          <div
            key={i}
            onClick={() => setActive(i)}
            className={`
              cursor-pointer
              h-2 rounded-full transition-all duration-300
              ${active === i ? "w-10 md:w-14 bg-white" : "w-3 md:w-4 bg-white/50"}
            `}
          />
        ))}

      </div>

    </section>
  );
}

export default Hero;