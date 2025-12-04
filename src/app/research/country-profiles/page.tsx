import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Search } from 'lucide-react';

const countries = [
  'United States', 'United Kingdom', 'Switzerland', 'Cayman Islands', 'Luxembourg',
  'Hong Kong', 'Singapore', 'Netherlands', 'Ireland', 'Bermuda',
  'Jersey', 'British Virgin Islands', 'Germany', 'France', 'Japan',
];

export default function CountryProfilesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Country Profiles</h1>
          <p className="text-xl text-green-100 max-w-3xl">
            Detailed analysis of tax and financial transparency in countries worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search for a country..."
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {countries.map((country) => (
              <button
                key={country}
                className="text-left p-4 border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all duration-300"
              >
                <h3 className="font-semibold text-gray-900">{country}</h3>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              Select a country to view detailed tax and financial transparency data
            </p>
            <button className="text-primary-600 hover:text-primary-700 font-semibold">
              View All Countries →
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
