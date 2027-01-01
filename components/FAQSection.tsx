'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What could Dexter redact?',
      answer: 'Dexter identified client names, logos and financial figures in text, tables, images and think-cell charts.'
    },
    {
      question: 'How did Dexter check its work?',
      answer: 'After the first redaction pass, a second AI pass checked for sensitive details the first one missed.'
    },
    {
      question: 'Why is the pie chart hidden in the demo?',
      answer: 'The sample deck shows an early version of Dexter. Later versions could hide the numbers and keep the relative sizes of the slices.'
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="font-[family-name:var(--font-lora)] text-4xl font-normal text-gray-900 mb-4">
            Common questions
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-white border-2 border-gray-100 rounded-lg overflow-hidden hover:border-[#778DA9] transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.06 }}
            >
              <button
                id={`faq-question-${index}`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="font-[family-name:var(--font-lora)] text-lg font-normal text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-[#022B3A] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-answer-${index}`}
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
                aria-hidden={openIndex !== index}
                role="region"
                aria-labelledby={`faq-question-${index}`}
              >
                <div className="font-[family-name:var(--font-source-serif-pro)] px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
