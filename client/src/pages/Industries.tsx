import { Link } from "react-router-dom";
import {
  Rocket,
  ShoppingBag,
  Factory,
  HeartPulse,
  GraduationCap,
  Briefcase
} from "lucide-react";


const Industries = () => {


  const industries = [

    {
      title: "Startups",
      icon: Rocket,
      description:
        "New businesses need proper financial structure from the beginning. We support startups with accounting, registration guidance, compliance assistance and business documentation.",
      points:[
        "Business setup guidance",
        "Accounting support",
        "GST and compliance assistance"
      ]
    },


    {
      title: "Retail & E-Commerce",
      icon: ShoppingBag,
      description:
        "Retail and online businesses require organized records and proper financial management. We provide support for maintaining business operations smoothly.",
      points:[
        "GST support",
        "Sales record management",
        "Financial documentation"
      ]
    },


    {
      title: "Manufacturing",
      icon: Factory,
      description:
        "Manufacturing businesses require structured records and compliance processes. We help businesses manage their financial documentation requirements.",
      points:[
        "Accounting assistance",
        "Compliance support",
        "Business documentation"
      ]
    },


    {
      title: "Healthcare",
      icon: HeartPulse,
      description:
        "Healthcare organizations need reliable financial management and documentation processes. We provide support based on business requirements.",
      points:[
        "Financial record support",
        "Tax documentation",
        "Compliance guidance"
      ]
    },


    {
      title: "Education",
      icon: GraduationCap,
      description:
        "Educational institutions require organized accounting and operational records. We provide business support services suitable for educational organizations.",
      points:[
        "Accounting support",
        "Payroll documentation",
        "Compliance assistance"
      ]
    },


    {
      title: "Professional Firms",
      icon: Briefcase,
      description:
        "Consultants and professional service providers can benefit from structured accounting and business management support.",
      points:[
        "Financial organization",
        "Business documentation",
        "Advisory support"
      ]
    }

  ];



  return (

    <>


      {/* Hero */}

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">

        <div className="container-custom">


          <p className="text-blue-700 font-semibold">
            Industries We Support
          </p>


          <h1 className="mt-4 text-5xl font-bold text-slate-900 leading-tight">

            Business Solutions Designed For Different Industries

          </h1>


          <p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

            Every business has different financial and compliance
            requirements. Tasvihan provides practical support
            based on the needs of startups, small businesses
            and growing organizations.

          </p>


        </div>

      </section>





      {/* Industries */}


      <section className="py-24">


        <div className="container-custom">


          <div className="space-y-10">


          {
            industries.map((industry,index)=>{


              const Icon = industry.icon;


              return (

                <div
                  key={industry.title}
                  className={`grid lg:grid-cols-2 gap-12 items-center rounded-3xl p-10 border border-slate-100 ${
                    index%2!==0 ? "bg-slate-50" : "bg-white"
                  }`}
                >



                  <div>


                    <div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                      <Icon
                        size={35}
                        className="text-blue-700"
                      />

                    </div>



                    <h2 className="mt-6 text-3xl font-bold text-slate-900">

                      {industry.title}

                    </h2>



                    <p className="mt-5 text-slate-600 leading-8">

                      {industry.description}

                    </p>


                  </div>





                  <div>


                    <h3 className="text-xl font-bold text-slate-900">

                      Support Includes

                    </h3>


                    <ul className="mt-5 space-y-4">


                    {
                      industry.points.map((point)=>(

                        <li
                          key={point}
                          className="flex gap-3 text-slate-600"
                        >

                          <span className="text-blue-700 font-bold">
                            ✓
                          </span>

                          {point}

                        </li>

                      ))
                    }


                    </ul>


                  </div>



                </div>

              );


            })
          }


          </div>


        </div>


      </section>





      {/* CTA */}

      <section className="pb-24">


        <div className="container-custom">


          <div className="rounded-3xl bg-blue-700 p-12 text-center">


            <h2 className="text-4xl font-bold text-white">

              Need Business Support?

            </h2>


            <p className="mt-5 text-blue-100 text-lg">

              Discuss your requirements with Tasvihan
              and find suitable solutions for your business.

            </p>


            <Link
              to="/contact"
              className="inline-block mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700"
            >

              Contact Us

            </Link>


          </div>


        </div>


      </section>



    </>

  );

};


export default Industries;