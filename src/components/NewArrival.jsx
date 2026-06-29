import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "./ProductCard";
import { FaArrowRight } from "react-icons/fa";


function NewArrival() {

  return (

    <section className="
    py-14 md:py-24 
    bg-[#faf7f3] 
    overflow-hidden
    ">


      <div className="
      max-w-7xl 
      mx-auto 
      px-5
      ">



        {/* Showcase Banner */}

        <div className="
        relative 
        p-6 md:p-14 
        mb-14 md:mb-20
        ">



          {/* Shapes */}

          <div className="
          absolute 
          top-0 
          right-0 
          w-40 
          h-40 
          md:w-64 
          md:h-64 
          bg-[#f5e5d1]
          rounded-full
          blur-3xl
          opacity-70
          ">
          </div>



          <div className="
          absolute
          bottom-0
          left-0
          w-36
          h-36
          md:w-56
          md:h-56
          border-[12px]
          md:border-[18px]
          border-[#f4e5d4]
          rounded-full
          ">
          </div>





          <div className="
          relative
          z-10
          grid
          lg:grid-cols-2
          gap-10
          items-center
          ">




            {/* Text */}

            <div>


              <span className="
              uppercase
              tracking-[5px]
              md:tracking-[8px]
              text-[#b07a4c]
              text-xs
              md:text-sm
              ">

                New Season 2026

              </span>



              <h2 className="
              mt-5
              text-4xl
              sm:text-5xl
              md:text-6xl
              font-serif
              leading-tight
              text-[#3b2413]
              ">

                Premium
                <br />
                Kurta Collection

              </h2>




              <p className="
              mt-5
              text-gray-600
              leading-7
              md:leading-8
              max-w-lg
              ">

                Celebrate every occasion with handcrafted ethnic wear that
                blends tradition with modern elegance.

              </p>





              <Link

                to="/collection"

                className="
                inline-flex
                items-center
                gap-3
                mt-8
                bg-[#5b2c0c]
                text-white
                px-7
                py-3
                md:py-4
                hover:bg-[#3d1d08]
                duration-300
                shadow-lg
                "

              >

                Explore Collection

                <FaArrowRight />

              </Link>



            </div>







            {/* Images */}

            <div className="
            flex
            justify-center
            gap-3
            md:gap-5
            ">




              <img

                src={products[10].image}

                className="
                w-24
                h-40
                sm:w-36
                sm:h-56
                md:w-48
                md:h-72
                object-cover
                shadow-xl
                rotate-[-8deg]
                hover:rotate-0
                hover:-translate-y-3
                duration-500
                "

              />





              <img

                src={products[7].image}

                className="
                w-28
                h-44
                sm:w-44
                sm:h-64
                md:w-56
                md:h-80
                object-cover
                shadow-2xl
                hover:scale-105
                duration-500
                "

              />





              <img

                src={products[5].image}

                className="
                w-24
                h-40
                sm:w-36
                sm:h-56
                md:w-48
                md:h-72
                object-cover
                shadow-xl
                rotate-[8deg]
                hover:rotate-0
                hover:-translate-y-3
                duration-500
                "

              />



            </div>



          </div>


        </div>







        {/* Only 4 Products */}

        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-4
        gap-5
        md:gap-8
        ">


          {products.slice(0,4).map((item)=>(

            <ProductCard

              key={item.id}

              item={item}

            />

          ))}


        </div>




      </div>


    </section>

  );

}


export default NewArrival;