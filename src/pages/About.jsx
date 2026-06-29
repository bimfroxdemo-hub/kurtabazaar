function About(){


return(

<section className="
pt-32
pb-28
px-6
bg-[#faf7f3]
">


<div className="
max-w-7xl
mx-auto
">



{/* HEADER */}

<div className="
text-center
mb-24
">


<p className="
uppercase
tracking-[6px]
text-sm
text-[#8b5e3c]
">

About Our Brand

</p>


<h1 className="
mt-5
text-6xl
md:text-8xl
font-serif
text-[#5b2c0c]
">

About Us

</h1>


<p className="
mt-6
max-w-2xl
mx-auto
text-gray-600
text-lg
leading-8
">

A journey of tradition, quality and
modern Indian fashion.

</p>



</div>







{/* STORY */}


<div className="
grid
md:grid-cols-2
gap-14
items-center
">



<div className="
h-[500px]
bg-[#e9ded3]
overflow-hidden
">


<img

src="https://i.pinimg.com/1200x/2b/97/be/2b97be3f9fb427d6ceaaa01b95f6b2a0.jpg"

className="
w-full
h-full
object-cover
"

 />


</div>






<div>


<h2 className="
text-5xl
font-serif
text-[#21150c]
">


KURTA BAZAAR

</h2>


<h3 className="
mt-3
text-2xl
text-[#8b5e3c]
font-serif
">

by Sitaram Textile

</h3>



<p className="
mt-8
text-gray-600
leading-9
text-lg
">


Welcome to KURTA BAZAAR by Sitaram Textile,
where traditional Indian style meets modern fashion.


<br/><br/>


We bring specially selected kurtas designed
for weddings, festivals and everyday elegance.


<br/><br/>


Our mission is to provide comfortable,
premium and stylish ethnic wear for everyone.


</p>



</div>



</div>









{/* STATS */}


<div className="
mt-24
grid
md:grid-cols-4
gap-6
">



{
[
["10+","Years Experience"],
["1000+","Happy Customers"],
["500+","Designs"],
["100%","Quality"]
].map((item,i)=>(


<div

key={i}

className="
bg-white
p-10
text-center
shadow-xl
"

>


<h2 className="
text-5xl
font-serif
text-[#5b2c0c]
">

{item[0]}

</h2>


<p className="
mt-4
text-gray-600
">

{item[1]}

</p>


</div>


))

}


</div>









{/* WHY US */}


<div className="
mt-28
">


<h2 className="
text-center
text-5xl
font-serif
text-[#21150c]
mb-14
">

Why Choose Us

</h2>





<div className="
grid
md:grid-cols-3
gap-8
">



<div className="
bg-white
p-10
shadow-lg
">


<h3 className="
text-3xl
font-serif
text-[#5b2c0c]
">

Premium Fabric

</h3>


<p className="
mt-5
text-gray-600
leading-8
">

Soft fabrics and fine finishing
for a comfortable premium feel.

</p>


</div>







<div className="
bg-white
p-10
shadow-lg
">


<h3 className="
text-3xl
font-serif
text-[#5b2c0c]
">

Latest Style

</h3>


<p className="
mt-5
text-gray-600
leading-8
">

Modern designs inspired by
Indian traditions.

</p>


</div>








<div className="
bg-white
p-10
shadow-lg
">


<h3 className="
text-3xl
font-serif
text-[#5b2c0c]
">

Trusted Brand

</h3>


<p className="
mt-5
text-gray-600
leading-8
">

Creating beautiful fashion
experiences for customers.

</p>


</div>





</div>


</div>









{/* BOTTOM TEXT */}


<div className="
mt-28
text-center
bg-[#21150c]
text-white
p-16
">


<h2 className="
text-4xl
md:text-6xl
font-serif
">

Style That Defines You

</h2>


<p className="
mt-5
text-gray-300
text-lg
">

Traditional roots. Modern fashion.

</p>



</div>





</div>


</section>

)

}


export default About;