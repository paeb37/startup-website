import HeroSection from '@/components/HeroSection';
import FAQSection from '@/components/FAQSection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <section className="bg-gradient-to-br from-[#e8eef2] to-white py-14">
        <div className="max-w-2xl mx-auto px-6 text-navy">
          <h2 className="font-heading text-3xl sm:text-4xl mb-5">Building Dexter</h2>
          <p className="font-body text-lg leading-relaxed">
            Consultants wanted to reuse slides without revealing client data. Feedback from
            15+ interviews and pilots showed us that removing a whole chart also erased the trend.
          </p>
          <p className="font-body text-lg leading-relaxed mt-3">
            We changed Dexter to mask chart values while preserving the proportions.
            Overall, Dexter cut manual editing time by about half.
          </p>
          <p className="mt-6 text-sm leading-6">
            Founded by Brandon Pae and Daniel Choi in 2025.{' '}
            <a className="underline underline-offset-4" href="https://drive.google.com/file/d/1q55ECyn26y7I--kFHXSUea7I4RvpDXja/view?usp=sharing">
              View pitch deck
            </a>
          </p>
        </div>
      </section>
      <FAQSection />
    </main>
  );
}
