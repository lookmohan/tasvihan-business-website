import {
    Calculator,
    FileText,
    Landmark,
    Building2,
    ShieldCheck,
    BriefcaseBusiness
} from "lucide-react";

import { Link } from "react-router-dom";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";


const Services = () => {


const services = [

    {
        icon:<Calculator size={32}/>,
        title:"Accounting Services",
        text:"Professional bookkeeping, financial reporting and accounting support for businesses.",
        link:"/services/accounting"
    },


    {
        icon:<FileText size={32}/>,
        title:"GST Services",
        text:"Complete GST registration, filing and compliance solutions.",
        link:"/services/gst"
    },


    {
        icon:<Landmark size={32}/>,
        title:"Income Tax",
        text:"Tax planning, filing and advisory services for individuals and businesses.",
        link:"/services/income-tax"
    },


    {
        icon:<Building2 size={32}/>,
        title:"Company Registration",
        text:"Complete assistance for startups and companies during registration.",
        link:"/services/company-registration"
    },


    {
        icon:<ShieldCheck size={32}/>,
        title:"Compliance Support",
        text:"Stay compliant with regular legal and regulatory requirements.",
        link:"/services/compliance"
    },


    {
        icon:<BriefcaseBusiness size={32}/>,
        title:"Business Consulting",
        text:"Strategic guidance to help businesses grow efficiently.",
        link:"/services/business-advisory"
    }

];





return (

<section
className="
bg-slate-50
py-16
sm:py-20
lg:py-24
"
>


<Container>



<SectionTitle

badge="Our Services"

title="Complete Business Solutions"

subtitle="Reliable accounting, taxation and compliance services designed for growing businesses."

/>





<div

className="
mt-12
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3
gap-6
lg:gap-8
"

>


{
services.map((service)=>(


<Link

to={service.link}

key={service.title}

className="
group
"

>



<div

className="
rounded-3xl
bg-white
border
border-slate-100

p-6

sm:p-8

shadow-sm

transition
duration-300

hover:-translate-y-2

hover:shadow-xl

h-full

"

>





<div

className="
flex
h-14
w-14

sm:h-16
sm:w-16

items-center
justify-center

rounded-2xl

bg-amber-100

text-amber-600

transition

group-hover:bg-blue-100

group-hover:text-blue-700

"

>

{service.icon}


</div>







<h3

className="
mt-6

text-xl
font-semibold
text-slate-900

sm:text-2xl

group-hover:text-blue-700

transition

"

>

{service.title}


</h3>






<p

className="
mt-4

text-sm

leading-7

text-slate-600

sm:text-base

sm:leading-8

"

>

{service.text}


</p>





<div

className="
mt-6
text-sm
font-semibold
text-blue-700
"

>

Learn More →

</div>



</div>



</Link>


))
}



</div>





</Container>


</section>


);


};


export default Services;