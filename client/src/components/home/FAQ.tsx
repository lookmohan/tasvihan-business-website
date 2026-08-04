import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What services does Tasvihan provide?",
    answer:
      "We offer Accounting, GST Registration & Filing, Income Tax Services, Company Registration, Payroll, ROC Compliance, Business Advisory, and Financial Consulting.",
  },
  {
    question: "How long does company registration take?",
    answer:
      "Generally, company registration takes between 5–10 business days depending on document verification and government approvals.",
  },
  {
    question: "Can you help startups?",
    answer:
      "Yes. We specialize in helping startups with registrations, taxation, bookkeeping, funding compliance, and financial planning.",
  },
  {
    question: "Do you provide online consultation?",
    answer:
      "Yes. We provide both online and offline consultations across India.",
  },
  {
    question: "How can I contact your team?",
    answer:
      "Simply fill out the contact form below or schedule a free consultation. Our team will reach out within 24 hours.",
  },
];

const FAQ = () => {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="bg-slate-50 py-28"
    >
      <div className="mx-auto max-w-5xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <span className="rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            FAQ
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-lg text-slate-600">
            Everything you need to know before working with Tasvihan.
          </p>

        </motion.div>

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => {

            const open = active === index;

            return (

              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                viewport={{ once: true }}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >

                <button
                  onClick={() => setActive(open ? null : index)}
                  className="flex w-full items-center justify-between px-8 py-6 text-left"
                >

                  <h3 className="text-lg font-semibold text-slate-900">

                    {faq.question}

                  </h3>

                  {open ? (
                    <ChevronUp className="text-blue-700" />
                  ) : (
                    <ChevronDown className="text-slate-500" />
                  )}

                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    open
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >

                  <div className="overflow-hidden">

                    <p className="px-8 pb-6 leading-8 text-slate-600">

                      {faq.answer}

                    </p>

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
};

export default FAQ;