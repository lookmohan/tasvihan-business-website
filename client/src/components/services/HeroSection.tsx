import {
CheckCircle
} from "lucide-react";

import {
Link
} from "react-router-dom";


import type {ServiceData} from "../../data/services";


interface Props{
service:ServiceData;
}



export default function HeroSection({
service
}:Props){



return(


<section
className="
pt-28
sm:pt-32
lg:pt-36

pb-16
sm:pb-20

bg-gradient-to-b
from-blue-50
to-white
"
>


<div className="container-custom">


<div
className="
grid
grid-cols-1
lg:grid-cols-2

gap-10
lg:gap-16

items-center
"
>



{/* LEFT */}


<div>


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

Professional Business Services

</span>



<h1
className="
mt-5

text-3xl

sm:text-4xl

lg:text-6xl

font-bold

leading-tight

text-slate-900
"
>

{service.title}

</h1>




<p
className="
mt-5

text-lg

font-medium

text-blue-700
"
>

{service.tagline}

</p>




<p
className="
mt-5

text-base

sm:text-lg

leading-8

text-slate-600
"
>

{service.introduction}

</p>





<div
className="
mt-8

flex

flex-col

sm:flex-row

gap-4
"
>


<Link
to="/contact"

className="
rounded-xl

bg-blue-700

px-7
py-3

font-semibold

text-white

text-center

transition

hover:bg-blue-800
"
>

Get Consultation

</Link>



<Link
to="/contact"

className="
rounded-xl

border

border-blue-700

px-7
py-3

font-semibold

text-blue-700

text-center

transition

hover:bg-blue-50
"
>

Contact Us

</Link>



</div>






<div
className="
mt-8

space-y-3
"
>


{
[
"Professional Support",
"Business Focused Solutions",
"Reliable Documentation"
]
.map(item=>(


<div
key={item}

className="
flex
items-center
gap-3

text-slate-700
"
>


<CheckCircle

size={20}

className="
text-amber-600
"
/>


<span>

{item}

</span>


</div>


))
}



</div>



</div>






{/* RIGHT */}


<div
className="
rounded-3xl

bg-white

border

border-slate-100

p-8

sm:p-10

shadow-sm
"
>


<div
className="
aspect-square

rounded-3xl

bg-blue-50

flex

items-center

justify-center

text-center

p-8
"
>


<div>


<h3
className="
text-2xl
font-bold
text-slate-900
"
>

{service.title}

</h3>


<p
className="
mt-3
text-slate-600
"
>

Professional solutions
for your business needs.

</p>


</div>


</div>


</div>



</div>


</div>


</section>


)

}