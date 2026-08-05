import {
CheckCircle
} from "lucide-react";



interface Feature {

title:string;

description:string;

points:string[];

}



interface Props {

features:Feature[];

}



export default function ServiceFeatures({
features=[]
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

Service Features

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

What's Included in This Service

</h2>



<p
className="
mt-5
text-slate-600
text-base
sm:text-lg
leading-8
"
>

Complete professional solutions designed for your business requirements.

</p>


</div>




<div
className="
mt-12
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-6
"
>


{
features.map((item)=>(


<div

key={item.title}

className="
rounded-3xl
border
border-slate-100
bg-white
p-6

transition
hover:-translate-y-1
hover:shadow-xl
"

>


<h3
className="
text-xl
font-bold
text-slate-900
"
>

{item.title}

</h3>



<p
className="
mt-3
text-sm
leading-7
text-slate-600
"
>

{item.description}

</p>




<div
className="
mt-5
space-y-3
"
>


{
item.points.map(point=>(


<div
key={point}
className="
flex
items-start
gap-3
text-sm
text-slate-700
"
>


<CheckCircle

size={18}

className="
text-amber-600
mt-0.5
shrink-0
"

/>


<span>

{point}

</span>


</div>


))
}


</div>



</div>


))
}


</div>


</div>


</section>


)

}