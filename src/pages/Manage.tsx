import { useAccount } from 'wagmi'
import { ConnectButton } from '@rainbow-me/rainbowkit'
import { CreditCard, Lock, Settings, Bell, Shield, History, Plus, Pause, Trash2 } from 'lucide-react'

export function Manage() {
  const { isConnected } = useAccount()

  if (!isConnected) {
    return (
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-lg mx-auto glass-card p-12 text-center">
            <Lock className="w-12 h-12 text-pars-gold mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-4">Connect Your Wallet</h2>
            <p className="text-white/60 mb-6">
              Connect your wallet to manage your PARS Cards, view transactions, and adjust settings.
            </p>
            <ConnectButton />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">
            <span className="gradient-text">Manage Cards</span>
          </h1>

          {/* No Cards State */}
          <div className="glass-card p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-pars-gold" />
                Your Cards
              </h2>
              <button className="px-4 py-2 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90 flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Get New Card
              </button>
            </div>

            <div className="text-center py-12 border border-dashed border-white/10 rounded-lg">
              <CreditCard className="w-16 h-16 text-white/20 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No Cards Yet</h3>
              <p className="text-white/60 mb-4">
                You haven't applied for a PARS Card yet. Get started today!
              </p>
              <a
                href="/cards"
                className="inline-flex items-center gap-2 px-6 py-3 border border-pars-gold text-pars-gold rounded-lg hover:bg-pars-gold/10 transition-colors"
              >
                View Card Options
              </a>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <button className="glass-card p-4 hover:border-pars-gold/30 transition-colors text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-pars-gold/10 flex items-center justify-center">
                  <Plus className="w-5 h-5 text-pars-gold" />
                </div>
                <div>
                  <p className="font-semibold">Top Up Card</p>
                  <p className="text-white/60 text-sm">Add funds from wallet</p>
                </div>
              </div>
            </button>

            <button className="glass-card p-4 hover:border-pars-gold/30 transition-colors text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-pars-gold/10 flex items-center justify-center">
                  <Pause className="w-5 h-5 text-pars-gold" />
                </div>
                <div>
                  <p className="font-semibold">Freeze Card</p>
                  <p className="text-white/60 text-sm">Temporarily disable</p>
                </div>
              </div>
            </button>

            <button className="glass-card p-4 hover:border-pars-gold/30 transition-colors text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-pars-gold/10 flex items-center justify-center">
                  <History className="w-5 h-5 text-pars-gold" />
                </div>
                <div>
                  <p className="font-semibold">View History</p>
                  <p className="text-white/60 text-sm">Transaction log</p>
                </div>
              </div>
            </button>
          </div>

          {/* Settings */}
          <div className="glass-card p-6">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-pars-gold" />
              Card Settings
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-white/60" />
                  <div>
                    <p className="font-medium">Transaction Notifications</p>
                    <p className="text-white/60 text-sm">Get notified for every transaction</p>
                  </div>
                </div>
                <button className="w-12 h-6 bg-pars-gold rounded-full relative">
                  <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-white/60" />
                  <div>
                    <p className="font-medium">International Transactions</p>
                    <p className="text-white/60 text-sm">Enable purchases outside your country</p>
                  </div>
                </div>
                <button className="w-12 h-6 bg-pars-gold rounded-full relative">
                  <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Lock className="w-5 h-5 text-white/60" />
                  <div>
                    <p className="font-medium">Online Transactions</p>
                    <p className="text-white/60 text-sm">Enable e-commerce purchases</p>
                  </div>
                </div>
                <button className="w-12 h-6 bg-pars-gold rounded-full relative">
                  <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div className="flex items-center gap-3">
                  <Trash2 className="w-5 h-5 text-red-400" />
                  <div>
                    <p className="font-medium text-red-400">Cancel Card</p>
                    <p className="text-white/60 text-sm">Permanently deactivate this card</p>
                  </div>
                </div>
                <button className="px-4 py-2 border border-red-400/30 text-red-400 rounded-lg hover:bg-red-400/10 text-sm">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
