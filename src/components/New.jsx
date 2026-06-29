import { useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";

function New() {
  const products = [
    {
      img: "https://i.pinimg.com/1200x/d5/10/73/d51073edc0c400702c60b7c675ab8091.jpg",
      title: "Royal Kurta Collection",
      link: "/collection"
    },
    {
      img: "https://i.pinimg.com/1200x/29/7f/cb/297fcb569701c237932ceab9ca42d0a1.jpg",
      title: "Festive Wear",
      link: "/collection"
    },
    {
      img: "https://i.pinimg.com/1200x/84/2a/dc/842adc19f0329046ad86f9bf128858c1.jpg",
      title: "Premium Ethnic",
      link: "/collection"
    },
    {
      img: "https://i.pinimg.com/1200x/fe/5e/ea/fe5eea139c04514bbd7c3a1593dda823.jpg",
      title: "Latest Designs",
      link: "/collection"
    },
    {
      img: "https://i.pinimg.com/1200x/ad/c8/71/adc8714618540287f4fc8d2c9f3d5812.jpg",
      title: "Modern Ethnic",
      link: "/collection"
    },
    {
      img: "https://i.pinimg.com/736x/c7/a6/5e/c7a65ea9da47be5deb4286e2681cf691.jpg",
      title: "Designer Wear",
      link: "/collection"
    }
  ];

  const scrollRef = useRef(null);
  const isPaused = useRef(false);

  // ✅ AUTO SCROLL (pause enabled)
  useEffect(() => {
    const container = scrollRef.current;

    let animation;

    const step = () => {
      if (!container) return;

      if (!isPaused.current) {
        container.scrollLeft += 0.7;

        if (
          container.scrollLeft >=
          container.scrollWidth - container.clientWidth
        ) {
          container.scrollLeft = 0;
        }
      }

      animation = requestAnimationFrame(step);
    };

    animation = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animation);
  }, []);

  // ✅ DRAG STATE
  const pos = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0
  });

  // START DRAG
  const startDrag = (e) => {
    pos.current.isDown = true;
    isPaused.current = true;

    pos.current.startX = e.pageX || e.touches[0].pageX;
    pos.current.scrollLeft = scrollRef.current.scrollLeft;
  };

  // STOP DRAG
  const stopDrag = () => {
    pos.current.isDown = false;

    // resume auto scroll after short delay
    setTimeout(() => {
      isPaused.current = false;
    }, 800);
  };

  // MOVE DRAG
  const moveDrag = (e) => {
    if (!pos.current.isDown) return;

    e.preventDefault();

    const x = e.pageX || e.touches[0].pageX;
    const walk = (x - pos.current.startX) * 2;

    scrollRef.current.scrollLeft = pos.current.scrollLeft - walk;
  };

  return (
    <section className="bg-[#fcfaf7] py-24 px-5">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="uppercase tracking-[5px] text-sm text-[#b58a4a]">
              New Collection
            </p>

            <h2 className="text-4xl md:text-6xl font-serif text-[#3b2418] mt-3">
              New Arrivals
            </h2>
          </div>

          <a
            href="/collection"
            className="hidden md:flex items-center gap-2 text-[#3b2418] font-semibold"
          >
            View All <FaArrowRight />
          </a>
        </div>

        {/* CAROUSEL */}
        <div
          ref={scrollRef}
          className="
            flex gap-6 overflow-x-auto no-scrollbar
            cursor-grab active:cursor-grabbing
            scroll-smooth
          "
          onMouseDown={startDrag}
          onMouseUp={stopDrag}
          onMouseLeave={stopDrag}
          onMouseMove={moveDrag}
          onTouchStart={startDrag}
          onTouchEnd={stopDrag}
          onTouchMove={moveDrag}
        >

          {products.map((item, index) => (
            <a
              href={item.link}
              key={index}
              className="
                min-w-[85%] sm:min-w-[45%] md:min-w-[28%]
                h-[400px]
                flex-shrink-0
                bg-white shadow-md
                overflow-hidden relative group
              "
            >
              <img
                src={item.img}
                className="
                  w-full
                  h-[300px] sm:h-[360px] md:h-[420px]
                  object-cover object-center
                  group-hover:scale-110
                  transition duration-700
                "
              />

              <div className="
                absolute bottom-0 left-0 right-0
                bg-white/90 p-5
                translate-y-3 group-hover:translate-y-0
                transition
              ">
                <h3 className="text-[#3b2418] font-serif text-xl">
                  {item.title}
                </h3>

                <p className="text-[#b58a4a] text-sm mt-1">
                  Explore Now
                </p>
              </div>

            </a>
          ))}

        </div>

      </div>
    </section>
  );
}

export default New;