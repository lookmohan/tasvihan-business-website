import { Link } from "react-router-dom";
import {
  Calculator,
  FileText,
  Receipt,
  Building2,
  ShieldCheck,
  BriefcaseBusiness
} from "lucide-react";


const Services = () => {


  const services = [

    {
      title: "Accounting Services",
      description:
        "Organized accounting support to help businesses maintain proper financial records and manage daily accounting requirements.",
      icon: Calculator,
      link: "/services/accounting"
    },

    {
      title: "GST Services",
      description:
        "Support for GST registration, filing requirements, documentation and compliance-related processes.",
      icon: Receipt,
      link: "/services/gst"
    },

    {
      title: "Income Tax Services",
      description:
        "Assistance with income tax documentation, filing support and understanding tax-related requirements.",
      icon: FileText,
      link: "/services/income-tax"
    },

    {
      title: "Business Registration",
      description:
        "Guidance and support for entrepreneurs starting a new business and completing registration processes.",
      icon: Building2,
      link: "/services/company-registration"
    },

    {
      title: "Compliance Services",
      description:
        "Support to help businesses maintain required documentation and compliance processes.",
      icon: ShieldCheck,
      link: "/services/compliance"
    },

    {
      title: "Business Advisory",
      description:
        "Practical business guidance to help entrepreneurs understand processes and improve decision making.",
      icon: BriefcaseBusiness,
      link: "/services/business-advisory"
    }

  ];



  return (

    <>


      {/* Hero */}

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">

        <div className="container-custom">


          <div className="max-w-4xl">


            <p className="text-blue-700 font-semibold">
              Our Services
            </p>


            <h1 className="mt-4 text-5xl font-bold text-slate-900 leading-tight">

              Tailored Business Services For Growing Businesses

            </h1>


            <p className="mt-8 text-lg text-slate-600 leading-8">

              Tasvihan Business Solutions provides accounting,
              taxation, registration and compliance support
              designed for startups, small businesses and
              growing enterprises.

            </p>


          </div>


        </div>


      </section>





      {/* Services List */}

      <section className="py-24">


        <div className="container-custom">


          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">


            {
              services.map((service)=>{


                const Icon = service.icon;


                return (

                  <div
                    key={service.title}
                    className="card p-8 border border-slate-100"
                  >


                    <div className="h-14 w-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                      <Icon
                        size={28}
                        className="text-blue-700"
                      />

                    </div>



                    <h2 className="mt-6 text-2xl font-bold text-slate-900">

                      {service.title}

                    </h2>



                    <p className="mt-4 text-slate-600 leading-7">

                      {service.description}

                    </p>




                    <Link
                      to={service.link}
                      className="inline-block mt-6 text-blue-700 font-semibold hover:text-blue-900"
                    >

                      Explore Service →

                    </Link>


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

              Need Help Choosing The Right Service?

            </h2>


            <p className="mt-5 text-blue-100 text-lg">

              Contact us and we will understand your requirements
              and guide you with suitable solutions.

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


export default Services;