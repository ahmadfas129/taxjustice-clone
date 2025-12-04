import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Download, Calendar } from 'lucide-react';

const reports = [
  {
    title: 'The State of Tax Justice 2025',
    date: '2025-11-03',
    description: 'Our annual report tracking global tax abuse and identifying which countries are losing the most.',
    category: 'Annual Report',
  },
  {
    title: 'Financial Secrecy Index 2024',
    date: '2024-05-20',
    description: 'Ranking jurisdictions by their contribution to global financial secrecy.',
    category: 'Index',
  },
  {
    title: 'Corporate Tax Haven Index 2023',
    date: '2023-09-18',
    description: 'Identifying the world\'s biggest enablers of corporate tax abuse.',
    category: 'Index',
  },
  {
    title: 'The Costs of Tax Abuse',
    date: '2024-08-15',
    description: 'Estimating the economic and social costs of global tax abuse.',
    category: 'Research Brief',
  },
  {
    title: 'Beneficial Ownership Transparency',
    date: '2024-06-10',
    description: 'Progress and challenges in implementing beneficial ownership registers worldwide.',
    category: 'Policy Paper',
  },
];

export default function ResearchReportsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Research Reports</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            In-depth analysis and evidence-based research on tax justice issues.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="space-y-6">
          {reports.map((report, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1 mb-4 md:mb-0">
                  <div className="text-sm text-primary-600 font-semibold mb-2">{report.category}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{report.title}</h3>
                  <p className="text-gray-600 mb-3">{report.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar size={16} className="mr-2" />
                    <span>{new Date(report.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="#"
                    className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
                  >
                    <Download size={18} className="mr-2" />
                    Download
                  </Link>
                  <Link
                    href="#"
                    className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-primary-600 hover:text-primary-600 transition-colors font-semibold"
                  >
                    Read More
                  </Link>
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
