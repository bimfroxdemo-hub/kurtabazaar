import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";

function ProductCard({ item }) {
  return (
    <div
      className="
      group
      bg-white
      border
      border-gray-200
      overflow-hidden
      hover:shadow-xl
      duration-500
      transition-all
      "
    >
      {/* Image */}

      <div className="relative overflow-hidden">

        <img
          src={item.image}
          alt={item.title}
          className="
          w-full
          aspect-[3/4]
          object-cover
          duration-700
          group-hover:scale-110
          "
        />

        {/* Overlay */}

        <div
          className="
          absolute
          inset-0
          bg-black/20
          opacity-0
          group-hover:opacity-100
          duration-500
          "
        />

        {/* Badge */}

        <span
          className="
          absolute
          top-3
          left-3
          bg-[#5b2c0c]
          text-white
          px-3
          py-1
          text-[10px]
          sm:text-xs
          tracking-[3px]
          "
        >
          NEW
        </span>

        {/* View Button */}

        <Link
          to={`/product/${item.id}`}
          className="
          absolute
          bottom-0
          left-0
          w-full
          bg-white
          text-[#5b2c0c]
          py-3
          flex
          items-center
          justify-center
          gap-2
          text-sm
          font-medium
          translate-y-full
          group-hover:translate-y-0
          duration-500
          "
        >
          View Product
          <FaArrowRight />
        </Link>

      </div>

      {/* Content */}

      <div className="p-3 sm:p-5">

        <p className="uppercase tracking-[3px] text-[10px] sm:text-xs text-gray-500">
          {item.category}
        </p>

        <h3 className="mt-2 text-base sm:text-xl font-serif text-[#3b2413] line-clamp-2 min-h-[52px]">
          {item.title}
        </h3>

        <div className="flex items-center justify-between mt-4">

          <span className="text-lg sm:text-2xl font-bold text-[#5b2c0c]">
            ₹ {item.price}
          </span>

          <span className="text-[11px] sm:text-sm text-green-600">
            In Stock
          </span>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;