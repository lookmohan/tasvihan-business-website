import {
Calculator,
Receipt,
FileText,
Building2,
ShieldCheck,
BriefcaseBusiness
} from "lucide-react";

import { Link } from "react-router-dom";

import SEO from "../components/common/SEO";


const Services = () => {


const services = [

{
title:"Accounting Services",
description:
"Organized accounting support to help businesses maintain accurate financial records and manage daily accounting requirements.",
icon:Calculator,
link:"/services/accounting"
},

{
title:"GST Services",
description:
"Support for GST registration, filing requirements, documentation and compliance-related processes.",
icon:Receipt,
link:"/services/gst"
},

{
title:"Income Tax Services",
description:
"Assistance with income tax documentation, filing support and understanding tax-related requirements.",
icon:FileText,
link:"/services/income-tax"
},

{
title:"Business Registration",
description:
"Guidance and support for entrepreneurs starting a new business and completing registration processes.",
icon:Building2,
link:"/services/company-registration"
},

{
title:"Compliance Services",
description:
"Support to help businesses maintain required documentation and compliance processes.",
icon:ShieldCheck,
link:"/services/compliance"
},

{
title:"Business Advisory",
description:
"Practical business guidance to help entrepreneurs understand processes and improve decision making.",
icon:BriefcaseBusiness,
link:"/services/business-advisory"
}

];



return (

<>

<SEO
title="Business Services | Accounting GST Tax Registration | Tasvihan"
description="Tasvihan provides accounting, GST, income tax, registration, compliance and business advisory services for startups and growing businesses."
/>





{/* ================= HERO ================= */}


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

Our Services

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

Complete Business Solutions For Growing Businesses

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

Tasvihan Business Solutions provides reliable accounting,
taxation, registration and compliance support to help
startups, small businesses and growing enterprises
manage their business requirements effectively.

</p>


</div>


</div>


</section>









{/* ================= INTRO ================= */}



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
grid

grid-cols-1

lg:grid-cols-2

gap-10

lg:gap-16

items-center
"
>


<div>


<h2
className="
text-3xl
sm:text-4xl

font-bold

text-slate-900
"
>

Helping Businesses Handle Financial Responsibilities

</h2>



<p
className="
mt-5

text-slate-600

leading-7
sm:leading-8
"
>

Managing accounting, taxation and compliance activities
can be challenging for business owners. Our services are
designed to simplify these processes with proper guidance
and structured support.

</p>




<p
className="
mt-4

text-slate-600

leading-7
sm:leading-8
"
>

We focus on accuracy, transparency and practical solutions
that help businesses maintain smooth operations.

</p>


</div>







<div
className="
rounded-3xl

bg-slate-50

p-6
sm:p-8
lg:p-10

border

border-slate-100
"
>


<h3
className="
text-xl
sm:text-2xl

font-bold

text-slate-900
"
>

Our Service Approach

</h3>




<ul
className="
mt-6

space-y-5
"
>


<li
className="
flex

gap-3

items-start
"
>

<ShieldCheck
className="
text-blue-700
shrink-0
"
/>

<span className="text-slate-600">

Clear and transparent communication

</span>


</li>




<li
className="
flex

gap-3

items-start
"
>

<ShieldCheck
className="
text-blue-700
shrink-0
"
/>

<span className="text-slate-600">

Organized handling of documents and processes

</span>


</li>





<li
className="
flex

gap-3

items-start
"
>

<ShieldCheck
className="
text-blue-700
shrink-0
"
/>

<span className="text-slate-600">

Reliable support based on business needs

</span>


</li>



</ul>


</div>



</div>


</div>


</section>









{/* ================= SERVICES CARDS ================= */}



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

What We Offer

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

Professional Services Designed For Your Business

</h2>



</div>








<div
className="
mt-12

grid

grid-cols-1

md:grid-cols-2

lg:grid-cols-3

gap-6

lg:gap-8
"
>


{
services.map((service)=>{


const Icon = service.icon;


return (

<div

key={service.title}

className="
card

p-6

sm:p-8
"

>


<div
className="
h-14
w-14

rounded-2xl

bg-amber-100

flex

items-center

justify-center

text-amber-600
"
>

<Icon size={30}/>

</div>





<h3
className="
mt-6

text-xl
sm:text-2xl

font-bold

text-slate-900
"
>

{service.title}

</h3>





<p
className="
mt-4

text-slate-600

leading-7
"
>

{service.description}

</p>




<Link

to={service.link}

className="
inline-flex

mt-6

font-semibold

text-blue-700

hover:text-amber-600

transition
"

>

Explore Service →

</Link>



</div>

);


})

}



</div>


</div>


</section>









{/* ================= CTA ================= */}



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

Need Help Choosing The Right Service?

</h2>




<p
className="
mt-4

text-blue-100

text-base

sm:text-lg
"
>

Contact Tasvihan Business Solutions and understand
the right support for your business requirements.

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


export default Services;