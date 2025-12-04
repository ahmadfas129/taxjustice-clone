import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { FileText, Globe, BarChart, Focus } from 'lucide-react';

export default function ResearchPage() {
  const sections = [
    {
      title: 'Reports',
      description: 'In-depth research reports on tax justice and financial transparency.',
      icon: FileText,
      href: '/research/reports',
      color: 'bg-blue-500',
    },
    {
      title: 'Country Profiles',
      description: 'Detailed analysis of individual countries\' tax and financial systems.',
      icon: Globe,
      href: '/research/country-profiles',
      color: 'bg-green-500',
    },
    {
      title: 'Indexes & Tools',
      description: 'Our flagship indexes ranking financial secrecy and corporate tax havens.',
      icon: BarChart,
      href: '/research/indexes-tools',
      color: 'bg-purple-500',
    },
    {
      title: 'Tax Justice Focus',
      description: 'Our journal featuring cutting-edge research and analysis.',
      icon: Focus,
      href: '/research/tax-justice-focus',
      color: 'bg-orange-500',
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Research</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Evidence-based research exposing tax injustice and driving policy change worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.title}
                href={section.href}
                className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300"
              >
                <div className={`${section.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {section.title}
                </h2>
                <p className="text-gray-600">{section.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      <Footer />
    </main>
  );
}
