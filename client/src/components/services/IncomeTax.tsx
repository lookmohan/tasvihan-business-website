import ServiceLayout from "../../components/services/ServiceLayout";

import {services} from "../../data/services";


export default function IncomeTax(){


const service =
services.find(
item=>item.slug==="income-tax-services"
);



if(!service)
return null;



return(

<ServiceLayout
service={service}
/>

)

}