import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, Scale, Globe2, Users } from 'lucide-react';

export default function FightingForPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">What We&apos;re Fighting For</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            A world where tax and financial systems work for everyone, not just the wealthy few.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
            <p className="text-lg text-gray-700 mb-4">
              We envision a world where tax and financial systems are transparent, fair, and work in the 
              interests of all people. A world where these powerful tools are used to build strong, 
              inclusive societies rather than concentrating wealth and power in the hands of a few.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-blue-50 p-8 rounded-xl">
              <div className="bg-blue-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Tax Justice</h3>
              <p className="text-gray-700">
                Ensuring multinational corporations and wealthy individuals pay their fair share of tax 
                to support public services and reduce inequality.
              </p>
            </div>

            <div className="bg-green-50 p-8 rounded-xl">
              <div className="bg-green-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Scale className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Financial Transparency</h3>
              <p className="text-gray-700">
                Ending financial secrecy and exposing hidden wealth that enables corruption, 
                tax evasion, and money laundering.
              </p>
            </div>

            <div className="bg-purple-50 p-8 rounded-xl">
              <div className="bg-purple-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Globe2 className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Global Cooperation</h3>
              <p className="text-gray-700">
                Building international cooperation to tackle cross-border tax abuse and create 
                fair global tax standards.
              </p>
            </div>

            <div className="bg-orange-50 p-8 rounded-xl">
              <div className="bg-orange-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Economic Equality</h3>
              <p className="text-gray-700">
                Reducing extreme inequality by ensuring tax systems redistribute wealth fairly 
                and fund essential public services.
              </p>
            </div>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why It Matters</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                Every year, countries lose hundreds of billions of dollars to tax abuse by multinational 
                corporations and wealthy individuals. This money could fund healthcare, education, 
                infrastructure, and climate action.
              </p>
              <p>
                Financial secrecy enables corruption, organized crime, and the hiding of stolen assets. 
                It undermines democracy and the rule of law, allowing the powerful to escape accountability.
              </p>
              <p>
                By fixing broken tax and financial systems, we can build fairer, more prosperous societies 
                where everyone has the opportunity to thrive.
              </p>
            </div>
          </section>

          <section className="text-center bg-primary-50 p-12 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Join the Movement</h2>
            <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
              Together, we can create tax and financial systems that work for everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/donate"
                className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
              >
                Support Our Work
              </a>
              <a
                href="/about"
                className="px-8 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
              >
                Learn More About Us
              </a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
