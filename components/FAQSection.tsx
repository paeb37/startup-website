'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'We already have SharePoint/Google Drive. Why do we need this?',
      answer: 'Generic storage doesn\'t redact. You\'re either sharing nothing (knowledge loss) or sharing everything (risk). Dexter lets you share safely.'
    },
    {
      question: 'What if the AI misses something confidential?',
      answer: 'You can review every deck before it\'s shared and ensure all necessary redactions are in place.'
    },
    {
      question: 'How long does setup take?',
      answer: 'Minutes, not days. Upload your first deck, see it work, invite your team. No IT project required.'
    },
    {
      question: 'What happens to our uploaded files?',
      answer: 'Files are encrypted in transit and at rest. They stay isolated to your workspace—only you and teammates can access them. We do not use your content to train models.'
    },
    {
      question: 'Do you support file types other than PowerPoint?',
      answer: 'We\'re focused on PowerPoint for now because that\'s where 90% of consulting knowledge lives. Word and Excel support coming soon.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="font-[family-name:var(--font-lora)] text-4xl font-normal text-gray-900 mb-4">
            Common Questions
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
