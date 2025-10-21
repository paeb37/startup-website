import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Zap, Search } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      title: 'Upload',
      description: 'Drag & drop your PowerPoint decks'
    },
    {
      icon: Zap,
      title: 'Auto-Redact',
      description: 'AI identifies and removes confidential information in seconds'
    },
    {
      icon: Search,
      title: 'Search & Reuse',
      description: 'Team finds relevant slides instantly when they need them'
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="font-[family-name:var(--font-lora)] text-4xl font-normal text-gray-900 mb-4">
            From Upload to Searchable in Under 60 Seconds
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.1 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-[#e8eef2] rounded-full flex items-center justify-center mb-6 transform hover:scale-110 transition-transform">
                  <step.icon className="w-10 h-10 text-[#022B3A]" strokeWidth={2} />
                </div>
                <h3 className="font-[family-name:var(--font-lora)] text-2xl font-normal text-gray-900 mb-3">{step.title}</h3>
                <p className="font-[family-name:var(--font-source-serif-pro)] text-gray-600 text-lg">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#778DA9] to-transparent" />
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.2 }}
        >
          <p className="font-[family-name:var(--font-source-serif-pro)] text-gray-600 text-lg max-w-3xl mx-auto bg-[#e8eef2] rounded-lg p-6">
            Works with your existing workflow - no complex integrations, no IT projects, no training required.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
