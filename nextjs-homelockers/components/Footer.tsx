import Link from 'next/link'
import Image from 'next/image'
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react'

const footerLinks = {
  products: [
    { name: 'Digital Locks', href: '/locks/digital' },
    { name: 'Mechanical Locks', href: '/locks/mechanical' },
    { name: 'Home Safes', href: '/lockers/safes' },
    { name: 'Heavy Duty Lockers', href: '/lockers/heavy-duty' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Chennai Showroom', href: '/showroom' },
    { name: 'Service Support', href: '/support' },
  ]
}

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-gray-900">SECURE HOME</span>
              <span className="text-[10px] tracking-[0.3em] text-orange-600 uppercase">Solutions</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Authorized Godrej Security Solutions Dealer in Chennai. 
              Protecting homes and businesses with premium smart locks and heavy-duty lockers.
            </p>
            <div className="flex gap-4">
              {/* Add Social Icons here if needed */}
            </div>
          </div>

          {/* Quick Links - SEO Focused */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Security Products</h4>
            <ul className="space-y-4">
              {footerLinks.products.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-orange-600 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-gray-500 hover:text-orange-600 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column - Lead Gen Focused */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-6">Visit Our Store</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-500">
                <MapPin className="h-5 w-5 text-orange-600 shrink-0" />
                <span>Door No. 103, Pammal Main Road,<br />Pammal, Chennai – 600075</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Phone className="h-5 w-5 text-orange-600 shrink-0" />
                <a href="tel:+917550084414" className="hover:text-orange-600 transition-colors">+91 75500 84414</a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Mail className="h-5 w-5 text-orange-600 shrink-0" />
                <a href="mailto:info@homelockers.in" className="hover:text-orange-600 transition-colors">info@homelockers.in</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Secure Home Solutions. Authorized Dealer for Godrej Security Solutions.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link href="/privacy" className="hover:text-gray-900">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-gray-900">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}