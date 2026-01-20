import { useState } from 'react'
import { ChevronDown, ChevronUp, HelpCircle, CreditCard, Shield, Gift, Globe } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
  category: string
}

const faqs: FAQItem[] = [
  {
    category: 'Getting Started',
    question: 'What is a PARS Card?',
    answer: 'PARS Cards are crypto-backed debit cards that allow you to spend your digital assets anywhere Visa is accepted. Your card is linked to your crypto holdings and automatically converts to local currency at the point of sale.',
  },
  {
    category: 'Getting Started',
    question: 'How do I apply for a PARS Card?',
    answer: 'Connect your wallet, choose your card tier based on your vePARS holdings, complete KYC verification, and your virtual card will be ready instantly. Physical cards ship within 7-10 business days.',
  },
  {
    category: 'Getting Started',
    question: 'What are the requirements for each card tier?',
    answer: 'Standard cards have no minimum requirement. Gold cards require 1,000 vePARS, and Platinum cards require 10,000 vePARS. vePARS is earned by locking PARS and MIGA tokens together.',
  },
  {
    category: 'Using Your Card',
    question: 'Which cryptocurrencies can I spend?',
    answer: 'You can spend PARS, MIGA, ETH, USDC, USDT, and other major tokens. The card automatically converts your crypto to local currency at competitive rates when you make a purchase.',
  },
  {
    category: 'Using Your Card',
    question: 'Are there any transaction fees?',
    answer: 'There are no fees for domestic transactions. International transactions have a 1% fee (waived for Platinum). ATM withdrawals vary by tier: Standard ($2.50), Gold (2 free/month), Platinum (unlimited free).',
  },
  {
    category: 'Using Your Card',
    question: 'What are the spending limits?',
    answer: 'Standard: $1,000/day, $5,000/month. Gold: $10,000/day, $50,000/month. Platinum: Unlimited. Limits can be temporarily increased with additional verification.',
  },
  {
    category: 'Rewards',
    question: 'How does the cashback program work?',
    answer: 'You earn PARS tokens on every purchase. Base rates are 1-5% depending on card tier and merchant category. Rewards are automatically credited to your account and can be claimed, staked, or applied as statement credit.',
  },
  {
    category: 'Rewards',
    question: 'What is the vePARS lock multiplier?',
    answer: 'Locking your PARS and MIGA for longer periods increases your rewards multiplier. A 4-year lock gives you 2x on all cashback. This stacks with your card tier benefits.',
  },
  {
    category: 'Security',
    question: 'How is my card secured?',
    answer: 'All cards feature real-time fraud monitoring, instant freeze/unfreeze, transaction notifications, and 3D Secure for online purchases. Your crypto assets remain in your custody until spent.',
  },
  {
    category: 'Security',
    question: 'What if my card is lost or stolen?',
    answer: 'Immediately freeze your card in the app. We will issue a replacement within 24 hours (virtual) or 3-5 business days (physical). Report any unauthorized transactions for investigation.',
  },
  {
    category: 'Account',
    question: 'Can I upgrade my card tier?',
    answer: 'Yes! Once you acquire enough vePARS for the next tier, you can upgrade through the Manage section. Your new benefits activate immediately, and a new physical card will be shipped if applicable.',
  },
  {
    category: 'Account',
    question: 'In which countries is PARS Cards available?',
    answer: 'PARS Cards are currently available in 150+ countries. Some regions may have restrictions. Check our coverage map for your specific location.',
  },
]

const categories = [
  { name: 'All', icon: HelpCircle },
  { name: 'Getting Started', icon: CreditCard },
  { name: 'Using Your Card', icon: Globe },
  { name: 'Rewards', icon: Gift },
  { name: 'Security', icon: Shield },
]

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const filteredFaqs = activeCategory === 'All'
    ? faqs
    : faqs.filter(faq => faq.category === activeCategory)

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="gradient-text">Frequently Asked Questions</span>
            </h1>
            <p className="text-white/60">
              Everything you need to know about PARS Cards
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => {
                  setActiveCategory(cat.name)
                  setOpenIndex(null)
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-colors ${
                  activeCategory === cat.name
                    ? 'bg-pars-gold text-pars-deep'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.name}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-3">
            {filteredFaqs.map((faq, index) => (
              <div key={index} className="glass-card overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full p-5 flex items-center justify-between text-left"
                >
                  <div>
                    <span className="text-xs text-pars-gold mb-1 block">{faq.category}</span>
                    <span className="font-medium">{faq.question}</span>
                  </div>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-pars-gold flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-white/40 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5 pt-0">
                    <p className="text-white/70 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 glass-card p-8 text-center">
            <h2 className="text-xl font-bold mb-3">Still have questions?</h2>
            <p className="text-white/60 mb-6">
              Our support team is available 24/7 to help you with any questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:cards@pars.network"
                className="px-6 py-3 bg-gradient-to-r from-pars-gold to-pars-bronze text-pars-deep font-semibold rounded-lg hover:opacity-90"
              >
                Contact Support
              </a>
              <a
                href="https://discord.gg/pars"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-white/20 text-white rounded-lg hover:bg-white/5"
              >
                Join Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
