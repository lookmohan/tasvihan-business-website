import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-indigo-700 py-24 text-white">
      <div className="mx-auto max-w-6xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl font-bold lg:text-5xl"
        >
          Ready to Build a Stronger Business?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-2xl text-lg text-blue-100"
        >
          Get expert guidance on accounting, taxation, compliance, and business
          growth from experienced professionals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"
        >
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 transition hover:bg-slate-100">
            Book Free Consultation
            <ArrowRight size={18} />
          </button>

          <button className="rounded-xl border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10">
            Explore Services
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;