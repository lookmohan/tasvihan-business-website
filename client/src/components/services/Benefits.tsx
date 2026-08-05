import {
CheckCircle
} from "lucide-react";

import type {ServiceData} from "../../data/services";


interface Props{
service:ServiceData;
}



export default function Benefits({
service
}:Props){



return(


<section
className="
py-16
sm:py-20
lg:py-24
bg-slate-50
"
>


<div className="container-custom">



<div
className="
max-w-3xl
mx-auto
text-center
"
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

Benefits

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

Why Choose This Service?

</h2>



<p
className="
mt-5
text-slate-600
leading-8
"
>

Professional support designed to help your business
manage requirements efficiently.

</p>



</div>






<div
className="
mt-12
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-6
"
>


{
service.benefits.map((item,index)=>(


<div
key={index}

className="
rounded-3xl
bg-white
border
border-slate-100
p-6
sm:p-8

transition
hover:-translate-y-1
hover:shadow-xl
"
>


<div
className="
h-12
w-12
rounded-xl
bg-amber-100
flex
items-center
justify-center
text-amber-600
"
>

<CheckCircle size={24}/>

</div>



<p
className="
mt-5
text-slate-700
leading-7
"
>

{item}

</p>


</div>


))
}



</div>



</div>


</section>


)

}