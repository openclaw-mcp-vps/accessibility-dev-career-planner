export default function Home() {
  const faqs = [
    {
      q: "Who is AccessPath designed for?",
      a: "Developers experiencing vision loss, accessibility consultants building their practice, and HR teams supporting employees through vision-related transitions."
    },
    {
      q: "What does the personalized roadmap include?",
      a: "A step-by-step plan covering screen reader mastery, accessible tooling, workflow adaptations, and career pivots into accessibility consulting or auditing roles."
    },
    {
      q: "Can I cancel my subscription at any time?",
      a: "Yes. Cancel anytime from your billing portal with no questions asked. Your roadmap data is yours to export before cancellation."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Accessibility Career Planning
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Your career doesn&apos;t stop<br />
          <span className="text-[#58a6ff]">when your vision changes.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          AccessPath generates a personalized roadmap for developers navigating vision loss — covering screen readers, accessible tooling, workflow shifts, and new career opportunities in accessibility.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors duration-200"
        >
          Start Your Roadmap — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No lock-in.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">AccessPath Pro</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to navigate your transition</p>
          <div className="text-5xl font-extrabold text-white mb-1">
            $29<span className="text-xl font-normal text-[#8b949e]">/mo</span>
          </div>
          <p className="text-[#6e7681] text-xs mb-8">Billed monthly. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Personalized skills assessment",
              "Dynamic accessibility career roadmap",
              "Screen reader & tooling guides",
              "Workflow adaptation playbooks",
              "Progress tracking dashboard",
              "Community & peer support access"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base py-3 rounded-lg transition-colors duration-200 text-center"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} AccessPath. Built for developers, by developers.
      </footer>
    </main>
  );
}
