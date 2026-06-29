import { FaGem, FaTruck, FaTags } from "react-icons/fa";


function WhyChooseUs(){


return(

<section className="
py-24
bg-[#21150c]
text-white
px-6
overflow-hidden
">


<div className="
max-w-7xl
mx-auto
">



{/* Heading */}

<div className="
text-center
mb-16
">


<p className="
uppercase
tracking-[8px]
text-[#d8b08c]
text-sm
">

Our Promise

</p>



<h2 className="
mt-4
text-5xl
md:text-6xl
font-serif
">

Why Choose Us

</h2>


</div>







<div className="
grid
md:grid-cols-3
border
border-white/20
">







{/* Card 1 */}


<div className="
p-10
text-center
border-b
md:border-b-0
md:border-r
border-white/20
hover:bg-white/5
duration-500
">


<FaGem className="
mx-auto
text-5xl
text-[#d8b08c]
"/>



<h3 className="
mt-7
text-2xl
font-serif
">

Premium Quality

</h3>



<p className="
mt-4
text-gray-300
leading-7
">

Selected fabrics, fine finishing and
comfortable ethnic wear collection.

</p>



</div>









{/* Card 2 */}


<div className="
p-10
text-center
border-b
md:border-b-0
md:border-r
border-white/20
hover:bg-white/5
duration-500
">



<FaTruck className="
mx-auto
text-5xl
text-[#d8b08c]
"/>



<h3 className="
mt-7
text-2xl
font-serif
">

Fast Delivery

</h3>



<p className="
mt-4
text-gray-300
leading-7
">

Smooth order processing with
safe and reliable delivery.

</p>



</div>








{/* Card 3 */}


<div className="
p-10
text-center
hover:bg-white/5
duration-500
">



<FaTags className="
mx-auto
text-5xl
text-[#d8b08c]
"/>



<h3 className="
mt-7
text-2xl
font-serif
">

Wholesale Price

</h3>




<p className="
mt-4
text-gray-300
leading-7
">

Affordable pricing for retailers
and bulk buyers.

</p>



</div>






</div>







{/* Bottom Line */}

<div className="
mt-16
text-center
">


<p className="
text-gray-400
tracking-wide
">

KURTA BAZAAR — Tradition with Modern Elegance

</p>


</div>




</div>


</section>

)

}


export default WhyChooseUs;