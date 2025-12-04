import Link from 'next/link';
import { ExternalLink, TrendingUp, Database, FileText, BarChart3 } from 'lucide-react';

const products = [
  {
    title: 'Financial Secrecy Index',
    description: 'Our ranking of the countries most complicit in enabling individuals to hide their finances from the rule of law.',
    icon: TrendingUp,
    url: '/products/financial-secrecy-index',
    color: 'bg-blue-500',
  },
  {
    title: 'Corporate Tax Haven Index',
    description: 'Our ranking of the countries most complicit in enabling multinational corporations to pay less tax than they should.',
    icon: BarChart3,
    url: '/products/corporate-tax-haven-index',
    color: 'bg-purple-500',
  },
  {
    title: 'State of Tax Justice',
    description: 'How much tax is your country losing to global tax abuse every year? Our annual estimates on the cost of global corporate tax abuse and private tax evasion.',
    icon: FileText,
    url: '/products/state-of-tax-justice',
    color: 'bg-green-500',
  },
  {
    title: 'Data Portal',
    description: 'Our one-stop-shop for data on countries\' regulations on tax and financial transparency.',
    icon: Database,
    url: '/products/data-portal',
    color: 'bg-orange-500',
  },
];

export default function ProductsSection() {
  return (
    <section className="py-16 lg:py-24 bg-gray-50">
      <div className="container-custom">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Products & Research
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools and research to expose tax injustice and drive change
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon;
            return (
              <Link
                key={index}
                href={product.url}
                className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-primary-500"
              >
                <div className="flex items-start space-x-4">
                  <div className={`${product.color} p-3 rounded-lg text-white flex-shrink-0`}>
                    <Icon size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                      <span>Learn more</span>
                      <ExternalLink className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
