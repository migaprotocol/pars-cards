import { Link } from 'react-router-dom'
import { CreditCard, Check, ArrowRight } from 'lucide-react'

const cardTiers = [
  {
    name: 'Standard',
    color: 'from-gray-400 to-gray-600',
    requirement: 'No minimum',
    monthlyFee: '$0',
    cashback: '1%',
    features: [
      'Virtual card instantly',
      'Spend PARS, MIGA, ETH, USDC',
      'Standard daily limits ($1,000)',
      'Email support',
      'Real-time notifications',
    ],
    notIncluded: ['Physical card', 'Airport lounge', 'Concierge'],
  },
  {
    name: 'Gold',
    color: 'from-pars-gold to-pars-bronze',
    requirement: '1,000 vePARS',
    monthlyFee: '$0',
    cashback: '2%',
    popular: true,
    features: [
      'Physical metal card',
      'All supported tokens',
      'Higher limits ($10,000/day)',
      'Priority support',
      '2 free ATM withdrawals/month',
      'Airport lounge access',
      'Travel insurance',
    ],
    notIncluded: ['Concierge'],
  },
  {
    name: 'Platinum',
    color: 'from-slate-300 to-slate-500',
    requirement: '10,000 vePARS',
    monthlyFee: '$0',
    cashback: '5%',
    features: [
      'Premium metal card',
      'Unlimited daily spending',
      '24/7 concierge service',
      'Unlimited ATM withdrawals',
      'Priority airport lounge',
      'Premium travel insurance',
      'Exclusive events access',
      'Personal account manager',
    ],
    notIncluded: [],
  },
]

export function Cards() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Choose Your Card</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Every card tier unlocks more benefits. Higher vePARS holdings mean better rewards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {cardTiers.map((tier) => (
              <div
                key={tier.name}
                className={`glass-card p-6 relative ${tier.popular ? 'border-pars-gold' : ''}`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-pars-gold text-pars-deep text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <div className={`h-48 rounded-lg bg-gradient-to-br ${tier.color} mb-6 flex flex-col items-center justify-center p-6`}>
                  <CreditCard className="w-12 h-12 text-white mb-2" />
                  <span className="text-2xl font-bold text-white">{tier.name}</span>
                  <span className="text-white/70 text-sm mt-1">PARS Card</span>
                </div>

                <div className="text-center mb-6">
                  <p className="text-pars-gold font-semibold">{tier.requirement}</p>
                  <p className="text-3xl font-bold my-2">{tier.cashback} Cashback</p>
                  <p className="text-white/40 text-sm">{tier.monthlyFee}/month</p>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-white/80">{feature}</span>
                    </li>
                  ))}
                  {tier.notIncluded.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm opacity-40">
                      <span className="w-4 h-4 flex items-center justify-center text-white/40">-</span>
                      <span className="text-white/40 line-through">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/manage"
                  className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep hover:opacity-90'
                      : 'border border-white/20 text-white hover:bg-white/5'
                  }`}
                >
                  Get {tier.name} Card
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          {/* How it Works */}
          <div className="mt-20">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              How It Works
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '1', title: 'Connect Wallet', desc: 'Link your EVM wallet to verify vePARS holdings' },
                { step: '2', title: 'Choose Card', desc: 'Select the tier that matches your vePARS level' },
                { step: '3', title: 'KYC Verification', desc: 'Quick identity verification for compliance' },
                { step: '4', title: 'Start Spending', desc: 'Use your card anywhere Visa is accepted' },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pars-gold to-pars-bronze text-pars-deep font-bold text-xl flex items-center justify-center mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
