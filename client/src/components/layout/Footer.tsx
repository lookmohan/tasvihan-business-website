import { Link } from "react-router-dom";


const Footer = () => {


  return (

    <footer className="bg-slate-900 text-white">


      <div className="container-custom py-16">


        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">



          {/* Brand */}

          <div>


            <Link
              to="/"
              className="text-2xl font-bold text-white"
            >

              Tasvihan

              <span className="block text-sm text-slate-400 font-medium">
                Business Solutions
              </span>

            </Link>


            <p className="mt-5 text-slate-400 leading-7">

              Professional accounting, taxation,
              registration and business support
              services for startups and growing
              businesses.

            </p>


          </div>





          {/* Services */}

          <div>


            <h3 className="text-lg font-semibold">
              Services
            </h3>


            <ul className="mt-5 space-y-3 text-slate-400">


              <li>
                <Link to="/services/accounting">
                  Accounting
                </Link>
              </li>


              <li>
                <Link to="/services/gst">
                  GST Services
                </Link>
              </li>


              <li>
                <Link to="/services/income-tax">
                  Income Tax
                </Link>
              </li>


              <li>
                <Link to="/services/company-registration">
                  Company Registration
                </Link>
              </li>


              <li>
                <Link to="/services/compliance">
                  Compliance
                </Link>
              </li>


            </ul>


          </div>





          {/* Company */}

          <div>


            <h3 className="text-lg font-semibold">
              Company
            </h3>


            <ul className="mt-5 space-y-3 text-slate-400">


              <li>
                <Link to="/about">
                  About Us
                </Link>
              </li>


              <li>
                <Link to="/industries">
                  Industries
                </Link>
              </li>


              <li>
                <Link to="/process">
                  Our Process
                </Link>
              </li>


              <li>
                <Link to="/faq">
                  FAQ
                </Link>
              </li>


              <li>
                <Link to="/contact">
                  Contact
                </Link>
              </li>


            </ul>


          </div>





          {/* Contact */}

          <div>


            <h3 className="text-lg font-semibold">
              Contact
            </h3>


            <div className="mt-5 space-y-3 text-slate-400">


              <p>
                +91 98765 43210
              </p>


              <p>
                info@tasvihan.com
              </p>


              <p>
                Chennai, Tamil Nadu, India
              </p>


            </div>


          </div>


        </div>


      </div>





      <div className="border-t border-slate-800">


        <div className="container-custom py-6 flex flex-col md:flex-row justify-between gap-4">


          <p className="text-slate-400 text-sm">

            © 2026 Tasvihan Business Solutions.
            All Rights Reserved.

          </p>



          <div className="flex gap-5 text-sm text-slate-400">


            <Link to="#">
              Privacy Policy
            </Link>


            <Link to="#">
              Terms & Conditions
            </Link>


          </div>


        </div>


      </div>



    </footer>

  );

};


export default Footer;