import { Link } from "react-router";
import { Shield, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 bg-accent rounded-lg flex items-center justify-center text-primary font-bold text-lg">
                JLM
              </div>
              <h3 className="text-xl font-semibold text-white">JLM Premier</h3>
            </div>
            <p className="text-sm mb-4">
              Regional Closing Coordination & Property Reports
            </p>
            <p className="text-sm text-gray-400">
              JLM Premier is an independent vendor providing coordination and property reporting services in the Midwest region and Florida.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/service-area" className="hover:text-accent transition-colors">Service Area</Link></li>
              <li><Link to="/faq" className="hover:text-accent transition-colors">FAQ</Link></li>
              <li><Link to="/get-started" className="hover:text-accent transition-colors">Get Started</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>info@jlmpremier.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>(219) 341-7534</span>
              </li>
              <li className="flex items-center gap-2">
                <Shield size={16} />
                <span>RESPA Compliant</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance Disclaimer */}
        <div className="border-t border-gray-800 pt-8">
          <div className="bg-black/20 rounded-lg p-4 mb-6">
            <p className="text-xs text-gray-400 leading-relaxed">
              <strong className="text-gray-300">Compliance Statement:</strong> JLM Premier provides independent coordination and property reporting services and does not perform settlement, escrow, or title insurance functions. All settlement services are performed by licensed title insurance companies or attorney agents. Vendor fees are paid for services rendered and are not referral fees. This structure ensures full compliance with RESPA (Real Estate Settlement Procedures Act) and state insurance regulations.
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
            <p>© 2026 JLM Premier Closing Services. All rights reserved.</p>
            <div className="flex gap-4">
              <Link to="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="hover:text-accent transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}