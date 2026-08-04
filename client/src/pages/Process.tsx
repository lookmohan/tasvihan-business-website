import { Link } from "react-router-dom";
import {
  MessageCircle,
  FileCheck,
  Settings,
  CheckCircle
} from "lucide-react";


const Process = () => {


  const steps = [

    {
      number:"01",
      title:"Initial Consultation",
      icon:MessageCircle,
      description:
        "We understand your business requirements, challenges and the type of support you need."
    },


    {
      number:"02",
      title:"Document Collection",
      icon:FileCheck,
      description:
        "Required information and documents are collected to begin the service process smoothly."
    },


    {
      number:"03",
      title:"Processing & Review",
      icon:Settings,
      description:
        "The required work is processed carefully with proper review and necessary compliance checks."
    },


    {
      number:"04",
      title:"Completion & Support",
      icon:CheckCircle,
      description:
        "After completion, we provide guidance and support for the next steps based on your requirements."
    }

  ];



  return (

    <>


      {/* Hero */}

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">


        <div className="container-custom">


          <p className="text-blue-700 font-semibold">
            Our Process
          </p>


          <h1 className="mt-4 text-5xl font-bold text-slate-900 leading-tight">

            A Simple And Transparent Approach To Business Support

          </h1>


          <p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

            We follow a structured process to understand your
            requirements, organize necessary information and
            provide suitable business support solutions.

          </p>


        </div>


      </section>






      {/* Steps */}

      <section className="py-24">


        <div className="container-custom">


          <div className="grid md:grid-cols-2 gap-8">


          {
            steps.map((step)=>{


              const Icon = step.icon;


              return (

                <div
                  key={step.number}
                  className="card p-10 border border-slate-100"
                >


                  <div className="flex items-center justify-between">


                    <div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center">


                      <Icon
                        size={32}
                        className="text-blue-700"
                      />


                    </div>



                    <span className="text-5xl font-bold text-slate-100">

                      {step.number}

                    </span>


                  </div>




                  <h2 className="mt-8 text-2xl font-bold text-slate-900">

                    {step.title}

                  </h2>




                  <p className="mt-4 text-slate-600 leading-7">

                    {step.description}

                  </p>


                </div>

              );


            })
          }


          </div>


        </div>


      </section>






      {/* Why Process */}

      <section className="py-20 bg-slate-50">


        <div className="container-custom">


          <div className="max-w-3xl">


            <h2 className="text-4xl font-bold text-slate-900">

              Why Our Process Works

            </h2>


            <p className="mt-6 text-slate-600 leading-8">

              A clear process helps businesses understand every
              stage of the service journey. We focus on proper
              communication, organized documentation and
              practical solutions.

            </p>



            <div className="mt-8 space-y-4">


              <div className="flex gap-3">

                <CheckCircle className="text-blue-700"/>

                <span className="text-slate-600">
                  Clear communication throughout the process
                </span>

              </div>



              <div className="flex gap-3">

                <CheckCircle className="text-blue-700"/>

                <span className="text-slate-600">
                  Organized handling of requirements
                </span>

              </div>



              <div className="flex gap-3">

                <CheckCircle className="text-blue-700"/>

                <span className="text-slate-600">
                  Focus on accuracy and timely completion
                </span>

              </div>


            </div>


          </div>


        </div>


      </section>







      {/* CTA */}

      <section className="py-20">


        <div className="container-custom">


          <div className="rounded-3xl bg-blue-700 p-12 text-center">


            <h2 className="text-4xl font-bold text-white">

              Ready To Start Your Business Journey?

            </h2>


            <p className="mt-5 text-blue-100 text-lg">

              Talk with Tasvihan and understand how we can
              support your business requirements.

            </p>



            <Link
              to="/contact"
              className="inline-block mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700"
            >

              Book Consultation

            </Link>


          </div>


        </div>


      </section>



    </>

  );

};


export default Process;