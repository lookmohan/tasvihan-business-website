import {
  Phone,
  Mail,
  MapPin,
  Clock
} from "lucide-react";


const Contact = () => {


  const contactDetails = [

    {
      icon: Phone,
      title:"Phone",
      value:"+91 98765 43210"
    },

    {
      icon: Mail,
      title:"Email",
      value:"info@tasvihan.com"
    },

    {
      icon: MapPin,
      title:"Address",
      value:"Chennai, Tamil Nadu, India"
    },

    {
      icon: Clock,
      title:"Working Hours",
      value:"Mon - Sat : 9:30 AM - 6:30 PM"
    }

  ];



  return (

    <>


      {/* Hero */}

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">


        <div className="container-custom">


          <p className="text-blue-700 font-semibold">
            Contact Us
          </p>


          <h1 className="mt-4 text-5xl font-bold text-slate-900">

            Let's Grow Your Business Together

          </h1>


          <p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

            Reach out to Tasvihan Business Solutions for
            accounting, taxation, registration and business
            support services.

          </p>


        </div>


      </section>






      {/* Contact Section */}

      <section className="py-24">


        <div className="container-custom">


          <div className="grid lg:grid-cols-2 gap-12">





            {/* Details */}

            <div>


              <h2 className="text-3xl font-bold text-slate-900">

                Get In Touch

              </h2>



              <p className="mt-5 text-slate-600 leading-7">

                Share your business requirements with us.
                Our team will understand your needs and
                guide you with suitable solutions.

              </p>




              <div className="mt-10 space-y-6">


              {
                contactDetails.map((item)=>{


                  const Icon = item.icon;


                  return (

                    <div
                      key={item.title}
                      className="flex gap-5 items-center"
                    >

                      <div className="h-14 w-14 rounded-xl bg-blue-100 flex items-center justify-center">


                        <Icon
                          className="text-blue-700"
                        />


                      </div>



                      <div>

                        <h3 className="font-semibold text-slate-900">

                          {item.title}

                        </h3>


                        <p className="text-slate-600">

                          {item.value}

                        </p>


                      </div>


                    </div>

                  );


                })
              }


              </div>


            </div>







            {/* Form */}


            <div className="card p-10 border border-slate-100">


              <h2 className="text-3xl font-bold text-slate-900">

                Send Us A Message

              </h2>



              <form className="mt-8 space-y-5">


                <input
                  type="text"
                  placeholder="Full Name"
                  className="rounded-xl p-4"
                />



                <input
                  type="email"
                  placeholder="Email Address"
                  className="rounded-xl p-4"
                />



                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="rounded-xl p-4"
                />



                <select
                  className="rounded-xl p-4"
                >

                  <option>
                    Select Service
                  </option>

                  <option>
                    Accounting Services
                  </option>

                  <option>
                    GST Services
                  </option>

                  <option>
                    Income Tax Services
                  </option>

                  <option>
                    Business Registration
                  </option>

                  <option>
                    Compliance Services
                  </option>

                  <option>
                    Business Advisory
                  </option>


                </select>





                <textarea
                  rows={5}
                  placeholder="Your Message"
                  className="rounded-xl p-4"
                />





                <button
                  type="submit"
                  className="btn-primary w-full"
                >

                  Send Message

                </button>


              </form>


            </div>



          </div>


        </div>


      </section>





      {/* CTA */}


      <section className="pb-24">


        <div className="container-custom">


          <div className="rounded-3xl bg-blue-700 p-12 text-center">


            <h2 className="text-4xl font-bold text-white">

              Ready To Build A Stronger Business?

            </h2>


            <p className="mt-5 text-blue-100 text-lg">

              Get guidance for accounting, taxation,
              compliance and business requirements.

            </p>


          </div>


        </div>


      </section>



    </>

  );

};


export default Contact;