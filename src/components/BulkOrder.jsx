import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";


function BulkOrder(){


return(

<section className="
py-24
px-6
bg-[#f8f3ec]
overflow-hidden
">


<div className="
max-w-7xl
mx-auto
bg-[#21150c]
text-white
px-8
py-16
md:px-16
md:py-20
relative
">



{/* Design Elements */}

<div className="
absolute
top-0
right-0
w-60
h-60
border
border-white/20
">

</div>



<div className="
absolute
bottom-0
left-0
w-40
h-40
border
border-white/20
">

</div>






<div className="
relative
z-10
grid
md:grid-cols-2
gap-10
items-center
">





{/* Text */}


<div>


<p className="
uppercase
tracking-[6px]
text-[#d8b08c]
text-sm
">

Wholesale Service

</p>




<h2 className="
mt-5
text-5xl
md:text-6xl
font-serif
">

Bulk Orders

</h2>




<p className="
mt-5
text-gray-300
leading-8
max-w-xl
">

Special pricing for retailers, dealers and
bulk buyers. Choose from our premium
kurta collection and grow your business
with KURTA BAZAAR.

</p>



</div>








{/* Buttons */}


<div className="
flex
flex-col
sm:flex-row
gap-5
md:justify-end
">



<a

href="tel:9890370849"

className="
flex
items-center
justify-center
gap-3
bg-white
text-black
px-8
py-4
hover:bg-[#d8b08c]
duration-300
"

>

<FaPhoneAlt/>

Call Now

</a>





<a

href="https://wa.me/919890370849"

className="
flex
items-center
justify-center
gap-3
border
border-white
px-8
py-4
hover:bg-white
hover:text-black
duration-300
"

>

<FaWhatsapp/>

WhatsApp

</a>



</div>






</div>




</div>



</section>

)

}


export default BulkOrder;