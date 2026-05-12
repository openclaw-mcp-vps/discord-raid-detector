export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Discord Security
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Detect and Stop Discord Raids <span className="text-[#58a6ff]">Before They Happen</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Real-time monitoring of join patterns, message velocity, and suspicious behavior. Get instant alerts and automatic protection when your server is under attack.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Protect My Server — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. Setup in under 5 minutes.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-20">
        {[
          { icon: '🛡️', title: 'Join Pattern Detection', desc: 'Flags mass-join events from new or suspicious accounts instantly.' },
          { icon: '⚡', title: 'Message Velocity Alerts', desc: 'Detects spam floods and coordinated message attacks in real time.' },
          { icon: '🔔', title: 'Instant Admin Alerts', desc: 'Notifies your mod team via DM or a private channel the moment a raid starts.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-extrabold text-white mb-1">$12</p>
          <p className="text-[#8b949e] mb-6">/month per server</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited servers monitored',
              'Real-time WebSocket monitoring',
              'Automatic raid lockdown mode',
              'Custom alert thresholds',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the bot connect to my server?',
              a: 'After subscribing, you invite our Discord bot to your server with read-only permissions. It connects via Discord\'s Gateway WebSocket API to monitor events without storing message content.',
            },
            {
              q: 'Will it slow down my server or affect members?',
              a: 'No. The bot operates silently in the background. Members never see it unless a raid is detected and lockdown mode is triggered.',
            },
            {
              q: 'Can I customize what counts as a raid?',
              a: 'Yes. You can set custom thresholds for join rate, account age filters, and message velocity through your dashboard after signing up.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Discord Raid Detector. All rights reserved.
      </footer>
    </main>
  )
}
