import {
Check
} from "lucide-react";


import type {ServiceData} from "../../data/services";



interface Props{

service:ServiceData;

}




export default function ProcessTimeline({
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
text-center
max-w-3xl
mx-auto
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

Process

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

Our Simple Process

</h2>


<p
className="
mt-5
text-slate-600
leading-7
"
>

A transparent workflow designed for smooth service delivery.

</p>


</div>





<div
className="
mt-12
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-8
"
>


{
service.process.map((step,index)=>(


<div
key={step}

className="
relative
rounded-3xl
bg-white
border
border-slate-100
p-6
text-center
shadow-sm
"
>


<div
className="
mx-auto
h-14
w-14
rounded-full
bg-blue-700
text-white
flex
items-center
justify-center
font-bold
text-lg
"
>

{index+1}

</div>



<h3
className="
mt-5
font-bold
text-slate-900
"
>

{step}

</h3>


<div
className="
mt-5
flex
justify-center
"
>

<Check
size={20}
className="
text-amber-600
"
/>

</div>


</div>


))
}



</div>


</div>


</section>


)

}