import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";


const Hero = () => {


return (

<section className="
hero-gradient
pt-36
pb-24
overflow-hidden
">


<div className="
container-custom
grid
lg:grid-cols-2
gap-16
items-center
">



{/* LEFT CONTENT */}


<motion.div

initial={{
opacity:0,
x:-60
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}

>



<p className="
text-blue-700
font-semibold
tracking-wide
">

Trusted Business Consultants

</p>




<h1

className="
mt-6
text-5xl
font-bold
leading-tight
text-slate-900
lg:text-6xl
"

>

Building Strong Businesses Through Smart Financial Solutions

</h1>





<p

className="
mt-8
text-lg
leading-8
text-slate-600
"

>

Accounting, GST, Income Tax, Company Registration and Compliance
Services for Startups and Growing Businesses.

</p>





<div

className="
mt-10
flex
flex-wrap
gap-4
"

>


<Link

to="/contact"

className="
flex
items-center
gap-2
rounded-xl
bg-blue-700
px-7
py-4
font-semibold
text-white
transition
duration-300
hover:bg-blue-800
hover:-translate-y-1
"

>

Book Consultation

<ArrowRight size={18}/>


</Link>




<Link

to="/services"

className="
rounded-xl
border
border-slate-300
px-7
py-4
font-semibold
text-slate-800
transition
duration-300
hover:bg-slate-100
hover:-translate-y-1
"

>

Explore Services


</Link>



</div>



</motion.div>







{/* RIGHT IMAGE */}


<motion.div


initial={{
opacity:0,
x:60
}}

animate={{
opacity:1,
x:0
}}

transition={{
duration:0.8
}}


>


<div

className="
rounded-3xl
bg-white
p-6
shadow-2xl
transition
duration-500
hover:-translate-y-3
"

>


<img

src="https://images.unsplash.com/photo-1554224155-6726b3ff858f"

alt="Business consulting"

className="
w-full
rounded-2xl
"

 />


</div>


</motion.div>




</div>


</section>


);


};


export default Hero;