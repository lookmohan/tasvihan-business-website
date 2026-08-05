import {
    Target,
    Eye,
    ShieldCheck
} from "lucide-react";

import { Link } from "react-router-dom";

import SEO from "../components/common/SEO";



const About = () => {


return (

<>


<SEO
title="About Tasvihan Business Solutions | Business Consulting Chennai"
description="Learn about Tasvihan Business Solutions, providing accounting, taxation, GST, registration and compliance support for startups and growing businesses."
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

About Tasvihan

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

Simplifying Accounting, Taxation and Business Compliance
for Growing Businesses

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

Tasvihan Business Solutions helps startups, small businesses,
and growing enterprises manage their accounting, taxation,
registration, and compliance requirements with simple and
practical solutions.

</p>



</div>


</div>


</section>








{/* ABOUT CONTENT */}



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

Helping Businesses Manage Their Financial Needs

</h2>





<p

className="
mt-5

text-slate-600

leading-7

sm:leading-8

"

>

Managing financial records, tax requirements, and business
compliance can be challenging for entrepreneurs. Tasvihan
provides support that helps business owners handle these
essential processes efficiently.

</p>





<p

className="
mt-4

text-slate-600

leading-7

sm:leading-8

"

>

Our focus is to provide clear guidance, organized processes,
and dependable support based on each business requirement.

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

Our Approach

</h3>





<ul

className="
mt-6

space-y-5

"

>


<li className="flex gap-3 items-start">


<ShieldCheck

className="
text-blue-700
shrink-0
"

/>



<span className="text-slate-600">

Transparent and structured business support

</span>


</li>






<li className="flex gap-3 items-start">


<ShieldCheck

className="
text-blue-700
shrink-0
"

/>



<span className="text-slate-600">

Simple solutions for complex compliance needs

</span>


</li>






<li className="flex gap-3 items-start">


<ShieldCheck

className="
text-blue-700
shrink-0
"

/>



<span className="text-slate-600">

Focus on accuracy and timely assistance

</span>


</li>



</ul>



</div>





</div>


</div>


</section>










{/* MISSION VISION VALUES */}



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
grid

grid-cols-1

md:grid-cols-3

gap-6

lg:gap-8

"

>






{/* CARD */}


<div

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

<Target size={32}/>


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

Mission

</h3>





<p

className="
mt-4

text-slate-600

leading-7

"

>

To provide accessible and reliable accounting,
taxation, and business support services for
startups and growing businesses.

</p>



</div>








<div className="card p-6 sm:p-8">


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

<Eye size={32}/>

</div>




<h3 className="mt-6 text-xl sm:text-2xl font-bold text-slate-900">

Vision

</h3>



<p className="mt-4 text-slate-600 leading-7">

To become a dependable business support partner
helping entrepreneurs manage their financial
and compliance responsibilities.

</p>



</div>







<div className="card p-6 sm:p-8">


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


<ShieldCheck size={32}/>


</div>




<h3 className="mt-6 text-xl sm:text-2xl font-bold text-slate-900">

Values

</h3>




<p className="mt-4 text-slate-600 leading-7">

Integrity, transparency, responsibility, and
commitment towards providing quality support.

</p>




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

Need Support For Your Business?

</h2>



<p

className="
mt-4

text-blue-100

text-base

sm:text-lg

"

>

Connect with Tasvihan Business Solutions for
accounting, taxation, and compliance assistance.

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


export default About;