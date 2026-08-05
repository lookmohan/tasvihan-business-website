const Onboarding = () => {


const steps=[

{
number:"01",
title:"Free Consultation",
description:
"Understand your requirements and choose the right service."
},

{
number:"02",
title:"Document Collection",
description:
"Share required documents securely for processing."
},

{
number:"03",
title:"Processing & Verification",
description:
"Our team verifies documents and completes compliance work."
},

{
number:"04",
title:"Delivery & Support",
description:
"Receive completed services with ongoing assistance."
}

];


return (

<section

className="
py-16

sm:py-20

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

Our Process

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

Simple Client Onboarding

</h2>





<p

className="
mt-4

text-slate-600

leading-7
"

>

A simple and transparent process from
consultation to successful completion.

</p>



</div>








<div

className="
mt-10

grid

grid-cols-1

sm:grid-cols-2

lg:grid-cols-4

gap-5
"

>


{

steps.map((step)=>(


<div

key={step.number}

className="
rounded-2xl

border

border-slate-100

bg-white

p-5

shadow-sm

transition

hover:shadow-lg
"

>


<div

className="
flex

items-center

justify-between
"

>


<span

className="
text-4xl

font-bold

text-blue-100
"

>

{step.number}

</span>



<div

className="
h-10

w-10

rounded-full

bg-blue-700

text-white

flex

items-center

justify-center

text-sm

font-bold
"

>

{step.number}

</div>


</div>





<h3

className="
mt-5

text-lg

font-bold

text-slate-900
"

>

{step.title}

</h3>




<p

className="
mt-3

text-sm

leading-6

text-slate-600
"

>

{step.description}

</p>



</div>



))

}



</div>


</div>


</section>


);


};


export default Onboarding;