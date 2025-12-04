import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { TrendingUp, BarChart3, FileText, Database } from 'lucide-react';

const tools = [
  {
    title: 'Financial Secrecy Index',
    description: 'Our ranking of the countries most complicit in enabling individuals to hide their finances from the rule of law.',
    icon: TrendingUp,
    color: 'bg-blue-500',
    href: '/products/financial-secrecy-index',
  },
  {
    title: 'Corporate Tax Haven Index',
    description: 'Our ranking of the countries most complicit in enabling multinational corporations to pay less tax than they should.',
    icon: BarChart3,
    color: 'bg-purple-500',
    href: '/products/corporate-tax-haven-index',
  },
  {
    title: 'State of Tax Justice',
    description: 'Annual estimates on the cost of global corporate tax abuse and private tax evasion.',
    icon: FileText,
    color: 'bg-green-500',
    href: '/products/state-of-tax-justice',
  },
  {
    title: 'Data Portal',
    description: 'Our one-stop-shop for data on countries\' regulations on tax and financial transparency.',
    icon: Database,
    color: 'bg-orange-500',
    href: '/products/data-portal',
  },
];

export default function IndexesToolsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Indexes & Tools</h1>
          <p className="text-xl text-purple-100 max-w-3xl">
            Data-driven tools for tracking and exposing tax abuse and financial secrecy.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className={`${tool.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {tool.title}
                </h2>
                <p className="text-gray-600">{tool.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}
