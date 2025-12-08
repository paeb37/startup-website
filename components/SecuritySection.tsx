import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, KeyRound, Lock, Network } from 'lucide-react';

export default function SecuritySection() {
  const pillars = [
    {
      icon: KeyRound,
      title: 'No model training on your data',
      body: 'We use Azure OpenAI with customer-data training disabled. Your content is never used to train shared models.',
    },
    {
      icon: Network,
      title: 'Private network by default',
      body: 'Databases and storage live behind private endpoints, not the public internet. Only our API can reach them.',
    },
    {
      icon: ShieldCheck,
      title: 'Encrypted in transit and at rest',
      body: 'TLS for everything in motion, and Microsoft-managed AES-256 encryption for storage in our hosted environment.',
    },
    {
      icon: Lock,
      title: 'No surprise file storage',
      body: 'We don’t sell, share, or train on your files. Data stays in your workspace with identity-based access.',
    },
  ];

  return (
    <section id="security" className="py-20 bg-[#f7f9fb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: '-100px' }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <p className="text-sm uppercase tracking-[0.18em] text-[#778DA9] mb-3">
            Security
          </p>
          <h2 className="font-[family-name:var(--font-lora)] text-4xl font-normal text-gray-900">
            Enterprise-grade security, baked in
          </h2>
          <p className="font-[family-name:var(--font-source-serif-pro)] text-gray-600 text-lg mt-4 max-w-3xl mx-auto">
            Plain-English security for non-technical teams: your data isn’t used to train models, it isn’t exposed to the internet, and it’s encrypted end to end.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
              className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: '-100px' }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.05 }}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[#e8eef2] flex items-center justify-center flex-shrink-0">
                  <pillar.icon className="w-6 h-6 text-[#022B3A]" strokeWidth={2} />
                </div>
                <div className="space-y-2">
                  <h3 className="font-[family-name:var(--font-lora)] text-2xl text-gray-900">
                    {pillar.title}
                  </h3>
                  <p className="font-[family-name:var(--font-source-serif-pro)] text-gray-600 leading-relaxed">
                    {pillar.body}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 text-center text-sm text-gray-600">
          Looking to tighten further? We can upgrade Service Bus to Premium for Private Link, or pin egress via NAT and IP allowlisting.
        </div>
      </div>
    </section>
  );
}
