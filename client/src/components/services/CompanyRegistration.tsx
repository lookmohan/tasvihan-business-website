import ServiceLayout from "../../components/services/ServiceLayout";

import {services} from "../../data/services";


export default function CompanyRegistration(){


const service =
services.find(
item=>item.slug==="company-registration-services"
);



if(!service)
return null;



return(

<ServiceLayout
service={service}
/>

)

}