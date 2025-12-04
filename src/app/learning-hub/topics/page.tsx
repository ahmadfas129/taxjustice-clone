import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

const topics = [
  { title: 'Corporate Tax Avoidance', slug: 'corporate-tax-avoidance' },
  { title: 'Financial Secrecy', slug: 'financial-secrecy' },
  { title: 'Tax Havens', slug: 'tax-havens' },
  { title: 'Transfer Pricing', slug: 'transfer-pricing' },
  { title: 'Beneficial Ownership', slug: 'beneficial-ownership' },
  { title: 'Tax Treaties', slug: 'tax-treaties' },
  { title: 'Country-by-Country Reporting', slug: 'country-by-country-reporting' },
  { title: 'Wealth Inequality', slug: 'wealth-inequality' },
  { title: 'Public Services Funding', slug: 'public-services-funding' },
];

export default function TopicsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Topics</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Explore key concepts and issues in tax justice and financial transparency.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/learning-hub/topics/${topic.slug}`}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
                {topic.title}
              </h3>
              <p className="text-gray-600">Learn more about {topic.title.toLowerCase()}</p>
            </Link>
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
