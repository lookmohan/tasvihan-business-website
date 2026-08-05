import HeroSection from "./HeroSection";
import KeyInformation from "./KeyInformation";
import AboutService from "./AboutService";
import ServiceFeatures from "./ServiceFeatures";
import Benefits from "./Benefits";
import PricingSection from "./PricingSection";
import ProcessTimeline from "./ProcessTimeline";
import DocumentsRequired from "./DocumentsRequired";
import ServiceCTA from "./ServiceCTA";

import type {ServiceData} from "../../data/services";


interface Props{

service:ServiceData;

}



export default function ServiceLayout({
service
}:Props){



return(


<main>


{/* HERO */}

<HeroSection
service={service}
/>





{/* QUICK INFORMATION */}

<KeyInformation
service={service}
/>





{/* SERVICE DESCRIPTION */}

<AboutService
service={service}
/>





{/* FEATURES */}

<ServiceFeatures
features={service.features}
/>





{/* BENEFITS */}

<Benefits
service={service}
/>





{/* PRICING */}

{
service.pricing &&
<PricingSection
pricing={service.pricing}
/>
}





{/* PROCESS */}

<ProcessTimeline
service={service}
/>





{/* DOCUMENTS */}

{
service.documents &&
<DocumentsRequired
service={service}
/>
}





{/* FINAL CTA */}

<ServiceCTA/>


</main>


)


}