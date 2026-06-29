import {
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaUsers,
  FaPhoneAlt,
  FaInstagram,
  FaStore,
  FaRupeeSign
} from "react-icons/fa";

function Wholesale() {
  return (
    <section className="bg-[#faf7f3] pt-20 md:pt-28 pb-20 md:pb-28 px-4 md:px-6">

      <div className="max-w-7xl mx-auto">

        {/* HERO */}
        <div className="bg-[#21150c] text-white p-6 md:p-20">

          <p className="uppercase tracking-[4px] md:tracking-[5px] text-[#d8b08c] text-xs md:text-sm">
            KURTA BAZAAR
          </p>

          <h1 className="mt-6 text-3xl sm:text-5xl md:text-8xl font-serif leading-tight">
            Wholesale <br /> Partner Program
          </h1>

          <p className="mt-6 md:mt-8 max-w-3xl text-gray-300 text-sm md:text-lg leading-6 md:leading-8">
            For retailers, boutiques and clothing stores. Get premium kurta collections
            with reliable bulk supply and business support.
          </p>

          <div className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 md:gap-5">

            <a
              href="tel:9890370849"
              className="bg-white text-black px-6 md:px-8 py-3 md:py-4 flex gap-3 items-center justify-center"
            >
              <FaPhoneAlt />
              9890370849
            </a>

            <a
              href="https://www.instagram.com/kurta_bazaar__/"
              target="_blank"
              rel="noreferrer"
              className="border px-6 md:px-8 py-3 md:py-4 flex gap-3 items-center justify-center"
            >
              <FaInstagram />
              Instagram
            </a>

          </div>

        </div>

        {/* WHO CAN JOIN */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">

          <div>

            <h2 className="text-3xl md:text-5xl font-serif text-[#21150c]">
              Wholesale For
            </h2>

            <div className="mt-6 md:mt-8 space-y-4 md:space-y-5 text-sm md:text-base">

              <p className="bg-white p-4 md:p-6 shadow">✔ Clothing Retail Shops</p>
              <p className="bg-white p-4 md:p-6 shadow">✔ Boutique Owners</p>
              <p className="bg-white p-4 md:p-6 shadow">✔ Online Fashion Sellers</p>
              <p className="bg-white p-4 md:p-6 shadow">✔ Bulk Buyers</p>

            </div>

          </div>

          <div className="bg-white p-6 md:p-10 shadow-xl">

            <FaStore className="text-4xl md:text-5xl text-[#5b2c0c]" />

            <h3 className="mt-5 md:mt-6 text-2xl md:text-3xl font-serif">
              Grow Your Business
            </h3>

            <p className="mt-4 md:mt-5 text-sm md:text-base text-gray-600 leading-6 md:leading-8">
              Start selling premium ethnic wear with competitive wholesale pricing
              and fresh designs.
            </p>

          </div>

        </div>

        {/* BENEFITS */}
        <h2 className="mt-16 md:mt-28 text-center text-3xl md:text-5xl font-serif text-[#21150c]">
          Wholesale Benefits
        </h2>

        <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-6 md:p-8 shadow text-center">
            <FaBoxOpen className="text-3xl md:text-4xl text-[#5b2c0c] mx-auto" />
            <h3 className="mt-4 md:mt-5 font-serif text-lg md:text-xl">Bulk Supply</h3>
            <p className="mt-2 md:mt-3 text-sm md:text-base text-gray-600">
              Large quantity orders
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 shadow text-center">
            <FaRupeeSign className="text-3xl md:text-4xl text-[#5b2c0c] mx-auto" />
            <h3 className="mt-4 md:mt-5 font-serif text-lg md:text-xl">Best Rates</h3>
            <p className="mt-2 md:mt-3 text-sm md:text-base text-gray-600">
              Wholesale pricing
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 shadow text-center">
            <FaCheckCircle className="text-3xl md:text-4xl text-[#5b2c0c] mx-auto" />
            <h3 className="mt-4 md:mt-5 font-serif text-lg md:text-xl">Quality</h3>
            <p className="mt-2 md:mt-3 text-sm md:text-base text-gray-600">
              Premium finishing
            </p>
          </div>

          <div className="bg-white p-6 md:p-8 shadow text-center">
            <FaTruck className="text-3xl md:text-4xl text-[#5b2c0c] mx-auto" />
            <h3 className="mt-4 md:mt-5 font-serif text-lg md:text-xl">Delivery</h3>
            <p className="mt-2 md:mt-3 text-sm md:text-base text-gray-600">
              Safe dispatch
            </p>
          </div>

        </div>

        {/* HOW TO ORDER */}
        <div className="mt-16 md:mt-24 bg-[#21150c] text-white p-6 md:p-16">

          <h2 className="text-3xl md:text-5xl font-serif">
            How To Order
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-8 md:mt-12 text-sm md:text-base">

            <div>
              <h3 className="text-xl md:text-2xl">01</h3>
              <p>Select Designs</p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl">02</h3>
              <p>Confirm Quantity</p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl">03</h3>
              <p>Place Order</p>
            </div>

            <div>
              <h3 className="text-xl md:text-2xl">04</h3>
              <p>Get Delivery</p>
            </div>

          </div>

        </div>

        {/* CTA */}
        <div className="mt-16 md:mt-24 text-center">

          <FaUsers className="mx-auto text-5xl md:text-6xl text-[#5b2c0c]" />

          <h2 className="mt-5 md:mt-6 text-3xl md:text-5xl font-serif">
            Become A Wholesale Partner
          </h2>

          <p className="mt-3 md:mt-4 text-sm md:text-base text-gray-600">
            KURTA BAZAAR by Sitaram Textile
          </p>

          <a
            href="tel:9890370849"
            className="inline-block mt-6 md:mt-8 bg-[#5b2c0c] text-white px-8 md:px-12 py-3 md:py-5"
          >
            Contact Now
          </a>

        </div>

      </div>

    </section>
  );
}

export default Wholesale;