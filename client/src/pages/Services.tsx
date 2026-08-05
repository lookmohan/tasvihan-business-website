import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getServices } from "../services/service.api";


interface Service {

  id:string;

  title:string;

  slug:string;

  description:string;

  category:string;

  price:string;

}



export default function Services(){


const [services,setServices] =
useState<Service[]>([]);


const [loading,setLoading] =
useState(true);



useEffect(()=>{


const fetchServices = async()=>{


try{


const data =
await getServices();


setServices(
data.data
);


}
catch(error){


console.error(
"Failed to load services",
error
);


}
finally{


setLoading(false);


}


};


fetchServices();


},[]);





if(loading){


return (

<div className="text-center py-20">

Loading services...

</div>

);


}





return (

<section className="
max-w-7xl
mx-auto
px-6
py-16
">


<div className="text-center mb-12">


<h1 className="
text-4xl
font-bold
text-gray-900
">

Our Services

</h1>


<p className="
mt-4
text-gray-600
">

Professional accounting, taxation,
registration and business support solutions.

</p>


</div>





<div className="
grid
md:grid-cols-3
gap-8
">


{
services.map((service)=>(


<div

key={service.id}

className="
border
rounded-xl
p-6
shadow-sm
hover:shadow-md
transition
"

>


<h2 className="
text-xl
font-semibold
text-gray-900
">

{service.title}

</h2>



<p className="
mt-3
text-gray-600
">

{service.description}

</p>




<p className="
mt-4
font-semibold
text-blue-600
">

{service.price}

</p>





<Link

to={`/services/${service.slug}`}

className="
inline-block
mt-5
px-5
py-2
rounded-lg
bg-blue-600
text-white
hover:bg-blue-700
transition
"

>

View Details

</Link>



</div>


))
}


</div>


</section>

);


}