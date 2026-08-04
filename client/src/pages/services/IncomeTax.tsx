import { Link } from "react-router-dom";
import { FileText, CheckCircle } from "lucide-react";


const IncomeTax = () => {


const services = [
"Income tax filing assistance",
"Tax documentation support",
"Understanding tax requirements",
"Basic tax planning guidance",
"Compliance assistance"
];


return (

<>


<section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">

<div className="container-custom">


<p className="text-blue-700 font-semibold">
Income Tax Services
</p>


<h1 className="mt-4 text-5xl font-bold text-slate-900">

Income Tax Support For Individuals And Businesses

</h1>


<p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

Tasvihan provides support for income tax documentation
and filing-related requirements with a simple approach.

</p>


</div>

</section>




<section className="py-24">


<div className="container-custom grid lg:grid-cols-2 gap-12">


<div>


<div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center">

<FileText className="text-blue-700" size={35}/>

</div>


<h2 className="mt-8 text-3xl font-bold">

Our Income Tax Support

</h2>



<div className="mt-8 space-y-5">


{
services.map((item)=>(

<div
key={item}
className="flex gap-3"
>

<CheckCircle className="text-blue-700"/>

<span className="text-slate-600">
{item}
</span>

</div>

))
}


</div>


</div>




<div className="card p-10">


<h3 className="text-2xl font-bold">

Simplify Your Tax Process

</h3>


<p className="mt-5 text-slate-600 leading-7">

We help business owners organize their tax-related
requirements and understand necessary processes.

</p>


<Link
to="/contact"
className="btn-primary inline-block mt-8"
>

Get Support

</Link>


</div>


</div>


</section>


</>

);

};


export default IncomeTax;