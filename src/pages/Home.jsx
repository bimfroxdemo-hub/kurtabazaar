
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import NewArrival from "../components/NewArrival";
import WhyChooseUs from "../components/WhyChooseUs";
import BulkOrder from "../components/BulkOrder";

import { FaBoxes } from "react-icons/fa";
import WhatsAppButton from "../components/WhatsAppButton";
import Features from "../components/Features";
import New from "../components/New";
function Home(){

return(
<>


<Hero/>
<Features/>
<Categories/>

<NewArrival/>

<WhyChooseUs/>
<New/>
<WhatsAppButton/>
<section className="py-24 bg-[#fcfaf7] px-5">

  <div className="max-w-4xl mx-auto text-center">

    <div className="w-24 h-24 mx-auto  flex items-center justify-center shadow-xl">

      <FaBoxes className="text-5xl text-[#8b6b52]" />

    </div>

    <p className="uppercase tracking-[6px] text-[#8b6b52] text-sm mt-8">
      Bulk Orders
    </p>

    <h2 className="mt-4 text-4xl md:text-5xl font-serif text-[#21150c]">
      Looking for Bulk Kurta Orders?
    </h2>

    <p className="mt-6 text-gray-600 max-w-2xl mx-auto leading-8">
      Whether you're a retailer, boutique owner, reseller, or distributor,
      we offer premium quality kurtas at competitive wholesale prices with
      reliable delivery across India.
    </p>

    <div className="flex flex-wrap justify-center gap-4 mt-10">

      <a
        href="tel:9890370849"
        className="bg-[#5b2c0c] hover:bg-[#3f1e08] text-white px-10 py-4  transition"
      >
        📞 Call Now
      </a>

      <a
        href="https://wa.me/919890370849"
        target="_blank"
        rel="noreferrer"
        className="border border-[#5b2c0c] text-[#5b2c0c] hover:bg-[#5b2c0c] hover:text-white px-10 py-4  transition"
      >
        WhatsApp Us
      </a>

    </div>

  </div>

</section>
</>
)

}

export default Home;

