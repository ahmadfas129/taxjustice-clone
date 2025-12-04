import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Target, Compass, Zap } from 'lucide-react';

export default function StrategicFrameworkPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Strategic Framework</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Our roadmap for achieving tax justice worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700">
              To promote tax justice and combat financial secrecy through research, advocacy, 
              and collaboration, ensuring tax and financial systems serve the needs of all people.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-blue-50 p-8 rounded-xl">
              <div className="bg-blue-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Target className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Goals</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• End financial secrecy</li>
                <li>• Stop corporate tax abuse</li>
                <li>• Promote fair taxation</li>
                <li>• Build global coalitions</li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-xl">
              <div className="bg-green-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Compass className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Independence</li>
                <li>• Evidence-based</li>
                <li>• Collaborative</li>
                <li>• Inclusive</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-8 rounded-xl">
              <div className="bg-purple-500 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-white" size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Approach</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Rigorous research</li>
                <li>• Policy advocacy</li>
                <li>• Public engagement</li>
                <li>• Global networks</li>
              </ul>
            </div>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Strategic Priorities 2024-2027</h2>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">1. Strengthen Global Tax Governance</h4>
                <p className="text-gray-700">
                  Advocate for a UN tax convention and stronger international tax cooperation.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">2. Combat Financial Secrecy</h4>
                <p className="text-gray-700">
                  Push for beneficial ownership transparency and automatic information exchange.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">3. End Corporate Tax Abuse</h4>
                <p className="text-gray-700">
                  Campaign for effective minimum corporate tax rates and country-by-country reporting.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2">4. Promote Progressive Taxation</h4>
                <p className="text-gray-700">
                  Support wealth taxes and progressive reforms to reduce inequality.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
