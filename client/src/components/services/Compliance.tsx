import ServiceLayout from "../../components/services/ServiceLayout";

import {services} from "../../data/services";


export default function Compliance(){


const service =
services.find(
item=>item.slug==="compliance-services"
);



if(!service)
return null;



return(

<ServiceLayout
service={service}
/>

)

}