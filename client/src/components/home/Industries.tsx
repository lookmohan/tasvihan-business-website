import {
Building2,
ShoppingBag,
Factory,
HeartPulse,
GraduationCap,
Landmark,
ArrowRight,
} from "lucide-react";

import { motion } from "framer-motion";


const industries = [

{
icon: Building2,
title:"Startups",
desc:"Registration, accounting, taxation and compliance support for new businesses."
},

{
icon:ShoppingBag,
title:"Retail & E-Commerce",
desc:"GST filing, bookkeeping and financial support for growing businesses."
},

{
icon:Factory,
title:"Manufacturing",
desc:"Financial planning, reporting and compliance support."
},

{
icon:HeartPulse,
title:"Healthcare",
desc:"Accounting and tax solutions for healthcare organizations."
},

{
icon:GraduationCap,
title:"Education",
desc:"Accounting, payroll and compliance assistance."
},

{
icon:Landmark,
title:"Professional Firms",
desc:"Financial management support for service providers."
}

];



const Industries =()=>{


return (

<section
className="
py-16
sm:py-20
bg-slate-50
"
>


<div className="container-custom">



<motion.div

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

className="max-w-3xl"

>


<span

className="
inline-flex

rounded-full

bg-amber-100

px-4

py-2

text-sm

font-semibold

text-amber-700
"

>

Industries We Serve

</span>




<h2

className="
mt-5

text-3xl

sm:text-4xl

font-bold

text-slate-900
"

>

Solutions Across Every Industry

</h2>




<p

className="
mt-4

text-base

sm:text-lg

leading-7

text-slate-600
"

>

From startups to enterprises, we provide
financial, taxation and compliance solutions
designed for different business needs.

</p>


</motion.div>







<div

className="
mt-10

grid

grid-cols-1

sm:grid-cols-2

lg:grid-cols-3

gap-5

lg:gap-6
"

>


{

industries.map((industry,index)=>{


const Icon=industry.icon;



return (


<motion.div


key={industry.title}


initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*.08
}}

viewport={{
once:true
}}


className="
rounded-2xl

bg-white

p-5

sm:p-6

border

border-slate-100

transition

hover:-translate-y-1

hover:shadow-lg
"


>



<div

className="
h-12

w-12

rounded-xl

bg-blue-100

flex

items-center

justify-center

text-blue-700
"

>

<Icon size={24}/>


</div>




<h3

className="
mt-5

text-xl

font-semibold

text-slate-900
"

>

{industry.title}

</h3>





<p

className="
mt-3

text-sm

leading-6

text-slate-600
"

>

{industry.desc}

</p>





<button

className="
mt-5

flex

items-center

gap-2

text-sm

font-semibold

text-blue-700
"

>






</button>




</motion.div>



)


})

}


</div>


</div>


</section>

);


};


export default Industries;