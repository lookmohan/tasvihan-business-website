import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-bold">
                Tasvihan
              </h2>

              <p className="mt-1 text-sm font-medium text-amber-400">
                Business Solutions
              </p>
            </Link>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              Professional accounting, taxation,
              registration and compliance support for
              startups, entrepreneurs and growing
              businesses.
            </p>

            <Link
              to="/contact"
              className="
                mt-7
                inline-flex
                items-center
                gap-2
                rounded-xl
                bg-amber-500
                px-5
                py-3
                text-sm
                font-semibold
                text-white
                transition
                hover:bg-amber-600
              "
            >
              Get Consultation
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold">
              Services
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-slate-400">
              <li>
                <Link
                  to="/services/accounting"
                  className="transition hover:text-amber-400"
                >
                  Accounting Services
                </Link>
              </li>

              <li>
                <Link
                  to="/services/gst"
                  className="transition hover:text-amber-400"
                >
                  GST Services
                </Link>
              </li>

              <li>
                <Link
                  to="/services/income-tax"
                  className="transition hover:text-amber-400"
                >
                  Income Tax
                </Link>
              </li>

              <li>
                <Link
                  to="/services/company-registration"
                  className="transition hover:text-amber-400"
                >
                  Company Registration
                </Link>
              </li>

              <li>
                <Link
                  to="/services/compliance"
                  className="transition hover:text-amber-400"
                >
                  Compliance
                </Link>
              </li>

              <li>
                <Link
                  to="/services/business-advisory"
                  className="transition hover:text-amber-400"
                >
                  Business Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold">
              Company
            </h3>

            <ul className="mt-6 space-y-4 text-sm text-slate-400">
              <li>
                <Link
                  to="/about"
                  className="transition hover:text-amber-400"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/industries"
                  className="transition hover:text-amber-400"
                >
                  Industries
                </Link>
              </li>

              <li>
                <Link
                  to="/process"
                  className="transition hover:text-amber-400"
                >
                  Our Process
                </Link>
              </li>

              <li>
                <Link
                  to="/faq"
                  className="transition hover:text-amber-400"
                >
                  FAQ
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-amber-400"
                >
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

            <div className="mt-6 space-y-5 text-sm">
              <a
                href="tel:+919876543210"
                className="flex items-start gap-3 text-slate-400 transition hover:text-amber-400"
              >
                <Phone
                  size={18}
                  className="mt-1 text-amber-400"
                />

                <span>
                  +91 98765 43210
                </span>
              </a>

              <a
                href="mailto:info@tasvihan.com"
                className="flex items-start gap-3 text-slate-400 transition hover:text-amber-400"
              >
                <Mail
                  size={18}
                  className="mt-1 text-amber-400"
                />

                <span>
                  info@tasvihan.com
                </span>
              </a>

              <a
                href="https://maps.google.com/?q=Tavish+Academy+Chennai"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 text-slate-400 transition hover:text-amber-400"
              >
                <MapPin
                  size={18}
                  className="mt-1 text-amber-400"
                />

                <span>
                  Chennai,
                  Tamil Nadu,
                  India
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800">
        <div
          className="
            container-custom
            flex
            flex-col
            gap-4
            py-6
            text-center
            md:flex-row
            md:items-center
            md:justify-between
          "
        >
          <p className="text-sm text-slate-500">
            © 2026 Tasvihan Business Solutions.
            All Rights Reserved.
          </p>

          <div className="flex justify-center gap-6 text-sm">
            <Link
              to="/privacy-policy"
              className="text-slate-500 transition hover:text-amber-400"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="text-slate-500 transition hover:text-amber-400"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;