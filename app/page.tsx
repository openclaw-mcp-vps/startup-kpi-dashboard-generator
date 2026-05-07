export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Founders Raising Funds
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Auto-Generate{" "}
          <span className="text-[#58a6ff]">Investor KPI Dashboards</span>{" "}
          from Your Data
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Connect Google Sheets, Stripe, and analytics APIs. Get beautiful, investor-ready KPI dashboards in minutes — no design skills needed. Export to PDF and impress your next investor meeting.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Free Trial — $49/mo
          </a>
          <a
            href="#features"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See How It Works
          </a>
        </div>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required for trial · Cancel anytime</p>
      </section>

      {/* Features strip */}
      <section id="features" className="bg-[#161b22] border-y border-[#30363d] py-14">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { icon: "📊", title: "Connect Any Data Source", desc: "Google Sheets, Stripe, Mixpanel, and more — plug in your data in seconds." },
            { icon: "⚡", title: "Auto-Generated Dashboards", desc: "AI picks the right KPIs and charts for your stage and industry automatically." },
            { icon: "📄", title: "Export to PDF", desc: "One-click PDF export formatted perfectly for investor decks and board meetings." }
          ].map((f) => (
            <div key={f.title} className="flex flex-col items-center gap-3">
              <span className="text-4xl">{f.icon}</span>
              <h3 className="text-white font-bold text-lg">{f.title}</h3>
              <p className="text-[#8b949e] text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-extrabold text-white mb-3">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">Everything you need to close your next round.</p>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 shadow-lg">
          <div className="inline-block bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Most Popular</div>
          <div className="text-5xl font-extrabold text-white mb-1">$49<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Billed monthly · Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited KPI dashboards",
              "Google Sheets, Stripe & analytics integrations",
              "Customizable charts & branding",
              "One-click PDF export",
              "Investor-ready templates",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-extrabold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Which data sources can I connect?",
              a: "You can connect Google Sheets, Stripe, Mixpanel, and other analytics APIs. More integrations are added regularly based on user requests."
            },
            {
              q: "Can I customize the dashboards?",
              a: "Yes — you can choose which KPIs to display, adjust chart types, add your logo, and apply custom color schemes to match your brand."
            },
            {
              q: "How does the PDF export work?",
              a: "Click the Export button on any dashboard and receive a professionally formatted PDF ready to attach to investor emails or present in meetings."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} KPI Dashboard Generator. All rights reserved.</p>
      </footer>
    </main>
  );
}
