import { Link } from "react-router-dom";

import {
Rocket,
ShoppingBag,
Factory,
HeartPulse,
GraduationCap,
Briefcase,
ShieldCheck
} from "lucide-react";

import SEO from "../components/common/SEO";


const Industries = () => {


const industries = [

{
title:"Startups",
icon:Rocket,
description:
"New businesses need proper financial structure from the beginning. We support startups with accounting, registration guidance, compliance assistance and business documentation.",
points:[
"Business setup guidance",
"Accounting support",
"GST and compliance assistance"
]
},


{
title:"Retail & E-Commerce",
icon:ShoppingBag,
description:
"Retail and online businesses require organized records and proper financial management. We provide support for maintaining business operations smoothly.",
points:[
"GST support",
"Sales record management",
"Financial documentation"
]
},


{
title:"Manufacturing",
icon:Factory,
description:
"Manufacturing businesses require structured records and compliance processes. We help businesses manage their financial documentation requirements.",
points:[
"Accounting assistance",
"Compliance support",
"Business documentation"
]
},


{
title:"Healthcare",
icon:HeartPulse,
description:
"Healthcare organizations need reliable financial management and documentation processes. We provide support based on business requirements.",
points:[
"Financial record support",
"Tax documentation",
"Compliance guidance"
]
},


{
title:"Education",
icon:GraduationCap,
description:
"Educational institutions require organized accounting and operational records. We provide business support services suitable for educational organizations.",
points:[
"Accounting support",
"Payroll documentation",
"Compliance assistance"
]
},


{
title:"Professional Firms",
icon:Briefcase,
description:
"Consultants and professional service providers can benefit from structured accounting and business management support.",
points:[
"Financial organization",
"Business documentation",
"Advisory support"
]
}

];



return (

<>


<SEO

title="Industries We Support | Tasvihan Business Solutions"

description="Tasvihan provides accounting, taxation and compliance support for startups, retail, manufacturing, healthcare, education and professional businesses."

/>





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


<div className="max-w-4xl">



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

Industries We Support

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

Business Solutions Designed For Different Industries

</h1>





<p

className="
mt-6
sm:mt-8

text-base
sm:text-lg

leading-7
sm:leading-8

text-slate-600
"

>

Every business has different financial and compliance
requirements. Tasvihan provides practical support
based on the needs of startups, small businesses
and growing organizations.

</p>



</div>


</div>


</section>









{/* INDUSTRIES */}



<section

className="
py-16
sm:py-20
lg:py-24

bg-white
"

>


<div className="container-custom">



<div className="space-y-8 sm:space-y-10">


{

industries.map((industry,index)=>{


const Icon = industry.icon;



return (

<div

key={industry.title}

className={`

grid

grid-cols-1

lg:grid-cols-2

gap-8

lg:gap-12

items-center

rounded-3xl

p-6

sm:p-8

lg:p-10

border

border-slate-100

${

index % 2 !== 0

?

"bg-slate-50"

:

"bg-white"

}

`}

>






{/* CONTENT */}



<div>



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


<Icon size={34}/>


</div>







<h2

className="
mt-6

text-2xl
sm:text-3xl

font-bold

text-slate-900
"

>

{industry.title}

</h2>






<p

className="
mt-5

text-slate-600

leading-7
sm:leading-8
"

>

{industry.description}

</p>



</div>









{/* SUPPORT */}



<div

className="
rounded-2xl

bg-white

p-6

sm:p-8

border

border-slate-100

"

>



<h3

className="
text-xl

font-bold

text-slate-900
"

>

Support Includes

</h3>





<ul

className="
mt-5

space-y-4
"

>


{

industry.points.map((point)=>(


<li

key={point}

className="
flex

gap-3

items-start

text-slate-600
"

>


<ShieldCheck

size={20}

className="
text-blue-700
shrink-0
"

/>



<span>

{point}

</span>



</li>



))

}



</ul>



</div>





</div>


);


})


}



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

p-6

sm:p-10

lg:p-12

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

Need Business Support?

</h2>






<p

className="
mt-4

text-blue-100

text-base

sm:text-lg
"

>

Discuss your requirements with Tasvihan
and find suitable solutions for your business.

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

Contact Us

</Link>



</div>


</div>


</section>



</>

);

};


export default Industries;