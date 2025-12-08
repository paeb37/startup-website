import React from 'react';
import { motion } from 'framer-motion';

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-100px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <h2 className="font-[family-name:var(--font-lora)] text-4xl font-normal text-gray-900">
            Interactive redaction demo (coming up next)
          </h2>
          <p className="font-[family-name:var(--font-source-serif-pro)] text-gray-600 text-lg mt-3 max-w-2xl mx-auto">
            This space will host the live “toggle redaction” experience with a short presentation deck.
          </p>
        </motion.div>

        <motion.div
          className="border-2 border-dashed border-[#778DA9] rounded-2xl bg-[#f7f9fb] h-[420px] flex items-center justify-center text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-100px' }}
          transition={{ duration: 0.4, ease: 'easeOut', delay: 0.05 }}
        >
          <div className="space-y-2">
            <p className="font-[family-name:var(--font-lora)] text-2xl text-gray-800">
              Placeholder for redaction interaction
            </p>
            <p className="font-[family-name:var(--font-source-serif-pro)] text-gray-600">
              We’ll drop the slide viewer + redact toggle here.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
