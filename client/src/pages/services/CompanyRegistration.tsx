import ServiceLayout from "../../components/services/ServiceLayout";
import SEO from "../../components/common/SEO";
import { services } from "../../data/services";


export default function CompanyRegistration(){

const service = services.find(
item => item.slug === "company-registration"
);


if(!service){
return <div>Service not found</div>;
}


return(
<>
<SEO
title={`${service.title} | Tasvihan Accounting & Legal Solutions`}
description={service.seoDescription}
/>

<ServiceLayout
service={service}
/>

</>
);

}