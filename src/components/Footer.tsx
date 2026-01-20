import { ExternalLink } from 'lucide-react'

const ecosystemLinks = [
  { href: 'https://pars.network', label: 'Network' },
  { href: 'https://pars.ngo', label: 'Governance' },
  { href: 'https://pars.fund', label: 'Fund' },
  { href: 'https://pars.markets', label: 'Markets' },
  { href: 'https://pars.id', label: 'Identity' },
]

const cardLinks = [
  { href: '/cards', label: 'Get a Card' },
  { href: '/rewards', label: 'Rewards Program' },
  { href: '/manage', label: 'Manage Cards' },
  { href: '/faq', label: 'FAQ' },
]

const legalLinks = [
  { href: '/terms', label: 'Terms of Service' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/compliance', label: 'Compliance' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-pars-deep py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">PARS Ecosystem</h4>
            <ul className="space-y-2">
              {ecosystemLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm flex items-center gap-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Card Services</h4>
            <ul className="space-y-2">
              {cardLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-pars-gold">Supported Networks</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>Ethereum Mainnet</li>
              <li>Arbitrum</li>
              <li>Base</li>
              <li>Polygon</li>
              <li>Lux Network</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl gradient-text font-bold">PARS Cards</span>
            <span className="text-white/40">|</span>
            <span className="text-white/60 text-sm">کارت‌های پارس</span>
          </div>
          <p className="text-white/40 text-sm">
            2026 PARS Cards. Part of the MIGA ecosystem.
          </p>
        </div>
      </div>
    </footer>
  )
}
