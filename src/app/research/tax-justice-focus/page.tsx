import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BookOpen, Calendar } from 'lucide-react';

const issues = [
  {
    title: 'Tax Justice Focus Vol. 8, Issue 2',
    date: '2024-10-01',
    theme: 'Climate Finance and Tax Justice',
    articles: 5,
  },
  {
    title: 'Tax Justice Focus Vol. 8, Issue 1',
    date: '2024-06-01',
    theme: 'The Future of Global Tax Governance',
    articles: 6,
  },
  {
    title: 'Tax Justice Focus Vol. 7, Issue 4',
    date: '2024-02-01',
    theme: 'Beneficial Ownership Transparency',
    articles: 4,
  },
];

export default function TaxJusticeFocusPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Tax Justice Focus</h1>
          <p className="text-xl text-orange-100 max-w-3xl">
            Our journal featuring cutting-edge research and analysis from experts worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <p className="text-lg text-gray-700">
              Tax Justice Focus is our quarterly journal featuring original research, policy analysis, 
              and commentary on tax justice issues from leading experts and practitioners worldwide.
            </p>
          </div>

          <div className="space-y-6">
            {issues.map((issue, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-start space-x-6">
                  <div className="bg-orange-100 p-4 rounded-lg flex-shrink-0">
                    <BookOpen className="text-orange-600" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{issue.title}</h3>
                    <p className="text-lg text-primary-600 font-semibold mb-3">{issue.theme}</p>
                    <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Calendar size={16} className="mr-2" />
                        <span>{new Date(issue.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long' })}</span>
                      </div>
                      <span>{issue.articles} articles</span>
                    </div>
                    <button className="text-primary-600 hover:text-primary-700 font-semibold">
                      Read Issue →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-orange-50 p-8 rounded-xl text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Submit to Tax Justice Focus</h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              We welcome submissions from researchers, practitioners, and advocates working on tax justice issues.
            </p>
            <button className="px-8 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-semibold">
              Submission Guidelines
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
