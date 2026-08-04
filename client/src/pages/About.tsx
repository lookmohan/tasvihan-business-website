import { Target, Eye, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import SEO from "../components/common/SEO";


const About = () => {

  return (

    <>

      <SEO
        title="About Tasvihan Business Solutions | Business Consulting Chennai"
        description="Learn about Tasvihan Business Solutions, providing accounting, taxation, GST, registration and compliance support for startups and growing businesses."
      />


      {/* Hero Section */}

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">

        <div className="container-custom">

          <div className="max-w-4xl">

            <p className="text-blue-700 font-semibold mb-4">
              About Tasvihan
            </p>


            <h1 className="text-5xl font-bold text-slate-900 leading-tight">

              Simplifying Accounting, Taxation and Business Compliance
              for Growing Businesses

            </h1>


            <p className="mt-8 text-lg text-slate-600 leading-8">

              Tasvihan Business Solutions helps startups, small businesses,
              and growing enterprises manage their accounting, taxation,
              registration, and compliance requirements with simple and
              practical solutions.

            </p>


          </div>

        </div>

      </section>





      {/* About Content */}

      <section className="py-24 bg-white">

        <div className="container-custom">


          <div className="grid lg:grid-cols-2 gap-16 items-center">


            <div>


              <h2 className="text-4xl font-bold text-slate-900">

                Helping Businesses Manage Their Financial Needs

              </h2>


              <p className="mt-6 text-slate-600 leading-8">

                Managing financial records, tax requirements, and business
                compliance can be challenging for entrepreneurs. Tasvihan
                provides support that helps business owners handle these
                essential processes efficiently.

              </p>



              <p className="mt-5 text-slate-600 leading-8">

                Our focus is to provide clear guidance, organized processes,
                and dependable support based on each business requirement.

              </p>


            </div>





            <div className="rounded-3xl bg-slate-50 p-10 border border-slate-100">


              <h3 className="text-2xl font-bold text-slate-900">

                Our Approach

              </h3>



              <ul className="mt-6 space-y-5">


                <li className="flex gap-3">

                  <ShieldCheck className="text-blue-700"/>

                  <span className="text-slate-600">

                    Transparent and structured business support

                  </span>

                </li>



                <li className="flex gap-3">

                  <ShieldCheck className="text-blue-700"/>

                  <span className="text-slate-600">

                    Simple solutions for complex compliance needs

                  </span>

                </li>




                <li className="flex gap-3">

                  <ShieldCheck className="text-blue-700"/>

                  <span className="text-slate-600">

                    Focus on accuracy and timely assistance

                  </span>

                </li>


              </ul>


            </div>


          </div>


        </div>

      </section>






      {/* Mission Vision Values */}

      <section className="py-24 bg-slate-50">


        <div className="container-custom">


          <div className="grid md:grid-cols-3 gap-8">



            {/* Mission */}

            <div className="card p-8">


              <Target
                className="text-blue-700"
                size={40}
              />


              <h3 className="mt-6 text-2xl font-bold text-slate-900">

                Mission

              </h3>



              <p className="mt-4 text-slate-600 leading-7">

                To provide accessible and reliable accounting,
                taxation, and business support services for
                startups and growing businesses.

              </p>


            </div>





            {/* Vision */}

            <div className="card p-8">


              <Eye
                className="text-blue-700"
                size={40}
              />



              <h3 className="mt-6 text-2xl font-bold text-slate-900">

                Vision

              </h3>



              <p className="mt-4 text-slate-600 leading-7">

                To become a dependable business support partner
                helping entrepreneurs manage their financial
                and compliance responsibilities.

              </p>


            </div>





            {/* Values */}

            <div className="card p-8">


              <ShieldCheck
                className="text-blue-700"
                size={40}
              />



              <h3 className="mt-6 text-2xl font-bold text-slate-900">

                Values

              </h3>



              <p className="mt-4 text-slate-600 leading-7">

                Integrity, transparency, responsibility, and
                commitment towards providing quality support.

              </p>


            </div>



          </div>


        </div>


      </section>






      {/* CTA */}

      <section className="py-20">


        <div className="container-custom">


          <div className="rounded-3xl bg-blue-700 p-12 text-center">


            <h2 className="text-4xl font-bold text-white">

              Need Support For Your Business?

            </h2>



            <p className="mt-5 text-blue-100 text-lg">

              Connect with Tasvihan Business Solutions for
              accounting, taxation, and compliance assistance.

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


export default About;