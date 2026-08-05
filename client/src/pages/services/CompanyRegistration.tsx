import ServiceLayout from "../../components/services/ServiceLayout";
import {services} from "../../data/services";

import SEO from "../../components/common/SEO";

export default function CompanyRegistration(){


const service = services.find(
item=>item.slug==="company-registration"
);



if(!service)
return null;



return(

<>

<SEO

title={`${service.title} | Tasvihan Accounting & Legal Solutions`}

description={service.introduction}

/>


<ServiceLayout

service={service}

/>


</>
);


}