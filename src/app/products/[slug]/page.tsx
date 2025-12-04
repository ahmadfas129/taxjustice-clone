import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TrendingUp, Database, FileText, BarChart3 } from 'lucide-react';
import { notFound } from 'next/navigation';

const products: Record<string, any> = {
  'financial-secrecy-index': {
    title: 'Financial Secrecy Index',
    icon: TrendingUp,
    color: 'bg-blue-500',
    description: 'Our ranking of the countries most complicit in enabling individuals to hide their finances from the rule of law.',
    content: `The Financial Secrecy Index (FSI) ranks jurisdictions according to their secrecy and the scale of their offshore financial activities. A politically neutral ranking, it is a tool for understanding global financial secrecy, tax havens and illicit financial flows.

The index ranks countries and territories based on how intensively they provide offshore financial services, weighted by how secretive they are. The index has become a key resource for campaigners, journalists, researchers and policymakers worldwide.`,
    features: [
      'Comprehensive ranking of 141 jurisdictions',
      'Updated biennially with the latest data',
      'Country-specific secrecy scores and narratives',
      'Analysis of global financial secrecy trends',
    ],
  },
  'corporate-tax-haven-index': {
    title: 'Corporate Tax Haven Index',
    icon: BarChart3,
    color: 'bg-purple-500',
    description: 'Our ranking of the countries most complicit in enabling multinational corporations to pay less tax than they should.',
    content: `The Corporate Tax Haven Index (CTHI) ranks jurisdictions by their contribution to helping multinational corporations underpay corporate income tax. It identifies the world's biggest enablers of corporate tax abuse and provides policymakers with the evidence they need to understand and tackle it.

The CTHI is the first index to rank countries systematically by the extent to which their tax and financial systems are designed to enable multinational corporations to reduce their tax liabilities in other countries.`,
    features: [
      'Ranking of major corporate tax havens',
      'Analysis of tax treaty networks',
      'Assessment of harmful tax practices',
      'Policy recommendations for reform',
    ],
  },
  'state-of-tax-justice': {
    title: 'State of Tax Justice',
    icon: FileText,
    color: 'bg-green-500',
    description: 'Annual report on the cost of global corporate tax abuse and private tax evasion.',
    content: `The State of Tax Justice report provides the definitive estimate of the scale of global tax abuse and which countries are bearing the greatest costs. Published annually, it tracks both corporate tax abuse by multinational corporations and private tax evasion by wealthy individuals.

Drawing on the latest data, the report estimates that countries are losing over $483 billion in tax a year to global tax abuse committed by multinational corporations and wealthy individuals. The report breaks down losses by country and region, showing which countries are losing the most tax revenue.`,
    features: [
      'Annual estimates of global tax abuse',
      'Country-by-country loss calculations',
      'Analysis of both corporate and private tax abuse',
      'Policy recommendations for action',
    ],
  },
  'data-portal': {
    title: 'Data Portal',
    icon: Database,
    color: 'bg-orange-500',
    description: 'One-stop-shop for data on countries\' regulations on tax and financial transparency.',
    content: `The Tax Justice Network Data Portal provides comprehensive, up-to-date information on countries' tax and financial transparency regulations. It makes it easier to compare and analyze policies across jurisdictions, supporting evidence-based advocacy and policymaking.

The portal aggregates data from multiple sources, including the Financial Secrecy Index, Corporate Tax Haven Index, and other research projects. It offers downloadable datasets, interactive visualizations, and detailed country profiles.`,
    features: [
      'Comprehensive country profiles',
      'Downloadable datasets in multiple formats',
      'Interactive data visualizations',
      'Regular updates with latest information',
    ],
  },
};

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = products[params.slug];

  if (!product) {
    notFound();
  }

  const Icon = product.icon;

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className={`${product.color} text-white py-20`}>
        <div className="container-custom">
          <div className="flex items-center mb-6">
            <div className="bg-white bg-opacity-20 p-4 rounded-lg mr-6">
              <Icon size={48} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{product.title}</h1>
              <p className="text-xl opacity-90">{product.description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none mb-12">
            {product.content.split('\n\n').map((paragraph: string, index: number) => (
              <p key={index} className="text-gray-700 mb-4">{paragraph}</p>
            ))}
          </div>

          <div className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
            <ul className="space-y-3">
              {product.features.map((feature: string, index: number) => (
                <li key={index} className="flex items-start">
                  <div className={`${product.color} w-2 h-2 rounded-full mt-2 mr-3 flex-shrink-0`}></div>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 text-center">
            <button className={`${product.color} text-white px-8 py-4 rounded-lg font-semibold text-lg hover:opacity-90 transition-opacity`}>
              Access {product.title}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
