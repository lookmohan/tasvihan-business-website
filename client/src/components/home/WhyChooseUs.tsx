import {
  ShieldCheck,
  Clock3,
  Users,
  BadgeCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Compliance",
    description:
      "Stay fully compliant with tax regulations, filings, and statutory requirements.",
  },
  {
    icon: Clock3,
    title: "Fast Turnaround",
    description:
      "Quick processing of registrations, filings, and business documentation.",
  },
  {
    icon: Users,
    title: "Expert Professionals",
    description:
      "Experienced Chartered Accountants and business consultants working with you.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted by Businesses",
    description:
      "Helping startups, SMEs, and enterprises grow with confidence.",
  },
];

const WhyChooseUs = () => {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-white py-28"
    >
      {/* Background Blur */}
      <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60"></div>
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-indigo-100 blur-3xl opacity-60"></div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-20 lg:grid-cols-2">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .6 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
              <Sparkles size={16} />
              Why Choose Tasvihan
            </div>

            <h2 className="mt-6 text-5xl font-bold leading-tight text-slate-900">
              Business Growth Starts With The Right Financial Partner
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              We simplify accounting, taxation, compliance and registrations
              so you can focus on growing your business.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-100 p-2">
                  <ShieldCheck className="text-blue-700" size={18} />
                </div>

                <p className="font-medium text-slate-700">
                  Dedicated Business Consultant
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-100 p-2">
                  <ShieldCheck className="text-blue-700" size={18} />
                </div>

                <p className="font-medium text-slate-700">
                  End-to-End Compliance Support
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-blue-100 p-2">
                  <ShieldCheck className="text-blue-700" size={18} />
                </div>

                <p className="font-medium text-slate-700">
                  Affordable & Transparent Pricing
                </p>
              </div>
            </div>

            <button className="mt-10 flex items-center gap-3 rounded-xl bg-blue-700 px-8 py-4 font-semibold text-white transition hover:bg-blue-800">
              Schedule Consultation
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .7 }}
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100">
                    <Icon className="text-blue-700" size={30} />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;