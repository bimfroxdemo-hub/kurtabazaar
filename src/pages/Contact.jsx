import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaInstagram,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="pt-28 pb-20 bg-[#faf7f3] min-h-screen">

      <div className="max-w-7xl mx-auto px-5">

        {/* Heading */}

        <div className="text-center mb-16">

          <span className="uppercase tracking-[8px] text-[#b07a4c] text-sm">
            Get In Touch
          </span>

          <h1 className="mt-4 text-5xl md:text-7xl font-serif text-[#3b2413]">
            Contact Us
          </h1>

          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            We'd love to hear from you. Feel free to contact us for wholesale
            inquiries, product information or any assistance.
          </p>

        </div>

        {/* Contact */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left */}

          <div className="bg-white shadow-lg border border-gray-200 p-8">

            <h2 className="text-3xl font-serif text-[#5b2c0c]">
              KURTA BAZAAR
            </h2>

            <p className="mt-2 text-gray-500">
              Sitaram Textile
            </p>

            <div className="space-y-6 mt-10">

              <div className="flex gap-4">

                <FaPhoneAlt className="text-[#5b2c0c] mt-1" />

                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p>+91 9890370849</p>
                </div>

              </div>

              <div className="flex gap-4">

                <FaEnvelope className="text-[#5b2c0c] mt-1" />

                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p>example@gmail.com</p>
                </div>

              </div>

              <div className="flex gap-4">

                <FaMapMarkerAlt className="text-[#5b2c0c] mt-1" />

                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p>Ring Road, Surat, Gujarat</p>
                </div>

              </div>

            </div>

            <div className="flex gap-4 mt-10">

              <a
                href="https://wa.me/919890370849"
                target="_blank"
                rel="noreferrer"
                className="bg-green-600 text-white p-3 hover:bg-green-700 duration-300"
              >
                <FaWhatsapp size={20} />
              </a>

              <a
                href="https://www.instagram.com/kurta_bazaar__/"
                target="_blank"
                rel="noreferrer"
                className="bg-pink-600 text-white p-3 hover:bg-pink-700 duration-300"
              >
                <FaInstagram size={20} />
              </a>

            </div>

          </div>

          {/* Right */}

          <div className="bg-white shadow-lg border border-gray-200 p-8">

            <h2 className="text-3xl font-serif text-[#5b2c0c] mb-8">
              Send Message
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border p-4 outline-none focus:border-[#5b2c0c]"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border p-4 outline-none focus:border-[#5b2c0c]"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border p-4 outline-none focus:border-[#5b2c0c]"
              />

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border p-4 outline-none focus:border-[#5b2c0c]"
              ></textarea>

              <button
                className="
                bg-[#5b2c0c]
                text-white
                px-10
                py-4
                hover:bg-[#3d1d08]
                duration-300
                "
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

        {/* Google Map */}

        <div className="mt-20 shadow-lg overflow-hidden border border-gray-200">

          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Surat,Gujarat&output=embed"
            width="100%"
            height="450"
            loading="lazy"
            allowFullScreen
          ></iframe>

        </div>

      </div>

    </section>
  );
}

export default Contact;