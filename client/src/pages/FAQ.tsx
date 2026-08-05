import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";


const FAQ = () => {


const [active,setActive] = useState<number | null>(null);



const faqs = [

{
question:
"What services does Tasvihan Business Solutions provide?",

answer:
"Tasvihan provides accounting support, GST services, income tax assistance, business registration guidance, compliance support and business advisory services for startups and growing businesses."
},


{
question:
"Who can use Tasvihan services?",

answer:
"Our services are suitable for startups, small businesses, entrepreneurs and growing organizations that need support with accounting, taxation and business processes."
},


{
question:
"Do you provide online consultation?",

answer:
"Yes, we provide consultation support based on business requirements through online communication channels."
},


{
question:
"What documents are required for business services?",

answer:
"Required documents depend on the selected service. After understanding your requirement, we will guide you with the necessary information."
},


{
question:
"How can I get started with Tasvihan?",

answer:
"You can contact us through phone, email or our contact form. Our team will understand your requirement and guide you."
},


{
question:
"Does Tasvihan support new startups?",

answer:
"Yes, we help startups and small businesses understand accounting, compliance and business support requirements."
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

Frequently Asked Questions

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

Everything You Need To Know
About Our Services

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

Find answers to common questions about
accounting, taxation, compliance and business
support services provided by Tasvihan.

</p>


</div>


</section>








{/* FAQ LIST */}


<section
className="
py-16
sm:py-20
lg:py-24
"
>


<div
className="
container-custom
max-w-4xl
"
>


<div className="space-y-5">


{
faqs.map((faq,index)=>(


<div
key={index}
className="
rounded-2xl
border
border-slate-200
bg-white
overflow-hidden
transition
hover:shadow-lg
"
>


<button

onClick={()=>setActive(
active===index ? null : index
)}

className="
w-full
flex
items-center
justify-between
gap-5
p-5
sm:p-6
text-left
"

>


<span
className="
text-sm
sm:text-lg
font-semibold
text-slate-900
"
>

{faq.question}

</span>



{
active===index
?
<Minus
className="text-amber-500 shrink-0"
/>
:
<Plus
className="text-amber-500 shrink-0"
/>
}


</button>





{
active===index &&

<div
className="
px-5
sm:px-6
pb-6
text-sm
sm:text-base
leading-7
text-slate-600
"
>

{faq.answer}

</div>

}


</div>


))
}


</div>


</div>


</section>








{/* CTA */}


<section
className="
pb-16
sm:pb-20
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

Still Have Questions?

</h2>



<p
className="
mt-5
text-base
sm:text-lg
text-blue-100
"
>

Contact Tasvihan and discuss your
business requirements with us.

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
hover:bg-amber-600
transition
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


export default FAQ;