import {
CheckCircle
} from "lucide-react";


interface PricingPlan {

name:string;

price:string;

description:string;

features:string[];

}



interface Props{

pricing:PricingPlan[];

}



export default function PricingSection({
pricing
}:Props){



return(


<section
className="
py-16
sm:py-20
lg:py-24
bg-white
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

Pricing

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

Simple & Transparent Pricing

</h2>


<p
className="
mt-5
text-slate-600
"
>

Choose the right plan based on your business requirements.

</p>


</div>





<div
className="
mt-12
grid
grid-cols-1
md:grid-cols-2
lg:grid-cols-3
gap-6
"
>


{
pricing.map((plan,index)=>(


<div
key={index}

className={`
rounded-3xl
border
p-6
sm:p-8

transition
hover:-translate-y-2

${
index===1
?
"border-blue-600 shadow-xl"
:
"border-slate-100 shadow-sm"
}

`}
>


{
index===1 && (

<span
className="
inline-block
rounded-full
bg-blue-100
px-3
py-1
text-xs
font-semibold
text-blue-700
"
>

Popular

</span>

)
}




<h3
className="
mt-5
text-2xl
font-bold
text-slate-900
"
>

{plan.name}

</h3>



<p
className="
mt-4
text-3xl
font-bold
text-blue-700
"
>

{plan.price}

</p>




<p
className="
mt-4
text-slate-600
leading-7
"
>

{plan.description}

</p>




<div
className="
mt-6
space-y-3
"
>


{
plan.features.map(feature=>(


<div
key={feature}

className="
flex
gap-3
text-sm
text-slate-700
"
>


<CheckCircle
size={18}
className="
text-amber-600
shrink-0
"
/>


<span>
{feature}
</span>


</div>


))
}


</div>




<button
className="
mt-8
w-full
rounded-xl
bg-blue-700
px-6
py-3
font-semibold
text-white

transition
hover:bg-blue-800
"
>

Get Started

</button>



</div>


))
}


</div>


</div>


</section>


)

}