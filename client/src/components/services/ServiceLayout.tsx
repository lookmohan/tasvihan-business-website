import HeroSection from "./HeroSection";
import KeyInformation from "./KeyInformation";
import AboutService from "./AboutService";
import ServiceFeatures from "./ServiceFeatures";
import Benefits from "./Benefits";
import PricingSection from "./PricingSection";
import ProcessTimeline from "./ProcessTimeline";
import DocumentsRequired from "./DocumentsRequired";
import ServiceCTA from "./ServiceCTA";


import type { ServiceData } from "../../data/services";


interface Props {

service: ServiceData;

}



export default function ServiceLayout({
service
}:Props){


return(

<main>


<HeroSection
service={service}
/>


<KeyInformation
service={service}
/>


<AboutService
service={service}
/>


<ServiceFeatures
features={service.features}
/>


<Benefits
service={service}
/>


{
service.pricing &&
<PricingSection
pricing={service.pricing}
/>
}


<ProcessTimeline
service={service}
/>


{
service.documents &&
<DocumentsRequired
service={service}
/>
}



<ServiceCTA/>


</main>

)


}