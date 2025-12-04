import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail, Linkedin } from 'lucide-react';

const team = [
  {
    name: 'Alex Cobham',
    role: 'Chief Executive',
    bio: 'Leading our global advocacy and research efforts.',
  },
  {
    name: 'Markus Meinzer',
    role: 'Director of Financial Secrecy Index',
    bio: 'Overseeing our flagship Financial Secrecy Index.',
  },
  {
    name: 'Moran Harari',
    role: 'Senior Advocacy Manager',
    bio: 'Coordinating our policy advocacy campaigns.',
  },
  {
    name: 'Liz Nelson',
    role: 'Communications Director',
    bio: 'Managing our global communications strategy.',
  },
  {
    name: 'Alvin Mosioma',
    role: 'Director, Tax Justice Network Africa',
    bio: 'Leading our work across the African continent.',
  },
  {
    name: 'Dereje Alemayehu',
    role: 'Advocacy Coordinator',
    bio: 'Coordinating advocacy across multiple campaigns.',
  },
];

export default function TeamPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Team</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Meet the people driving the fight for tax justice worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full mb-6 flex items-center justify-center text-white text-3xl font-bold">
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
              <div className="text-primary-600 font-semibold mb-3">{member.role}</div>
              <p className="text-gray-600 mb-4">{member.bio}</p>
              <div className="flex space-x-3">
                <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                  <Mail size={18} className="text-gray-600" />
                </button>
                <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                  <Linkedin size={18} className="text-gray-600" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-16 bg-white p-12 rounded-xl max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Join Our Team</h2>
          <p className="text-lg text-gray-700 text-center mb-8">
            We&apos;re always looking for talented, passionate people to join our mission. 
            Check our current opportunities or get in touch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold">
              View Open Positions
            </button>
            <button className="px-8 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-semibold">
              Contact Us
            </button>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
