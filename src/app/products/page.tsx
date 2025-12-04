import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { TrendingUp, Database, FileText, BarChart3, ExternalLink } from 'lucide-react';

const products = [
  {
    title: 'Financial Secrecy Index',
    slug: 'financial-secrecy-index',
    description: 'Our ranking of the countries most complicit in enabling individuals to hide their finances from the rule of law.',
    fullDescription: 'The Financial Secrecy Index ranks jurisdictions according to their secrecy and the scale of their offshore financial activities. It is a tool for understanding global financial secrecy, tax havens and illicit financial flows.',
    icon: TrendingUp,
    color: 'bg-blue-500',
  },
  {
    title: 'Corporate Tax Haven Index',
    slug: 'corporate-tax-haven-index',
    description: 'Our ranking of the countries most complicit in enabling multinational corporations to pay less tax than they should.',
    fullDescription: 'The Corporate Tax Haven Index ranks jurisdictions by their contribution to helping multinational corporations underpay corporate income tax. It provides policymakers with the evidence they need to understand and tackle corporate tax abuse.',
    icon: BarChart3,
    color: 'bg-purple-500',
  },
  {
    title: 'State of Tax Justice',
    slug: 'state-of-tax-justice',
    description: 'How much tax is your country losing to global tax abuse every year? Our annual estimates on the cost of global corporate tax abuse and private tax evasion.',
    fullDescription: 'The State of Tax Justice report provides the definitive estimate of the scale of global tax abuse and which countries are bearing the greatest costs. Updated annually, it tracks both corporate tax abuse and private tax evasion.',
    icon: FileText,
    color: 'bg-green-500',
  },
  {
    title: 'Data Portal',
    slug: 'data-portal',
    description: 'Our one-stop-shop for data on countries\' regulations on tax and financial transparency.',
    fullDescription: 'The Tax Justice Network Data Portal provides comprehensive, up-to-date information on countries\' tax and financial transparency regulations, making it easier to compare and analyze policies across jurisdictions.',
    icon: Database,
    color: 'bg-orange-500',
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Products & Research Tools</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Comprehensive data and research tools to expose tax injustice and drive systemic change.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="space-y-12">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="md:flex">
                  <div className={`${product.color} md:w-1/3 p-12 flex items-center justify-center`}>
                    <Icon className="text-white" size={80} />
                  </div>
                  <div className="md:w-2/3 p-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{product.title}</h2>
                    <p className="text-lg text-gray-700 mb-4">{product.description}</p>
                    <p className="text-gray-600 mb-6">{product.fullDescription}</p>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      Explore {product.title}
                      <ExternalLink className="ml-2" size={18} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}
