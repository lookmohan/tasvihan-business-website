import {
  BriefcaseBusiness,
  Clock,
  Globe,
  Building2
} from "lucide-react";

import type { ServiceData } from "../../data/services";


interface Props{
  service:ServiceData;
}



export default function KeyInformation({
  service
}:Props){


const items=[
{
title:"Category",
value:service.category,
icon:BriefcaseBusiness
},

{
title:"Consultation",
value:service.consultation,
icon:Clock
},

{
title:"Mode",
value:service.mode,
icon:Globe
},

{
title:"Business Size",
value:service.businessSize,
icon:Building2
}

];



return(


<section className="
py-12
sm:py-16
lg:py-20
bg-white
">


<div className="container-custom">


<div
className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-5
lg:gap-6
"
>


{
items.map((item,index)=>{


const Icon=item.icon;


return(


<div

key={index}

className="
rounded-2xl
border
border-slate-100
bg-white
p-5
sm:p-6

shadow-sm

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
bg-amber-100
flex
items-center
justify-center
text-amber-600
"
>

<Icon size={24}/>

</div>



<h3
className="
mt-5
text-sm
font-semibold
text-slate-500
"
>

{item.title}

</h3>



<p
className="
mt-2
text-base
sm:text-lg
font-bold
text-slate-900
"
>

{item.value}

</p>



</div>


)


})
}


</div>


</div>


</section>


)


}