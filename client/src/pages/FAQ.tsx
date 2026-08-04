import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";


const FAQ = () => {


  const [active, setActive] = useState<number | null>(null);



  const faqs = [

    {
      question:
      "What services does Tasvihan Business Solutions provide?",

      answer:
      "Tasvihan provides accounting support, GST services, income tax assistance, business registration guidance, compliance support and business advisory services for startups and growing businesses."
    },


    {
      question:
      "Who can use Tasvihan services?",

      answer:
      "Our services are suitable for startups, small businesses, entrepreneurs and growing organizations that need support with accounting, taxation and business processes."
    },


    {
      question:
      "Do you provide online consultation?",

      answer:
      "Yes, we provide consultation support based on business requirements through online communication channels."
    },


    {
      question:
      "What documents are required for business services?",

      answer:
      "Required documents depend on the service selected. After understanding your requirement, we will guide you with the necessary information and documentation."
    },


    {
      question:
      "How can I get started with Tasvihan?",

      answer:
      "You can contact us through phone, email or the contact form. Our team will understand your requirement and guide you through the next steps."
    },


    {
      question:
      "Does Tasvihan support new startups?",

      answer:
      "Yes, we focus on helping startups and small businesses understand accounting, compliance and business support requirements."
    }


  ];



  return (

    <>


      {/* Hero */}

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">


        <div className="container-custom">


          <p className="text-blue-700 font-semibold">
            Frequently Asked Questions
          </p>


          <h1 className="mt-4 text-5xl font-bold text-slate-900">

            Everything You Need To Know About Our Services

          </h1>


          <p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

            Find answers to common questions about
            accounting, taxation, compliance and business
            support services provided by Tasvihan.

          </p>


        </div>


      </section>







      {/* FAQ */}

      <section className="py-24">


        <div className="container-custom max-w-4xl">


          <div className="space-y-5">


          {
            faqs.map((faq,index)=>(


              <div
                key={index}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >



                <button
                  onClick={()=>setActive(
                    active===index ? null : index
                  )}
                  className="w-full flex items-center justify-between p-6 text-left"
                >


                  <span className="font-semibold text-lg text-slate-900">

                    {faq.question}

                  </span>



                  {
                    active===index
                    ?
                    <Minus className="text-blue-700"/>
                    :
                    <Plus className="text-blue-700"/>
                  }


                </button>




                {
                  active===index && (

                    <div className="px-6 pb-6 text-slate-600 leading-7">

                      {faq.answer}

                    </div>

                  )
                }


              </div>


            ))
          }


          </div>


        </div>


      </section>






      {/* CTA */}


      <section className="pb-24">


        <div className="container-custom">


          <div className="rounded-3xl bg-blue-700 p-12 text-center">


            <h2 className="text-4xl font-bold text-white">

              Still Have Questions?

            </h2>


            <p className="mt-5 text-blue-100 text-lg">

              Contact Tasvihan and discuss your business
              requirements with us.

            </p>


            <Link
              to="/contact"
              className="inline-block mt-8 bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold"
            >

              Contact Us

            </Link>


          </div>


        </div>


      </section>



    </>

  );

};


export default FAQ;