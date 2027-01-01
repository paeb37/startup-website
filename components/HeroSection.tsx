import RedactionDemo from './RedactionDemo';

export default function HeroSection() {
  return (
    <section className="bg-white px-3 sm:px-6 pt-10 sm:pt-14 pb-14 text-center">
      <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-navy text-balance">
        Share knowledge, not client secrets
      </h1>
      <p className="font-body text-lg sm:text-xl text-gray-700 mt-3 mb-8 text-balance">
        Dexter used AI to redact client names and financial data from PowerPoint slides.
      </p>
      <RedactionDemo />
    </section>
  );
}
