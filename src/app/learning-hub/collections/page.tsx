import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Folder } from 'lucide-react';

const collections = [
  {
    title: 'Introduction to Tax Justice',
    description: 'Essential resources for understanding the basics of tax justice and why it matters.',
    itemCount: 12,
  },
  {
    title: 'Corporate Tax Abuse',
    description: 'How multinational corporations avoid taxes and what can be done about it.',
    itemCount: 18,
  },
  {
    title: 'Financial Secrecy Explained',
    description: 'Understanding how financial secrecy enables tax evasion and corruption.',
    itemCount: 15,
  },
  {
    title: 'UN Tax Convention',
    description: 'Resources on the historic UN tax convention negotiations.',
    itemCount: 8,
  },
  {
    title: 'Climate Finance & Tax Justice',
    description: 'How fair taxation can fund climate action and reparations.',
    itemCount: 10,
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Collections</h1>
          <p className="text-xl text-purple-100 max-w-3xl">
            Curated resources organized by theme and campaign.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="space-y-6">
          {collections.map((collection, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
                  <Folder className="text-purple-600" size={28} />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{collection.title}</h2>
                  <p className="text-gray-600 mb-3">{collection.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{collection.itemCount} resources</span>
                    <button className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                      View Collection →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
