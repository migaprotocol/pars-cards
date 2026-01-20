import { Gift, TrendingUp, Percent, Star, Wallet, Clock } from 'lucide-react'

const rewardCategories = [
  {
    icon: Gift,
    category: 'Everyday Spending',
    baseRate: '1%',
    goldRate: '2%',
    platinumRate: '5%',
    description: 'Earn on groceries, gas, utilities, and more',
  },
  {
    icon: TrendingUp,
    category: 'Dining & Entertainment',
    baseRate: '2%',
    goldRate: '3%',
    platinumRate: '6%',
    description: 'Restaurants, streaming, concerts, and events',
  },
  {
    icon: Star,
    category: 'Travel',
    baseRate: '2%',
    goldRate: '4%',
    platinumRate: '8%',
    description: 'Flights, hotels, car rentals, and transit',
  },
  {
    icon: Wallet,
    category: 'Crypto Purchases',
    baseRate: '3%',
    goldRate: '5%',
    platinumRate: '10%',
    description: 'DEX trades, NFT purchases, and DeFi interactions',
  },
]

const bonusOpportunities = [
  {
    title: 'Welcome Bonus',
    reward: '500 PARS',
    requirement: 'Spend $500 in first 30 days',
    active: true,
  },
  {
    title: 'Referral Bonus',
    reward: '100 PARS',
    requirement: 'For each friend who gets a card',
    active: true,
  },
  {
    title: 'Monthly Boost',
    reward: '2x rewards',
    requirement: 'First $1,000 spend each month',
    active: true,
  },
  {
    title: 'Staking Multiplier',
    reward: 'Up to 2x',
    requirement: 'Based on vePARS lock duration',
    active: true,
  },
]

export function Rewards() {
  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Rewards Program</span>
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto">
              Earn PARS tokens on every purchase. Higher card tiers and longer vePARS locks
              multiply your rewards.
            </p>
          </div>

          {/* Rewards by Category */}
          <div className="glass-card p-6 mb-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Percent className="w-5 h-5 text-pars-gold" />
              Cashback Rates by Category
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left py-3 px-4 text-white/60 font-medium">Category</th>
                    <th className="text-center py-3 px-4 text-white/60 font-medium">Standard</th>
                    <th className="text-center py-3 px-4 text-pars-gold font-medium">Gold</th>
                    <th className="text-center py-3 px-4 text-white/60 font-medium">Platinum</th>
                  </tr>
                </thead>
                <tbody>
                  {rewardCategories.map((cat) => (
                    <tr key={cat.category} className="border-b border-white/5">
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <cat.icon className="w-5 h-5 text-pars-gold" />
                          <div>
                            <p className="font-medium">{cat.category}</p>
                            <p className="text-xs text-white/40">{cat.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="text-center py-4 px-4">{cat.baseRate}</td>
                      <td className="text-center py-4 px-4 text-pars-gold font-semibold">{cat.goldRate}</td>
                      <td className="text-center py-4 px-4">{cat.platinumRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bonus Opportunities */}
          <div className="mb-8">
            <h2 className="text-xl font-bold mb-6">Bonus Opportunities</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {bonusOpportunities.map((bonus) => (
                <div key={bonus.title} className="glass-card p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold">{bonus.title}</h3>
                    {bonus.active && (
                      <span className="px-2 py-1 bg-green-500/10 text-green-400 text-xs rounded-full">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="text-2xl font-bold gradient-text mb-1">{bonus.reward}</p>
                  <p className="text-white/60 text-sm">{bonus.requirement}</p>
                </div>
              ))}
            </div>
          </div>

          {/* vePARS Multiplier */}
          <div className="glass-card p-6 mb-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Clock className="w-5 h-5 text-pars-gold" />
              vePARS Lock Multiplier
            </h2>
            <p className="text-white/60 mb-6">
              Lock your PARS + MIGA for longer to earn higher rewards multipliers on all spending.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { duration: '3 months', multiplier: '1.1x' },
                { duration: '1 year', multiplier: '1.25x' },
                { duration: '2 years', multiplier: '1.5x' },
                { duration: '4 years', multiplier: '2x' },
              ].map((tier) => (
                <div key={tier.duration} className="text-center p-4 bg-white/5 rounded-lg">
                  <p className="text-2xl font-bold gradient-text">{tier.multiplier}</p>
                  <p className="text-white/60 text-sm">{tier.duration} lock</p>
                </div>
              ))}
            </div>
          </div>

          {/* Redeem Rewards */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6">Redeem Your Rewards</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-pars-gold/10 flex items-center justify-center mx-auto mb-3">
                  <Wallet className="w-6 h-6 text-pars-gold" />
                </div>
                <h3 className="font-semibold mb-2">Direct to Wallet</h3>
                <p className="text-white/60 text-sm">
                  Claim PARS tokens directly to your connected wallet
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-pars-gold/10 flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-pars-gold" />
                </div>
                <h3 className="font-semibold mb-2">Auto-Stake</h3>
                <p className="text-white/60 text-sm">
                  Automatically stake rewards for more vePARS power
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-pars-gold/10 flex items-center justify-center mx-auto mb-3">
                  <Gift className="w-6 h-6 text-pars-gold" />
                </div>
                <h3 className="font-semibold mb-2">Card Credit</h3>
                <p className="text-white/60 text-sm">
                  Apply rewards as statement credit to your card
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
