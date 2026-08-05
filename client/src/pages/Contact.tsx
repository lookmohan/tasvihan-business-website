import {
Phone,
Mail
} from "lucide-react";

import { Link } from "react-router-dom";


const Contact = () => {


const contactDetails = [

{
icon:Phone,
title:"Phone",
value:"+91 98765 43210",
link:"tel:+919876543210"
},

{
icon:Mail,
title:"Email",
value:"info@tasvihan.com",
link:"mailto:info@tasvihan.com"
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

Contact Us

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

Let's Grow Your Business Together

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

max-w-3xl
"

>

Reach out to Tasvihan Business Solutions for
accounting, taxation, registration and business
support services.

</p>



</div>


</div>


</section>








{/* CONTACT SECTION */}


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

items-start
"

>






{/* LEFT SIDE */}


<div>


<h2

className="
text-3xl

sm:text-4xl

font-bold

text-slate-900
"

>

Get In Touch

</h2>





<p

className="
mt-5

text-slate-600

leading-7

sm:leading-8
"

>

Share your business requirements with us.
Our team will understand your needs and
guide you with suitable solutions.

</p>







{/* CONTACT DETAILS */}



<div

className="
mt-8

space-y-5
"

>


{

contactDetails.map((item)=>{


const Icon=item.icon;



return (


<a

key={item.title}

href={item.link}

className="
flex

gap-4

sm:gap-5

items-center

rounded-2xl

p-4

transition

hover:bg-slate-50
"

>



<div

className="
h-12

w-12

sm:h-14

sm:w-14

rounded-xl

bg-amber-100

flex

items-center

justify-center

shrink-0
"

>


<Icon

className="
text-amber-600
"

/>


</div>





<div>


<h3

className="
font-semibold

text-slate-900
"

>

{item.title}

</h3>





<p

className="
text-sm

sm:text-base

text-slate-600
"

>

{item.value}

</p>



</div>




</a>


)


})


}



</div>









{/* GOOGLE MAP */}



<div

className="
mt-8

overflow-hidden

rounded-3xl

border

border-slate-100

shadow-sm
"

>


<iframe

src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3243.1333440569233!2d80.14853727412279!3d13.118901511633648!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5263a72d63d28f%3A0x1955d69996a768ac!2sTavish%20Academy!5e1!3m2!1sen!2sin!4v1785915589168!5m2!1sen!2sin"

className="
w-full

h-64

sm:h-80

lg:h-96
"

style={{
border:0
}}

allowFullScreen

loading="lazy"

referrerPolicy="strict-origin-when-cross-origin"

/>


</div>





</div>









{/* RIGHT SIDE FORM */}


<div

className="
card

p-6

sm:p-8

lg:p-10

border

border-slate-100
"

>


<h2

className="
text-2xl

sm:text-3xl

font-bold

text-slate-900
"

>

Send Us A Message

</h2>






<form

className="
mt-6

sm:mt-8

space-y-5
"

>


<input

type="text"

placeholder="Full Name"

className="
rounded-xl

p-4
"

/>





<input

type="email"

placeholder="Email Address"

className="
rounded-xl

p-4
"

/>





<input

type="tel"

placeholder="Phone Number"

className="
rounded-xl

p-4
"

/>





<select

className="
rounded-xl

p-4
"

>


<option>
Select Service
</option>


<option>
Accounting Services
</option>


<option>
GST Services
</option>


<option>
Income Tax Services
</option>


<option>
Business Registration
</option>


<option>
Compliance Services
</option>


<option>
Business Advisory
</option>



</select>







<textarea

rows={5}

placeholder="Your Message"

className="
rounded-xl

p-4
"

/>







<button

type="submit"

className="
btn-primary

w-full
"

>

Send Message

</button>



</form>



</div>





</div>


</div>


</section>










{/* CTA */}



<section

className="
pb-16

sm:pb-20

lg:pb-24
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

Ready To Build A Stronger Business?

</h2>





<p

className="
mt-5

text-blue-100

text-base

sm:text-lg
"

>

Get guidance for accounting, taxation,
compliance and business requirements.

</p>





<Link

to="/services"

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

Explore Services

</Link>




</div>


</div>


</section>



</>

);

};


export default Contact;