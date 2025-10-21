import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Shield, Target, Brain } from 'lucide-react';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: Brain,
      title: 'Smart Redaction',
      points: [
        'Precisely detects client names, financial data, proprietary information',
        'Your beautiful slides stay beautiful - we just remove the sensitive parts'
      ]
    },
    {
      icon: Clock,
      title: 'Save Hours Every Week',
      points: [
        'Find that specific healthcare pricing analysis from 2023 in 5 seconds',
        'If each consultant reuses just 2 slides per week, that\'s dozens of hours saved annually'
      ]
    },
    {
      icon: Shield,
      title: 'Share Without Risk',
      points: [
        'Slides are the same format and communicate the same story, without sensitive details',
        'Facilitates sharing across different case teams'
      ]
    },
    {
      icon: Target,
      title: 'Built for Consulting',
      points: [
        'Purpose-built for consulting knowledge sharing, not a generic document management system',
        'Understands case teams, decks, and how consultants actually work'
      ]
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#e8eef2] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-100px" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <h2 className="font-[family-name:var(--font-lora)] text-4xl font-normal text-gray-900 mb-4">
            Stop Recreating Work That Already Exists
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-100px" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: index * 0.08 }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-[#022B3A] rounded-lg flex items-center justify-center">
                    <benefit.icon className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="font-[family-name:var(--font-lora)] text-2xl font-normal text-gray-900 mb-4">{benefit.title}</h3>
                  <ul className="space-y-3">
                    {benefit.points.map((point, pointIndex) => (
                      <li key={pointIndex} className="flex items-start gap-2">
                        <span className="text-[#022B3A] mt-1">•</span>
                        <span className="font-[family-name:var(--font-source-serif-pro)] text-gray-600 leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
