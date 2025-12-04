import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Globe2, MapPin } from 'lucide-react';

const regions = [
  {
    name: 'Africa',
    countries: 15,
    description: 'Tax Justice Network Africa leads our work across the continent.',
  },
  {
    name: 'Asia Pacific',
    countries: 12,
    description: 'Strong networks in South and Southeast Asia.',
  },
  {
    name: 'Europe',
    countries: 20,
    description: 'Partnerships across European civil society organizations.',
  },
  {
    name: 'Latin America',
    countries: 10,
    description: 'Growing movement for tax justice across the region.',
  },
  {
    name: 'North America',
    countries: 2,
    description: 'Collaboration with US and Canadian partners.',
  },
];

export default function GlobalNetworkPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Global Network</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Working with partners in over 50 countries to advance tax justice worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-5xl mx-auto">
          <section className="mb-16 text-center">
            <div className="bg-primary-50 rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6">
              <Globe2 className="text-primary-600" size={64} />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">A Truly Global Movement</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              The Tax Justice Network works with civil society organizations, researchers, journalists, 
              and policymakers around the world. Together, we form a powerful coalition for change.
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {regions.map((region, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center mb-4">
                  <MapPin className="text-primary-600 mr-2" size={24} />
                  <h3 className="text-xl font-bold text-gray-900">{region.name}</h3>
                </div>
                <div className="text-3xl font-bold text-primary-600 mb-2">{region.countries}+</div>
                <div className="text-sm text-gray-500 mb-3">Countries</div>
                <p className="text-gray-700">{region.description}</p>
              </div>
            ))}
          </section>

          <section className="bg-gray-50 p-12 rounded-xl">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Partner With Us</h2>
            <div className="space-y-4 text-gray-700 mb-8">
              <p>
                We collaborate with organizations working on tax justice, anti-corruption, development, 
                human rights, and climate justice.
              </p>
              <p>
                Our network includes national tax justice coalitions, research institutions, advocacy 
                groups, and grassroots movements.
              </p>
              <p>
                Together, we share research, coordinate campaigns, and amplify each other&apos;s voices 
                to drive systemic change.
              </p>
            </div>
            <button className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold">
              Join Our Network
            </button>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
