import {
    FaCheck,
    FaUsers,
    FaLock,
    FaCreditCard
} from "react-icons/fa";


function Features() {

    const features = [
        {
            icon: <FaCheck />,
            title: "100% QUALITY",
            text: "PRODUCTS"
        },
        {
            icon: <FaUsers />,
            title: "EASY CUSTOMER",
            text: "SUPPORT"
        },
        {
            icon: <FaLock />,
            title: "SECURE & SAFE",
            text: "SHOPPING"
        },
        {
            icon: <FaCreditCard />,
            title: "MULTIPLE PAYMENT",
            text: "OPTION"
        }
    ];


    return (

        <section className="
        py-14
        bg-[#faf7f2]
        px-4
        ">


            <div className="
            max-w-7xl
            mx-auto
            grid
            grid-cols-2
            lg:grid-cols-4
            gap-4
            md:gap-8
            ">


                {
                    features.map((item,index)=>(


                    <div
                    key={index}
                    className="
                    bg-white
                    border
                    border-[#e6d6c2]
                    shadow-md
                    p-4
                    md:p-6
                    flex
                    flex-col
                    md:flex-row
                    items-center
                    md:gap-5
                    text-center
                    md:text-left
                    hover:-translate-y-2
                    transition-all
                    duration-300
                    "
                    >


                        {/* ICON */}

                        <div
                        className="
                        w-12
                        h-12
                        md:w-16
                        md:h-16
                     
                        bg-[#3b2418]
                        text-[#e6c28b]
                        flex
                        items-center
                        justify-center
                        text-xl
                        md:text-2xl
                        shadow-lg
                        shrink-0
                        "
                        >

                            {item.icon}

                        </div>



                        {/* TEXT */}

                        <div className="mt-3 md:mt-0">


                            <h3
                            className="
                            text-[#b58a4a]
                            font-semibold
                            tracking-wide
                            text-[11px]
                            md:text-sm
                            "
                            >

                                {item.title}

                            </h3>


                            <p
                            className="
                            text-[#21150c]
                            font-bold
                            text-sm
                            md:text-lg
                            mt-1
                            "
                            >

                                {item.text}

                            </p>


                        </div>


                    </div>


                    ))
                }


            </div>


        </section>

    )

}


export default Features;