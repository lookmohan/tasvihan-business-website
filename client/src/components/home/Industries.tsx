import {
  Building2,
  ShoppingBag,
  Factory,
  HeartPulse,
  GraduationCap,
  Landmark,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

const industries = [
  {
    icon: Building2,
    title: "Startups",
    desc: "Registration, accounting, taxation and compliance support for new businesses.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-Commerce",
    desc: "GST filing, bookkeeping, payroll and financial reporting.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Financial planning, audits and operational compliance.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Professional accounting and tax solutions for clinics and hospitals.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "Accounting, payroll and statutory compliance for institutions.",
  },
  {
    icon: Landmark,
    title: "Professional Firms",
    desc: "Complete financial management for consultants and service providers.",
  },
];

const Industries = () => {
  return (
    <section
      id="industries"
      className="bg-slate-50 py-28"
    >
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >

          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            Industries We Serve
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Solutions Across Every Industry
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            From startups to enterprises, we deliver reliable financial,
            taxation and compliance services tailored to your industry.
          </p>

        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {industries.map((industry, index) => {

            const Icon = industry.icon;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * .1 }}
                viewport={{ once: true }}
                className="group rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 group-hover:bg-blue-700 group-hover:text-white transition">

                  <Icon size={30} />

                </div>

                <h3 className="mt-7 text-2xl font-semibold text-slate-900">

                  {industry.title}

                </h3>

                <p className="mt-4 leading-7 text-slate-600">

                  {industry.desc}

                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-blue-700">

                  Learn More

                  <ArrowRight size={18} />

                </button>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
};

export default Industries;