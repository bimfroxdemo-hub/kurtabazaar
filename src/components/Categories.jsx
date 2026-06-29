import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const data = [

    {
        name: "Wedding Kurtas",
        img: "https://i.pinimg.com/1200x/54/77/12/5477125c959799c71f5e13a6d301786a.jpg"
    },
    {
        name: "Wedding Kurtas",
        img: "https://i.pinimg.com/736x/0e/4f/f2/0e4ff216406b91683d6c6ed96fa464f7.jpg"
    },
    {
        name: "Cotton Kurtas",
        img: "https://i.pinimg.com/1200x/9a/24/96/9a24968d92b033440934294313f5dcc1.jpg"
    },
    {
        name: "Cotton Kurtas",
        img: "https://i.pinimg.com/736x/53/3c/26/533c26750a65ee442d7c8a4b9e520377.jpg"
    },
    {
        name: "Causual Kurta",
        img: "https://i.pinimg.com/736x/63/13/ce/6313ce4986b9e1977a193ec95d3a9c81.jpg"
    },
    {
        name: "Causual Kurta",
        img: "https://i.pinimg.com/1200x/6d/e8/dc/6de8dcf2df3cd485862a21a7d819a1a5.jpg"
    },
    {
        name: "Designer Kurtas",
        img: "https://i.pinimg.com/1200x/0b/b7/fd/0bb7fdf1d4904541322cfa440406f925.jpg"
    },
    {
        name: "Designer Kurtas",
        img: "https://i.pinimg.com/736x/32/4b/a2/324ba2b9bc21d6b851ffbb1558262a7a.jpg"
    },

    {
        name: "Festive Wear",
        img: "https://i.pinimg.com/736x/37/cf/16/37cf16a55d3aa49f2d51302135b0d338.jpg"
    },
    {
        name: "Festive Wear",
        img: "https://i.pinimg.com/1200x/87/34/94/873494654979996c58aaa384a1ca1789.jpg"
    },
    {
        name: "New Arrival",
        img: "https://i.pinimg.com/736x/b0/f8/f5/b0f8f5934b0f5f7dcaa3ddb8228aba7c.jpg"
    },
    {
        name: "New Arrival",
        img: "https://i.pinimg.com/1200x/1c/9a/7f/1c9a7fe952a8552d46acaadd54c36cea.jpg"
    }
];



function Categories() {


    const slider = useRef();



    const slideLeft = () => {

        slider.current.scrollBy({

            left: -window.innerWidth,

            behavior: "smooth"

        });

    }



    const slideRight = () => {

        slider.current.scrollBy({

            left: window.innerWidth,

            behavior: "smooth"

        });

    }



    return (

        <section className="
py-24
bg-[#faf8f5]
overflow-hidden
">


            <div className="
max-w-7xl
mx-auto
px-5
">



                <div className="
text-center
mb-14
">


                    <p className="
uppercase
tracking-[6px]
text-[#9a7d4f]
text-sm
">

                        Explore Collection

                    </p>


                    <h2 className="
text-5xl
font-serif
mt-3
">

                        Shop By Category

                    </h2>


                </div>






                <div className="
relative
">





                    <button

                        onClick={slideLeft}

                        className="
absolute
left-2
top-1/2
-translate-y-1/2
z-20

w-11
h-11

bg-white
shadow-xl

flex
items-center
justify-center

hover:bg-[#5b2c0c]
hover:text-white
"

                    >

                        <FaChevronLeft />

                    </button>







                    <button

                        onClick={slideRight}

                        className="
absolute
right-2
top-1/2
-translate-y-1/2
z-20

w-11
h-11

bg-white
shadow-xl

flex
items-center
justify-center

hover:bg-[#5b2c0c]
hover:text-white
"

                    >

                        <FaChevronRight />

                    </button>









                    <div

                        ref={slider}

                        className="
flex
gap-6

overflow-x-scroll

scroll-smooth

snap-x

snap-mandatory

[&::-webkit-scrollbar]:hidden

"

                    >



                        {

                            data.map((item, index) => (


                                <div

                                    key={index}

                                    className="

snap-center

min-w-full

md:min-w-[360px]

h-[500px]

relative

overflow-hidden

group

"

                                >


                                    <img

                                        src={item.img}

                                        className="
w-full
h-full
object-cover

transition
duration-700

group-hover:scale-110

"

                                    />





                                    <div className="
absolute
inset-0

bg-gradient-to-t
from-black/80
to-transparent

">


                                    </div>






                                    <div className="
absolute
bottom-8
left-7
text-white
">


                                        <p className="
text-xs
tracking-[4px]
uppercase
">

                                            Collection

                                        </p>


                                        <h3 className="
text-4xl
font-serif
mt-2
">

                                            {item.name}

                                        </h3>

<Link
  to="/collection"
  className="
    mt-5
    inline-flex
    items-center
    gap-2
    bg-white
    text-black
    px-5
    py-2
    text-sm
    font-medium
    tracking-widest
    transition-all
    duration-300
    hover:bg-[#5b2c0c]
    hover:text-white
    hover:scale-105
  "
>
  VIEW
  <span className="text-xs">→</span>
</Link>

                                    </div>




                                </div>


                            ))


                        }



                    </div>


                </div>


            </div>


        </section>


    )

}


export default Categories;