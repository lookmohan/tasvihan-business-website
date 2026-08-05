export interface ServiceFeature {

title:string;

description:string;

points:string[];

}

export interface PricingPlan {

name:string;

price:string;

description:string;

features:string[];

}

export interface ServiceData {


slug:string;


title:string;


badge:string;


tagline:string;


introduction:string;



category:string;


consultation:string;


mode:string;


businessSize:string;



about:string;



features:ServiceFeature[];



benefits:string[];

pricing:PricingPlan[];

process:string[];


documents:string[];



seoTitle:string;


seoDescription:string;


}




export const services:ServiceData[]=[



{


slug:"accounting",



title:"Professional Accounting Services",



badge:"Accounting Solutions",



tagline:
"Accurate financial management solutions for growing businesses",



introduction:
"Tasvihan provides professional accounting services that help businesses maintain accurate financial records, improve financial visibility, and make better financial decisions.",





category:"Business Support",



consultation:"Available",



mode:"Online & Offline",



businessSize:
"Startups, SMEs & Enterprises",





about:
`Accounting is the foundation of every successful business. Proper accounting helps organizations track income, expenses, profits, and overall financial performance.

Accurate financial records allow businesses to make better decisions, maintain transparency, and stay prepared for compliance requirements.

Tasvihan helps businesses manage their accounting needs through organized bookkeeping, financial reporting, transaction management, and professional accounting support. Our solutions are designed to help startups, SMEs, and growing enterprises maintain clear and reliable financial information.`,






features:[



{
title:"Bookkeeping Services",

description:
"Maintain accurate and organized daily financial transactions for your business.",

points:[

"Daily Transaction Entries",

"Ledger Maintenance",

"Account Organization"

]

},




{
title:"Bank Reconciliation",

description:
"Match your business records with bank statements to maintain financial accuracy.",

points:[

"Bank Statement Review",

"Transaction Matching",

"Error Identification"

]

},




{
title:"Financial Statements",

description:
"Prepare clear financial reports to understand your business performance.",

points:[

"Profit & Loss Statements",

"Balance Sheets",

"Financial Summaries"

]

},





{
title:"Accounts Payable Management",

description:
"Manage supplier payments and maintain proper payment records.",

points:[

"Invoice Tracking",

"Payment Records",

"Vendor Account Management"

]

},




{
title:"Accounts Receivable Management",

description:
"Track customer payments and improve cash flow management.",

points:[

"Customer Records",

"Outstanding Payment Tracking",

"Receivable Reports"

]

},




{
title:"Expense Management",

description:
"Monitor and organize business expenses effectively.",

points:[

"Expense Recording",

"Category Management",

"Cost Tracking"

]

},





{
title:"Monthly Reporting",

description:
"Receive regular financial reports for better business decisions.",

points:[

"Monthly Statements",

"Performance Review",

"Financial Insights"

]

},





{
title:"Tax Preparation Support",

description:
"Keep financial records ready for tax-related requirements.",

points:[

"Document Organization",

"Financial Data Preparation",

"Compliance Support"

]

},





{
title:"Financial Analysis",

description:
"Understand your business performance through detailed financial analysis.",

points:[

"Revenue Analysis",

"Expense Analysis",

"Business Insights"

]

},





{
title:"Accounting Consultation",

description:
"Get professional guidance for your accounting requirements.",

points:[

"Business Guidance",

"Process Improvement",

"Expert Support"

]

}


],






benefits:[


"Accurate Financial Records",


"Improved Business Decisions",


"Better Compliance Management",


"Reduced Administrative Work",


"Clear Financial Visibility",


"Professional Accounting Support"


],

pricing:[


{
name:"Basic Accounting",
price:"₹1,500/month",
description:"For small businesses needing organized accounting support.",
features:[
"Bookkeeping",
"Transaction Entries",
"Basic Reports"
]
},


{
name:"Business Accounting",
price:"₹3,500/month",
description:"Complete accounting support for growing businesses.",
features:[
"Bookkeeping",
"Bank Reconciliation",
"Financial Reports"
]
},


{
name:"Complete Accounting",
price:"₹7,500/month+",
description:"Full accounting management with professional guidance.",
features:[
"Complete Accounting Support",
"Monthly Reports",
"Business Consultation"
]
}


],






process:[


"Initial Consultation",


"Business Requirement Analysis",


"Document Collection",


"Accounting Processing",


"Quality Review",


"Service Completion"


],






documents:[


"PAN Card",


"Aadhaar Card",


"GST Certificate",


"Bank Statements",


"Purchase Bills",


"Previous Records"


],






seoTitle:
"Professional Accounting Services for Businesses | Tasvihan",



seoDescription:
"Tasvihan provides professional accounting services including bookkeeping, financial reporting, bank reconciliation, and business accounting support for startups, SMEs, and enterprises."



},{

slug:"gst",

title:"Professional GST Services",

badge:"GST Solutions",

tagline:
"Complete GST compliance and filing support for businesses",


introduction:
"Tasvihan provides reliable GST services to help businesses manage registrations, filings, compliance, and GST-related requirements with accuracy.",



category:"Tax & Compliance",


consultation:"Available",


mode:"Online & Offline",


businessSize:
"Startups, SMEs & Enterprises",



about:
`GST compliance is an important requirement for businesses operating in India. Proper GST management helps businesses avoid penalties, maintain accurate records, and ensure smooth financial operations.

Tasvihan provides complete GST support including registration assistance, return filing, documentation management, and compliance guidance.

Our experts help businesses handle GST requirements efficiently so they can focus on growth while maintaining proper compliance.`,




features:[


{
title:"GST Registration",

description:
"Get professional assistance with GST registration requirements.",

points:[

"Application Preparation",

"Document Verification",

"Registration Support"

]

},



{
title:"GST Return Filing",

description:
"Maintain timely and accurate GST return submissions.",

points:[

"Monthly Returns",

"Quarterly Returns",

"Filing Support"

]

},



{
title:"GST Documentation",

description:
"Organize GST-related documents and records properly.",

points:[

"Invoice Management",

"Record Maintenance",

"Document Review"

]

},



{
title:"GST Compliance",

description:
"Stay updated with GST rules and compliance requirements.",

points:[

"Compliance Checks",

"Requirement Tracking",

"Expert Guidance"

]

},



{
title:"Input Tax Credit",

description:
"Manage eligible input tax credit records effectively.",

points:[

"ITC Verification",

"Purchase Review",

"Credit Management"

]

},



{
title:"GST Advisory",

description:
"Receive professional guidance for GST-related decisions.",

points:[

"Business Consultation",

"GST Planning",

"Compliance Advice"

]

}



],




benefits:[


"Accurate GST Compliance",


"Reduced Compliance Risk",


"Timely GST Filing",


"Better Record Management",


"Expert Tax Guidance",


"Smooth Business Operations"


],

pricing:[

{
name:"Basic GST Support",
price:"₹1,500/month",
description:"GST filing and documentation support for small businesses.",
features:[
"GST Return Support",
"Basic Documentation",
"Compliance Guidance"
]
},


{
name:"Business GST Package",
price:"₹3,500/month",
description:"Complete GST management support for growing businesses.",
features:[
"GST Filing",
"Invoice Management",
"GST Reconciliation"
]
},


{
name:"Complete GST Solution",
price:"₹7,500/month+",
description:"Advanced GST compliance and professional advisory support.",
features:[
"Complete GST Management",
"Compliance Review",
"Business Consultation"
]
}

],



process:[


"Initial Consultation",


"Requirement Analysis",


"Document Collection",


"GST Processing",


"Verification",


"Completion"


],





documents:[


"PAN Card",


"Aadhaar Card",


"Business Registration Proof",


"Address Proof",


"Bank Details",


"Purchase & Sales Records"


],





seoTitle:
"Professional GST Services for Businesses | Tasvihan",



seoDescription:
"Tasvihan provides professional GST registration, GST filing, compliance support, and GST advisory services for startups, SMEs, and enterprises."

},
{

slug:"income-tax",

title:"Professional Income Tax Services",

badge:"Income Tax Solutions",

tagline:
"Reliable income tax planning and filing support for individuals and businesses",


introduction:
"Tasvihan provides professional income tax services to help businesses and individuals manage tax filing, documentation, and compliance requirements accurately.",



category:"Tax Services",


consultation:"Available",


mode:"Online & Offline",


businessSize:
"Individuals, Startups, SMEs & Enterprises",




about:
`Income tax management plays an important role in maintaining financial compliance and planning business growth.

Proper tax filing helps individuals and businesses avoid unnecessary risks, maintain accurate financial records, and understand their tax responsibilities.

Tasvihan provides complete income tax support including tax preparation, return filing assistance, documentation management, and professional tax guidance.`,




features:[



{
title:"Income Tax Return Filing",

description:
"Prepare and submit accurate income tax returns on time.",

points:[

"Tax Return Preparation",

"Income Calculation",

"Filing Assistance"

]

},



{
title:"Tax Planning",

description:
"Plan finances effectively to improve tax efficiency.",

points:[

"Tax Saving Guidance",

"Financial Planning",

"Tax Strategy Support"

]

},



{
title:"Tax Documentation",

description:
"Maintain proper records required for income tax purposes.",

points:[

"Document Collection",

"Record Verification",

"File Organization"

]

},



{
title:"Business Tax Support",

description:
"Support businesses with their income tax requirements.",

points:[

"Business Income Review",

"Expense Analysis",

"Tax Preparation"

]

},



{
title:"Tax Compliance",

description:
"Ensure timely completion of tax-related responsibilities.",

points:[

"Compliance Review",

"Requirement Tracking",

"Professional Guidance"

]

},



{
title:"Tax Consultation",

description:
"Get expert advice for income tax-related decisions.",

points:[

"Tax Queries",

"Financial Guidance",

"Personalized Support"

]

}



],




benefits:[


"Accurate Tax Filing",


"Better Tax Planning",


"Reduced Compliance Issues",


"Organized Financial Records",


"Professional Tax Support",


"Peace of Mind"



],


pricing:[

{
name:"Basic Tax Filing",
price:"₹1,500",
description:"Income tax filing support for individuals and small businesses.",
features:[
"Tax Return Preparation",
"Document Review",
"Filing Assistance"
]
},


{
name:"Tax Planning Package",
price:"₹3,500",
description:"Complete tax planning and documentation support.",
features:[
"Tax Planning",
"Financial Review",
"Tax Guidance"
]
},


{
name:"Business Tax Solution",
price:"₹7,500+",
description:"Professional tax support for businesses.",
features:[
"Business Tax Support",
"Compliance Assistance",
"Expert Consultation"
]
}

],


process:[


"Initial Consultation",


"Requirement Analysis",


"Document Collection",


"Tax Preparation",


"Review & Verification",


"Return Filing Completion"


],





documents:[


"PAN Card",


"Aadhaar Card",


"Income Documents",


"Bank Statements",


"Investment Proofs",


"Previous Tax Records"


],





seoTitle:
"Professional Income Tax Services | Tasvihan",



seoDescription:
"Tasvihan provides income tax filing, tax planning, documentation support, and professional tax consultation services for individuals and businesses."

},
{

slug:"company-registration",

title:"Company Registration Services",

badge:"Business Registration",

tagline:
"Complete company setup support for new and growing businesses",


introduction:
"Tasvihan helps entrepreneurs and businesses complete company registration processes with proper documentation and professional guidance.",



category:"Business Setup",

consultation:"Available",

mode:"Online & Offline",

businessSize:
"Startups, Entrepreneurs & SMEs",



about:
`Starting a business requires proper registration and documentation. A correctly registered business builds credibility and provides a strong foundation for future growth.

Tasvihan supports entrepreneurs with company registration procedures, documentation preparation, and compliance guidance.

Our experts simplify the registration process so business owners can focus on building their businesses.`,



features:[


{
title:"Private Limited Registration",

description:
"Complete support for private limited company registration.",

points:[
"Application Preparation",
"Document Support",
"Registration Assistance"
]

},


{
title:"LLP Registration",

description:
"Professional assistance for LLP formation.",

points:[
"Partner Documentation",
"Registration Process",
"Compliance Guidance"
]

},


{
title:"Startup Registration",

description:
"Support startups with proper business setup.",

points:[
"Business Structure Guidance",
"Documentation",
"Registration Support"
]

},


{
title:"Documentation Support",

description:
"Prepare and organize required registration documents.",

points:[
"Document Collection",
"Verification",
"Record Management"
]

},


{
title:"Business Consultation",

description:
"Get guidance before starting your business.",

points:[
"Business Structure",
"Registration Advice",
"Planning Support"
]

},


{
title:"Post Registration Support",

description:
"Continue receiving support after registration.",

points:[
"Compliance Guidance",
"Documentation Support",
"Business Assistance"
]

}

],



benefits:[

"Smooth Registration Process",

"Proper Documentation",

"Reduced Setup Complexity",

"Expert Business Guidance",

"Faster Processing",

"Professional Support"

],

pricing:[

{
name:"Startup Registration",
price:"₹3,999",
description:"Basic registration support for new businesses.",
features:[
"Registration Guidance",
"Document Support",
"Application Assistance"
]
},


{
name:"Business Setup Package",
price:"₹7,999",
description:"Complete company setup assistance.",
features:[
"Registration Support",
"Documentation",
"Compliance Guidance"
]
},


{
name:"Premium Business Setup",
price:"₹14,999+",
description:"Complete startup formation support.",
features:[
"Company Registration",
"Documentation",
"Post Registration Support"
]
}

],

process:[

"Business Consultation",

"Requirement Analysis",

"Document Collection",

"Application Processing",

"Verification",

"Registration Completion"

],



documents:[

"PAN Card",

"Aadhaar Card",

"Address Proof",

"Business Address Documents",

"Photographs",

"Partner Details"

],



seoTitle:
"Company Registration Services | Tasvihan",


seoDescription:
"Tasvihan provides professional company registration support including private limited registration, LLP registration, documentation, and business setup guidance."

},
{

slug:"compliance",

title:"Business Compliance Services",

badge:"Compliance Solutions",

tagline:
"Stay compliant with professional business compliance support",


introduction:
"Tasvihan helps businesses manage regulatory requirements, documentation, and compliance activities efficiently.",


category:"Compliance Support",

consultation:"Available",

mode:"Online & Offline",

businessSize:
"Startups, SMEs & Enterprises",



about:
`Business compliance ensures organizations follow required legal and regulatory responsibilities.

Managing compliance properly reduces risks, avoids penalties, and improves business credibility.

Tasvihan provides structured compliance support with documentation management, reporting assistance, and professional guidance.`,



features:[


{
title:"Annual Compliance",

description:
"Manage yearly compliance requirements effectively.",

points:[
"Annual Filings",
"Compliance Tracking",
"Record Maintenance"
]

},


{
title:"Document Management",

description:
"Maintain organized compliance documents.",

points:[
"Document Storage",
"Verification",
"Record Updates"
]

},


{
title:"Regulatory Support",

description:
"Get assistance with compliance requirements.",

points:[
"Requirement Review",
"Process Support",
"Guidance"
]

},


{
title:"Business Record Maintenance",

description:
"Keep important business records organized.",

points:[
"Record Management",
"Data Organization",
"Documentation"
]

}

],



benefits:[

"Better Compliance Control",

"Reduced Legal Risks",

"Organized Documentation",

"Timely Updates",

"Business Reliability",

"Expert Support"

],

pricing:[

{
name:"Basic Compliance",
price:"₹2,000/month",
description:"Compliance support for small businesses.",
features:[
"Document Management",
"Basic Compliance Tracking",
"Record Support"
]
},


{
name:"Business Compliance",
price:"₹5,000/month",
description:"Regular compliance management support.",
features:[
"Annual Compliance",
"Documentation",
"Reporting Support"
]
},


{
name:"Complete Compliance",
price:"₹10,000/month+",
description:"Complete compliance handling for businesses.",
features:[
"Full Compliance Management",
"Regular Updates",
"Expert Support"
]
}

],

process:[

"Consultation",

"Requirement Analysis",

"Document Review",

"Compliance Processing",

"Final Verification",

"Completion"

],



documents:[

"Company Documents",

"Registration Certificates",

"Financial Records",

"Previous Compliance Records",

"Business Details"

],



seoTitle:
"Business Compliance Services | Tasvihan",


seoDescription:
"Tasvihan provides professional business compliance services including documentation, regulatory support, and compliance management."

},{

slug:"business-advisory",

title:"Business Advisory Services",

badge:"Business Consulting",

tagline:
"Strategic guidance to help businesses grow with confidence",


introduction:
"Tasvihan provides business advisory services to help organizations improve operations, planning, and decision-making.",



category:"Business Consulting",

consultation:"Available",

mode:"Online & Offline",

businessSize:
"Startups, SMEs & Enterprises",



about:
`Growing businesses need proper planning, strategy, and expert guidance to overcome challenges.

Tasvihan provides business advisory support focused on improving operations, financial decisions, and long-term growth planning.

Our experts work with businesses to identify opportunities and create practical solutions.`,



features:[


{
title:"Business Planning",

description:
"Create structured plans for business growth.",

points:[
"Goal Setting",
"Growth Planning",
"Strategy Development"
]

},


{
title:"Financial Advisory",

description:
"Improve financial decision-making.",

points:[
"Financial Review",
"Cost Analysis",
"Planning Support"
]

},


{
title:"Growth Strategy",

description:
"Develop strategies for sustainable growth.",

points:[
"Market Understanding",
"Business Improvement",
"Opportunity Analysis"
]

},


{
title:"Process Improvement",

description:
"Improve business efficiency and workflow.",

points:[
"Process Review",
"Optimization",
"Efficiency Planning"
]

}

],



benefits:[

"Better Business Decisions",

"Strategic Planning",

"Improved Efficiency",

"Growth Opportunities",

"Expert Guidance",

"Long-Term Support"

],

pricing:[

{
name:"Business Consultation",
price:"₹2,500/session",
description:"Professional consultation for business decisions.",
features:[
"Business Discussion",
"Problem Analysis",
"Expert Advice"
]
},


{
name:"Growth Planning Package",
price:"₹7,500",
description:"Strategic planning support for businesses.",
features:[
"Business Planning",
"Growth Strategy",
"Process Review"
]
},


{
name:"Premium Advisory",
price:"₹15,000+",
description:"Complete business improvement guidance.",
features:[
"Strategy Development",
"Financial Advisory",
"Growth Support"
]
}

],



process:[

"Business Discussion",

"Requirement Analysis",

"Current Assessment",

"Strategy Planning",

"Review",

"Implementation Support"

],



documents:[

"Business Profile",

"Financial Records",

"Business Plans",

"Operational Details"

],



seoTitle:
"Business Advisory Services | Tasvihan",


seoDescription:
"Tasvihan offers professional business advisory services including planning, strategy, financial guidance, and growth consulting."

}

];