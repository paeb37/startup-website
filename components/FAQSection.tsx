'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Can I trust the redactions?',
      answer: 'Yes. We target client names, financial figures, and proprietary details, returning a clean deck while preserving formatting.'
    },
    {
      question: 'What if something is missed?',
      answer: 'You can review and adjust before you share. We design for high recall, but you stay in control.'
    },
    {
      question: 'How long does it take?',
      answer: 'A few minutes. Upload a PowerPoint and we return a redacted version shortly after.'
    },
    {
      question: 'What happens to our uploaded files?',
      answer: 'Files are encrypted in transit and at rest. We keep your deck only while redaction runs; after you download the redacted version, the source deck is deleted. We do not use your content to train models.'
    },
    {
      question: 'Do you support file types other than PowerPoint?',
      answer: 'We\'re focused on PowerPoint because that\'s where most decks live. Other formats are on our roadmap.'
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
