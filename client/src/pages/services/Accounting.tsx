import { Link } from "react-router-dom";
import { Calculator, CheckCircle } from "lucide-react";


const Accounting = () => {

  const services = [
    "Bookkeeping support",
    "Financial record management",
    "Expense tracking assistance",
    "Account organization",
    "Basic financial reporting support"
  ];


  return (

    <>

      <section className="pt-36 pb-20 bg-gradient-to-b from-blue-50 to-white">

        <div className="container-custom">

          <p className="text-blue-700 font-semibold">
            Accounting Services
          </p>

          <h1 className="mt-4 text-5xl font-bold text-slate-900">
            Accounting Support For Growing Businesses
          </h1>


          <p className="mt-8 max-w-3xl text-lg text-slate-600 leading-8">

            Tasvihan Business Solutions provides accounting support
            to help businesses maintain organized financial records
            and understand their business operations better.

          </p>


        </div>

      </section>




      <section className="py-24">

        <div className="container-custom grid lg:grid-cols-2 gap-12">


          <div>

            <div className="h-16 w-16 rounded-2xl bg-blue-100 flex items-center justify-center">

              <Calculator className="text-blue-700" size={35}/>

            </div>


            <h2 className="mt-8 text-3xl font-bold text-slate-900">

              What We Support

            </h2>


            <div className="mt-8 space-y-5">

              {
                services.map((item)=>(
                  <div
                    key={item}
                    className="flex gap-3"
                  >

                    <CheckCircle
                      className="text-blue-700"
                    />

                    <span className="text-slate-600">
                      {item}
                    </span>

                  </div>
                ))
              }

            </div>

          </div>



          <div className="card p-10">

            <h3 className="text-2xl font-bold text-slate-900">

              Who Can Benefit?

            </h3>


            <p className="mt-5 text-slate-600 leading-7">

              Our accounting support is suitable for startups,
              small businesses, service providers and growing
              organizations that need better financial management.

            </p>


            <Link
              to="/contact"
              className="btn-primary inline-block mt-8"
            >
              Get Consultation
            </Link>


          </div>


        </div>

      </section>


    </>

  );

};


export default Accounting;