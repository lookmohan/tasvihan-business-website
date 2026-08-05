import ServiceLayout from "../../components/services/ServiceLayout";

import {services} from "../../data/services";


export default function BusinessAdvisory(){


const service =
services.find(
item=>item.slug==="business-advisory-services"
);



if(!service)
return null;



return(

<ServiceLayout
service={service}
/>

)

}   