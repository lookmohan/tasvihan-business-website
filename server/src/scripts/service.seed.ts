import {
prisma
} from "../lib/prisma";



const services = [

{
title:"Accounting Services",

slug:"accounting-services",

description:
"Professional bookkeeping, accounting and financial support for businesses.",

category:"Accounting",

price:"Starting from ₹1500"

},


{
title:"GST Services",

slug:"gst-services",

description:
"GST registration, filing and compliance support.",

category:"Taxation",

price:"Starting from ₹700"

},


{
title:"Income Tax Services",

slug:"income-tax-services",

description:
"Income tax filing and advisory support.",

category:"Taxation",

price:"Starting from ₹1500"

},


{
title:"Company Registration",

slug:"company-registration-services",

description:
"Complete assistance for company and business registration.",

category:"Registration",

price:"Starting from ₹1500"

},


{
title:"Compliance Services",

slug:"compliance-services",

description:
"Business compliance and statutory support.",

category:"Compliance",

price:"Starting from ₹1500"

},


{
title:"Business Advisory",

slug:"business-advisory-services",

description:
"Professional guidance to improve business decisions.",

category:"Advisory",

price:"Starting from ₹1500"

}

];




async function seed(){


await prisma.service.createMany({

data:services

});


console.log(
"Services added successfully"
);


}



seed()
.then(()=>prisma.$disconnect());