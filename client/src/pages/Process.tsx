import { Link } from "react-router-dom";
import {
MessageCircle,
FileCheck,
Settings,
CheckCircle
} from "lucide-react";

const Process = () => {


const steps = [

{
number:"01",
title:"Initial Consultation",
icon:MessageCircle,
description:
"We understand your business requirements, challenges and the type of support you need."
},


{
number:"02",
title:"Document Collection",
icon:FileCheck,
description:
"Required information and documents are collected to begin the service process smoothly."
},


{
number:"03",
title:"Processing & Review",
icon:Settings,
description:
"The required work is processed carefully with proper review and necessary compliance checks."
},


{
number:"04",
title:"Completion & Support",
icon:CheckCircle,
description:
"After completion, we provide guidance and support for the next steps based on your requirements."
}


];




return (

<>


{/* HERO */}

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


<span
className="
inline-block
rounded-full
bg-amber-100
px-4
py-2
text-sm
font-semibold
text-amber-700
"
>

Our Process

</span>



<h1
className="
mt-5
max-w-4xl
text-3xl
sm:text-4xl
lg:text-6xl
font-bold
leading-tight
text-slate-900
"
>

A Simple And Transparent Approach
To Business Support

</h1>



<p
className="
mt-6
max-w-3xl
text-base
sm:text-lg
leading-7
sm:leading-8
text-slate-600
"
>

We follow a structured process to understand your
requirements, organize necessary information and
provide suitable business support solutions.

</p>


</div>


</section>








{/* PROCESS STEPS */}


<section
className="
py-16
sm:py-20
lg:py-24
"
>


<div className="container-custom">


<div
className="
grid
grid-cols-1
md:grid-cols-2
gap-6
lg:gap-8
"
>


{
steps.map((step)=>{


const Icon = step.icon;


return (


<div
key={step.number}
className="
card
p-6
sm:p-8
lg:p-10
"
>


<div
className="
flex
items-center
justify-between
"
>


<div
className="
h-14
w-14
sm:h-16
sm:w-16
rounded-2xl
bg-amber-100
flex
items-center
justify-center
text-amber-600
"
>

<Icon
size={30}
/>


</div>



<span
className="
text-4xl
sm:text-5xl
font-bold
text-slate-100
"
>

{step.number}

</span>


</div>





<h2
className="
mt-6
text-xl
sm:text-2xl
font-bold
text-slate-900
"
>

{step.title}

</h2>



<p
className="
mt-4
text-sm
sm:text-base
leading-7
sm:leading-8
text-slate-600
"
>

{step.description}

</p>


</div>


)


})

}


</div>


</div>


</section>









{/* WHY PROCESS */}


<section
className="
py-16
sm:py-20
bg-slate-50
"
>


<div className="container-custom">


<div className="max-w-3xl">


<span
className="
inline-block
rounded-full
bg-blue-100
px-4
py-2
text-sm
font-semibold
text-blue-700
"
>

Our Advantage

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

Why Our Process Works

</h2>




<p
className="
mt-5
text-base
sm:text-lg
leading-7
sm:leading-8
text-slate-600
"
>

A clear process helps businesses understand every
stage of the service journey. We focus on proper
communication, organized documentation and
practical solutions.

</p>




<div className="mt-8 space-y-5">


{

[
"Clear communication throughout the process",
"Organized handling of requirements",
"Focus on accuracy and timely completion"
]

.map((item)=>(


<div
key={item}
className="
flex
items-start
gap-3
"
>


<CheckCircle
size={22}
className="
mt-1
text-blue-700
shrink-0
"
/>



<p
className="
text-slate-600
text-sm
sm:text-base
"
>

{item}

</p>



</div>


))


}


</div>



</div>


</div>


</section>









{/* CTA */}


<section
className="
py-16
sm:py-20
"
>


<div className="container-custom">


<div
className="
rounded-3xl
bg-blue-700
px-6
py-10
sm:px-10
sm:py-12
lg:p-16
text-center
"
>


<h2
className="
text-3xl
sm:text-4xl
font-bold
text-white
"
>

Ready To Start Your Business Journey?

</h2>



<p
className="
mt-5
text-base
sm:text-lg
text-blue-100
"
>

Talk with Tasvihan and understand how we can
support your business requirements.

</p>



<Link
to="/contact"
className="
inline-flex
mt-8
rounded-xl
bg-amber-500
px-7
py-3
sm:px-8
sm:py-4
font-semibold
text-white
transition
hover:bg-amber-600
"
>

Book Consultation

</Link>


</div>


</div>


</section>



</>

);

};


export default Process;