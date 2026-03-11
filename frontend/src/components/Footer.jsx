import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-600">

      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">

        {/* Column 1 */}
        <div>

          <h3 className="text-gray-900 font-bold mb-3">Credit Reports</h3>

          <ul className="space-y-2 text-sm">

            <li>
              <Link to="/company-credit-report" className="hover:text-indigo-600 transition">
                Company Credit Report
              </Link>
            </li>

            <li>
              <Link to="/international-credit-report" className="hover:text-indigo-600 transition">
                International Credit Reports
              </Link>
            </li>

            <li>
              <Link to="/consumer-credit-report" className="hover:text-indigo-600 transition">
                Consumer Credit Reports
              </Link>
            </li>

          </ul>

          <h3 className="text-gray-900 font-bold mt-6 mb-3">Payments & Collections</h3>

          <ul className="space-y-2 text-sm">

            <li>
              <Link to="/bank-verification" className="hover:text-indigo-600 transition">
                Bank Verification Checks
              </Link>
            </li>

            <li>
              <Link to="/debt-collection" className="hover:text-indigo-600 transition">
                Debt Collection
              </Link>
            </li>

            <li>
              <Link to="/ledger-management" className="hover:text-indigo-600 transition">
                Ledger Management
              </Link>
            </li>

          </ul>

        </div>


        {/* Column 2 */}
        <div>

          <h3 className="text-gray-900 font-bold mb-3">Compliance</h3>

          <ul className="space-y-2 text-sm">

            <li><Link to="/compliance-platform" className="hover:text-indigo-600 transition">Compliance Platform</Link></li>
            <li><Link to="/tracing-investigation" className="hover:text-indigo-600 transition">Tracing & Investigation</Link></li>
            <li><Link to="/kyb" className="hover:text-indigo-600 transition">Know Your Business (KYB)</Link></li>
            <li><Link to="/anti-money-laundering" className="hover:text-indigo-600 transition">Anti-Money Laundering</Link></li>
            <li><Link to="/sanctions-checks" className="hover:text-indigo-600 transition">PEPs & Sanctions Checks</Link></li>
            <li><Link to="/kyc-checks" className="hover:text-indigo-600 transition">ID & KYC Checks</Link></li>

          </ul>

          <h3 className="text-gray-900 font-bold mt-6 mb-3">Data Management</h3>

          <ul className="space-y-2 text-sm">

            <li>
              <Link to="/data-audit" className="hover:text-indigo-600 transition">
                Clean, Enhance & Audit Your Data for Free
              </Link>
            </li>

            <li>
              <Link to="/marketing-lists" className="hover:text-indigo-600 transition">
                Build global marketing lists
              </Link>
            </li>

            <li>
              <Link to="/data-license" className="hover:text-indigo-600 transition">
                License our data
              </Link>
            </li>

          </ul>

        </div>


        {/* Column 3 */}
        <div>

          <h3 className="text-gray-900 font-bold mb-3">Connect API</h3>

          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/api" className="hover:text-indigo-600 transition">
                TechSolutions API
              </Link>
            </li>
          </ul>

          <h3 className="text-gray-900 font-bold mt-6 mb-3">About</h3>

          <ul className="space-y-2 text-sm">

            <li><Link to="/our-story" className="hover:text-indigo-600 transition">Our Story</Link></li>
            <li><Link to="/our-data" className="hover:text-indigo-600 transition">Our Data</Link></li>
            <li><Link to="/gdpr" className="hover:text-indigo-600 transition">Supporting GDPR</Link></li>

          </ul>

        </div>


        {/* Column 4 */}
        <div>

          <h3 className="text-gray-900 font-bold mb-3">Help & Support</h3>

          <ul className="space-y-2 text-sm">
            <li><Link to="/contact" className="hover:text-indigo-600 transition">Contact Us</Link></li>
            <li><Link to="/support" className="hover:text-indigo-600 transition">Customer Service</Link></li>
          </ul>

          <h3 className="text-gray-900 font-bold mt-6 mb-3">Packages</h3>

          <ul className="space-y-2 text-sm">
            <li><Link to="/packages" className="hover:text-indigo-600 transition">Product Packages</Link></li>
          </ul>

          {/* Social */}
          <h3 className="text-gray-900 font-bold mt-6 mb-3">Follow us</h3>

          <div className="flex gap-3 mt-2">

            <a href="#" className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold hover:bg-indigo-600 transition">
              in
            </a>

            <a href="#" className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold hover:bg-indigo-600 transition">
              X
            </a>

            <a href="#" className="w-9 h-9 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-bold hover:bg-indigo-600 transition">
              f
            </a>

          </div>

        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-gray-300 mx-6" />

      {/* Support Bar */}
      <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-around gap-4 text-sm font-semibold text-gray-700">
        <span className="uppercase tracking-wide">Sales & Support</span>
        <span>📞 +1 800 000 0000</span>
        <span>✉ CONTACT SUPPORT</span>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-300 text-gray-600 text-xs px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-2">
          <p>
            TechSolutions is authorised and regulated by the relevant authorities.
            <br />
            Address: 123 Business Park, Tech Avenue, Innovation City, IC1 2AB
          </p>

          <p className="md:text-right whitespace-nowrap">
            © TechSolutions 2026
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;