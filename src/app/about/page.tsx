import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Target, Users, Globe, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Tax Justice Network</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            We believe our tax and financial systems are our most powerful tools for creating a just society.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700 mb-4">
              The Tax Justice Network believes our tax and financial systems are our most powerful tools 
              for creating a just society that gives equal weight to the needs of everyone. But under pressure 
              from corporate giants and the super-rich, our governments have programmed these systems to 
              prioritise the wealthiest over everybody else, wiring financial secrecy and tax havens into 
              the core of our global economy.
            </p>
            <p className="text-lg text-gray-700">
              This fuels inequality, fosters corruption and undermines democracy. We work to repair these 
              injustices by inspiring and equipping people and governments to reprogramme their tax and 
              financial systems.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="bg-blue-50 p-6 rounded-xl">
              <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Target className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Focus</h3>
              <p className="text-gray-700">
                We focus on exposing tax injustice and driving systemic change through research, 
                advocacy, and international collaboration.
              </p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl">
              <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Team</h3>
              <p className="text-gray-700">
                A global network of researchers, advocates, and policy experts working together 
                to create a fairer tax system for all.
              </p>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl">
              <div className="bg-purple-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Global Impact</h3>
              <p className="text-gray-700">
                Our research and advocacy have influenced tax policy reforms across multiple 
                countries and international organizations.
              </p>
            </div>

            <div className="bg-orange-50 p-6 rounded-xl">
              <div className="bg-orange-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Driving Change</h3>
              <p className="text-gray-700">
                Through evidence-based research and compelling storytelling, we shift public 
                opinion and hold decision-makers accountable.
              </p>
            </div>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What We Do</h2>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="bg-primary-500 w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  <strong>Research:</strong> We produce groundbreaking research on tax havens, 
                  financial secrecy, and corporate tax avoidance.
                </p>
              </li>
              <li className="flex items-start">
                <div className="bg-primary-500 w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  <strong>Advocacy:</strong> We campaign for policy changes at national and 
                  international levels to create fairer tax systems.
                </p>
              </li>
              <li className="flex items-start">
                <div className="bg-primary-500 w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  <strong>Education:</strong> We raise public awareness about tax injustice and 
                  its impact on society.
                </p>
              </li>
              <li className="flex items-start">
                <div className="bg-primary-500 w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <p className="text-gray-700">
                  <strong>Collaboration:</strong> We work with civil society organizations, 
                  journalists, and policymakers worldwide.
                </p>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
