import { ShieldCheck, KeyRound, Lock, Network } from 'lucide-react';

export default function SecurityPageContent() {
  const pillars = [
    {
      icon: KeyRound,
      title: 'Model training',
      body: 'Dexter used Azure OpenAI. Customer decks were excluded from model training.',
    },
    {
      icon: Network,
      title: 'Private networking',
      body: 'Dexter connected to its databases and storage through private endpoints in Azure.',
    },
    {
      icon: ShieldCheck,
      title: 'Encrypted in transit and at rest',
      body: 'Dexter used TLS for file transfers and AES-256 encryption for stored files.',
    },
    {
      icon: Lock,
      title: 'File retention',
      body: 'Dexter deleted the source deck after the user downloaded the redacted copy.',
    },
  ];

  return (
    <main className="bg-white">

      <section className="bg-[#022B3A] text-white py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-[family-name:var(--font-lora)] text-4xl sm:text-5xl font-normal mt-3">
            Security and privacy
          </h1>
          <p className="font-[family-name:var(--font-source-serif-pro)] text-lg text-[#d9e6ee] mt-4">
            How Dexter handled confidential PowerPoint files.
          </p>
        </div>
      </section>

      <section id="security" className="py-20 bg-[#f7f9fb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-100"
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
