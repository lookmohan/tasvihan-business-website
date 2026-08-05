import {
  Phone,
  Mail
} from "lucide-react";

import ConsultationForm from "../components/common/ConsultationForm";


const Contact = () => {


const contactDetails = [
  {
    icon: Phone,
    title: "Phone",
    value: "+91 98765 43210",
    link: "tel:+919876543210"
  },
  {
    icon: Mail,
    title: "Email",
    value: "info@tasvihan.com",
    link: "mailto:info@tasvihan.com"
  }
];


return (

<>

{/* HERO SECTION */}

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
max-w-3xl
text-base
sm:text-lg
leading-8
text-slate-600
"
>
Reach out to Tasvihan Business Solutions for
accounting, taxation, registration and business
support services.
</p>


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


<div
className="
container-custom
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
leading-8
"
>
Share your business requirements with us.
Our team will understand your needs and
guide you with suitable solutions.
</p>



<div
className="
mt-8
space-y-5
"
>


{
contactDetails.map((item)=>{

const Icon = item.icon;


return (

<a
key={item.title}
href={item.link}
className="
flex
items-center
gap-4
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
className="text-amber-600"
/>

</div>



<div>

<p
className="
font-semibold
text-slate-900
"
>
{item.title}
</p>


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

src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3243.1333440569233!2d80.14853727412279!3d13.118901511633648"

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
rounded-3xl
border
border-slate-100
shadow-sm
p-6
sm:p-8
lg:p-10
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


<p
className="
mt-3
text-slate-600
"
>
Tell us about your requirement.
Our team will get back to you shortly.
</p>



<div className="mt-6">

<ConsultationForm />

</div>



</div>



</div>


</section>


</>

);

};


export default Contact;