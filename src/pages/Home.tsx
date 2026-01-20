import { Link } from 'react-router-dom'
import { ArrowRight, CreditCard, Wallet, Shield, Globe, Zap, Gift } from 'lucide-react'

const stats = [
  { label: 'Cards Issued', value: '0', change: '—' },
  { label: 'Total Spent', value: '$0', change: '—' },
  { label: 'Countries', value: '150+', change: 'Supported' },
  { label: 'Rewards Earned', value: '$0', change: '—' },
]

const features = [
  {
    icon: CreditCard,
    title: 'Crypto Debit Cards',
    description: 'Spend your PARS and MIGA anywhere Visa or Mastercard is accepted.',
  },
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Hardware security modules and real-time fraud detection.',
  },
  {
    icon: Globe,
    title: 'Global Acceptance',
    description: 'Use your card in 150+ countries with competitive FX rates.',
  },
  {
    icon: Wallet,
    title: 'Multi-Asset',
    description: 'Pay with PARS, MIGA, ETH, USDC, or any supported token.',
  },
  {
    icon: Gift,
    title: 'Cashback Rewards',
    description: 'Earn PARS rewards on every purchase. Up to 5% for vePARS holders.',
  },
  {
    icon: Zap,
    title: 'Instant Top-Up',
    description: 'Load your card instantly from any connected wallet.',
  },
]

const cardTiers = [
  {
    name: 'Standard',
    color: 'from-gray-400 to-gray-600',
    requirement: 'No minimum',
    cashback: '1%',
    features: ['Virtual card', 'Basic support', 'Standard limits'],
  },
  {
    name: 'Gold',
    color: 'from-pars-gold to-pars-bronze',
    requirement: '1,000 vePARS',
    cashback: '2%',
    features: ['Physical card', 'Priority support', 'Higher limits', 'Airport lounge'],
  },
  {
    name: 'Platinum',
    color: 'from-slate-300 to-slate-500',
    requirement: '10,000 vePARS',
    cashback: '5%',
    features: ['Metal card', 'Concierge', 'No limits', 'Premium perks'],
  },
]

export function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pars-gold/10 border border-pars-gold/20 mb-8">
            <span className="text-pars-gold text-sm font-medium">Payment Infrastructure</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Spend Anywhere</span>
          </h1>

          <p className="text-xl text-white/70 max-w-2xl mx-auto mb-10">
            Access your crypto with PARS-backed payment cards. Spend globally, earn rewards locally.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/cards"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity"
            >
              Get Your Card
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/cards"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              Compare Cards
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
                <p className="text-pars-gold text-xs mt-1">{stat.change}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Card Tiers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">
            Choose Your Card
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {cardTiers.map((tier) => (
              <div key={tier.name} className="glass-card p-6">
                <div className={`h-40 rounded-lg bg-gradient-to-br ${tier.color} mb-6 flex items-center justify-center`}>
                  <span className="text-2xl font-bold text-white">{tier.name}</span>
                </div>
                <p className="text-pars-gold font-semibold mb-2">{tier.requirement}</p>
                <p className="text-3xl font-bold mb-4">{tier.cashback} Cashback</p>
                <ul className="space-y-2">
                  {tier.features.map((feature) => (
                    <li key={feature} className="text-white/60 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-pars-gold rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Card Features</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="glass-card p-6">
                <feature.icon className="w-10 h-10 text-pars-gold mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready for your PARS Card?
          </h2>
          <p className="text-white/70 mb-8 max-w-xl mx-auto">
            Join the waitlist and be among the first to receive your PARS payment card.
          </p>
          <Link
            to="/cards"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 transition-opacity glow-gold"
          >
            Join Waitlist
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}
