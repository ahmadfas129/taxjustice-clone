import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { DollarSign, PieChart, Shield } from 'lucide-react';

export default function FundingPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Funding & Financials</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Transparency in everything we do, including our own finances.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Funding Model</h2>
            <p className="text-lg text-gray-700 mb-4">
              We are an independent organization funded by donations from foundations, individuals, 
              and organizations that share our commitment to tax justice.
            </p>
            <p className="text-lg text-gray-700">
              We do not accept funding from governments or corporations to maintain our independence 
              and ability to speak truth to power.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-blue-50 p-8 rounded-xl text-center">
              <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Independent</h3>
              <p className="text-gray-700">
                No government or corporate funding to ensure complete independence
              </p>
            </div>

            <div className="bg-green-50 p-8 rounded-xl text-center">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Transparent</h3>
              <p className="text-gray-700">
                Full disclosure of our funding sources and financial statements
              </p>
            </div>

            <div className="bg-purple-50 p-8 rounded-xl text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <PieChart className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Accountable</h3>
              <p className="text-gray-700">
                Regular audits and reporting to ensure responsible use of funds
              </p>
            </div>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">2024 Revenue Breakdown</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">Foundation Grants</span>
                  <span className="text-gray-700">60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-blue-500 h-3 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">Individual Donations</span>
                  <span className="text-gray-700">25%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-green-500 h-3 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-gray-900">Institutional Partners</span>
                  <span className="text-gray-700">15%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-purple-500 h-3 rounded-full" style={{ width: '15%' }}></div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">How We Use Our Funds</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-700">Research & Analysis</span>
                <span className="font-semibold text-gray-900">40%</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-700">Advocacy & Campaigns</span>
                <span className="font-semibold text-gray-900">30%</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-700">Communications & Outreach</span>
                <span className="font-semibold text-gray-900">15%</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200">
                <span className="text-gray-700">Network Support</span>
                <span className="font-semibold text-gray-900">10%</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-gray-700">Administration</span>
                <span className="font-semibold text-gray-900">5%</span>
              </div>
            </div>
          </section>

          <section className="bg-primary-50 p-12 rounded-xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Support Our Work</h2>
            <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
              Your donation helps us continue our vital research and advocacy for tax justice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/donate"
                className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
              >
                Make a Donation
              </a>
              <button className="px-8 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-white transition-colors font-semibold">
                Download Annual Report
              </button>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
