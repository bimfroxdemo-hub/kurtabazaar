import { FaInstagram, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";


function Footer(){

return(

<footer className="
bg-[#21150c]
text-white
pt-16
pb-8
px-6
">
<div className="
max-w-7xl
mx-auto
">
{/* Main Footer */}

<div className="
grid
md:grid-cols-4
gap-10
">

{/* Brand */}
<div>
<h2 className="
text-3xl
font-serif
tracking-wide
">

KURTA BAZAAR

</h2>
<p className="
mt-2
text-[#d8b08c]
">

by Sitaram Textile

</p>

<p className="
mt-5
text-gray-300
leading-7
">

Premium ethnic wear collection
for retailers and wholesale buyers.

</p>


</div>

{/* Links */}
<div>
<h3 className="
text-xl
font-serif
mb-5
">

Quick Links

</h3>
<ul className="
space-y-3
text-gray-300
">


<li className="hover:text-white cursor-pointer">

Home

</li>


<li className="hover:text-white cursor-pointer">

Collection

</li>

<li className="hover:text-white cursor-pointer">

Wholesale

</li>


<li className="hover:text-white cursor-pointer">

Contact

</li>


</ul>


</div>
{/* Contact */}


<div>


<h3 className="
text-xl
font-serif
mb-5
">

Contact

</h3>



<p className="
flex
items-center
gap-3
text-gray-300
">

<FaPhoneAlt/>

9890370849

</p>



<p className="
flex
items-center
gap-3
mt-4
text-gray-300
">


<FaMapMarkerAlt/>


India


</p>



</div>

{/* Social */}


<div>


<h3 className="
text-xl
font-serif
mb-5
">

Follow Us

</h3>



<a

href="https://www.instagram.com/kurta_bazaar__/"

target="_blank"

className="
flex
items-center
gap-3
text-gray-300
hover:text-white
duration-300
"

>


<FaInstagram className="text-2xl"/>


@kurta_bazaar__


</a>



</div>





</div>







{/* Bottom */}


<div className="
border-t
border-white/20
mt-12
pt-6
text-center
text-gray-400
text-sm
">


<p>

© 2026 KURTA BAZAAR | All Rights Reserved

</p>


</div>




</div>



</footer>

)

}


export default Footer;