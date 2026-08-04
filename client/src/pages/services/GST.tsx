import { Link } from "react-router-dom";
import { Receipt, CheckCircle } from "lucide-react";


const GST = () => {


const services = [
"GST registration assistance",
"GST return filing support",
"GST documentation guidance",
"GST compliance support",
"GST related process assistance"
];


return (

<>


<section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">

<div className="container-custom">


<p className="text-blue-700 font-semibold">
GST Services
</p>


<h1 className="mt-4 text-5xl font-bold text-slate-900">
GST Registration and Compliance Support
</h1>


<p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

We help businesses understand GST requirements and
manage GST-related documentation and compliance processes.

</p>


</div>

</section>




<section className="py-24">


<div className="container-custom grid lg:grid-cols-2 gap-12">


<div>

<div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center">

<Receipt className="text-blue-700" size={35}/>

</div>


<h2 className="mt-8 text-3xl font-bold">
GST Support Includes
</h2>


<div className="mt-8 space-y-5">


{
services.map((item)=>(
<div key={item} className="flex gap-3">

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
Need GST Assistance?
</h3>


<p className="mt-5 text-slate-600 leading-7">

Connect with Tasvihan for GST-related support
based on your business requirements.

</p>


<Link
to="/contact"
className="btn-primary inline-block mt-8"
>

Contact Us

</Link>


</div>


</div>


</section>


</>

);

};


export default GST;