const Onboarding = () => {

  const steps = [
    {
      number: "01",
      title: "Free Consultation",
      description:
        "Schedule a consultation with our experts to understand your business requirements and choose the right service."
    },
    {
      number: "02",
      title: "Document Collection",
      description:
        "Share the required documents securely through email or our online portal for quick processing."
    },
    {
      number: "03",
      title: "Processing & Verification",
      description:
        "Our professionals verify every document, prepare filings, and ensure complete legal compliance."
    },
    {
      number: "04",
      title: "Delivery & Ongoing Support",
      description:
        "Receive your completed registrations, filings, and reports along with continuous expert support."
    }
  ];


  return (

    <section className="py-24 bg-white">

      <div className="container-custom">


        <div className="max-w-3xl mx-auto text-center">

          <h2 className="section-title">
            Simple Process
          </h2>


          <h3 className="mt-4 text-3xl font-bold text-slate-900">
            Seamless Client Onboarding
          </h3>


          <p className="section-description">
            Getting started with Tasvihan is quick and hassle-free.
            We guide you through every step from consultation to
            successful completion.
          </p>


        </div>



        <div className="relative mt-16">


          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">


            {
              steps.map((step)=>(

                <div
                  key={step.number}
                  className="relative card p-8 border border-slate-100"
                >


                  <div className="flex items-center justify-between mb-6">

                    <span className="text-5xl font-bold text-blue-100">

                      {step.number}

                    </span>


                    <div className="h-12 w-12 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold">

                      {step.number}

                    </div>


                  </div>



                  <h3 className="text-xl font-bold text-slate-900">

                    {step.title}

                  </h3>



                  <p className="mt-4 text-slate-600 leading-7">

                    {step.description}

                  </p>


                </div>

              ))
            }


          </div>


        </div>


      </div>


    </section>

  );

};


export default Onboarding;