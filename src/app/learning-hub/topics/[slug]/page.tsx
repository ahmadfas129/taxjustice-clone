import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { BookOpen, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const topicsData: { [key: string]: { title: string; content: string[] } } = {
  'corporate-tax-avoidance': {
    title: 'Corporate Tax Avoidance',
    content: [
      'Corporate tax avoidance refers to the legal methods that multinational corporations use to minimize their tax obligations. While technically legal, these practices often exploit loopholes in tax systems and undermine the tax base of countries worldwide.',
      'Multinational corporations shift profits from high-tax jurisdictions to low-tax jurisdictions through various mechanisms including transfer pricing manipulation, intellectual property schemes, and debt loading.',
      'The scale of corporate tax avoidance is massive. Countries lose an estimated $245 billion annually to profit shifting by multinational corporations.',
      'Common strategies include: establishing subsidiaries in tax havens, exploiting mismatches between different countries\' tax systems, using complex corporate structures to obscure beneficial ownership, and lobbying for favorable tax policies.',
    ],
  },
  'financial-secrecy': {
    title: 'Financial Secrecy',
    content: [
      'Financial secrecy refers to laws, regulations, and practices that allow individuals and entities to hide their financial affairs from authorities and the public.',
      'Secrecy jurisdictions, often called "tax havens," provide various secrecy mechanisms including anonymous shell companies, secret trusts, and banking secrecy.',
      'Financial secrecy enables tax evasion, money laundering, corruption, and other financial crimes. It undermines democracy, the rule of law, and economic development.',
      'The Tax Justice Network\'s Financial Secrecy Index ranks jurisdictions by their contribution to global financial secrecy, considering both the scale of their offshore financial sectors and the degree of secrecy they provide.',
    ],
  },
  'tax-havens': {
    title: 'Tax Havens',
    content: [
      'Tax havens are jurisdictions that offer low or zero taxes and high levels of financial secrecy, enabling individuals and corporations to avoid paying taxes in their home countries.',
      'Key characteristics include: minimal or zero taxation, lack of transparency, lack of genuine economic activity requirements, and strong secrecy laws.',
      'Major tax havens include Switzerland, Cayman Islands, Luxembourg, British Virgin Islands, and the Netherlands.',
      'Tax havens cost countries over $480 billion annually in lost tax revenues, money that could fund healthcare, education, infrastructure, and climate action.',
    ],
  },
  'transfer-pricing': {
    title: 'Transfer Pricing',
    content: [
      'Transfer pricing refers to the prices charged for transactions between related entities within a multinational corporation group.',
      'While transfer pricing is a legitimate business practice, it\'s widely abused for tax avoidance. Companies manipulate these prices to shift profits to low-tax jurisdictions.',
      'For example, a subsidiary in a high-tax country might pay inflated prices to a subsidiary in a tax haven for intellectual property rights or services.',
      'Proper transfer pricing rules require that transactions between related entities be conducted at arm\'s length - at prices that would apply between unrelated parties.',
    ],
  },
  'beneficial-ownership': {
    title: 'Beneficial Ownership',
    content: [
      'Beneficial ownership refers to the natural persons who ultimately own, control, or benefit from a company or trust, even if the legal ownership is in another name.',
      'Anonymous shell companies allow criminals, corrupt politicians, and tax evaders to hide their identity and the origin of their wealth.',
      'Beneficial ownership transparency - requiring companies to disclose their real owners - is crucial for combating money laundering, tax evasion, and corruption.',
      'Many jurisdictions now require beneficial ownership registers, though implementation varies widely and many secrecy jurisdictions still allow anonymous ownership.',
    ],
  },
  'tax-treaties': {
    title: 'Tax Treaties',
    content: [
      'Tax treaties are bilateral agreements between countries that determine which country has the right to tax various types of income.',
      'While intended to prevent double taxation and promote trade, tax treaties are often exploited through "treaty shopping" - routing investments through countries with favorable treaties.',
      'Many developing countries have signed tax treaties that significantly reduce their ability to tax income from foreign investors, costing them billions in revenue.',
      'There\'s growing recognition that the current tax treaty system disproportionately benefits wealthy countries and needs fundamental reform.',
    ],
  },
  'country-by-country-reporting': {
    title: 'Country-by-Country Reporting',
    content: [
      'Country-by-Country Reporting (CbCR) requires multinational corporations to report financial information separately for each jurisdiction where they operate.',
      'This transparency measure helps tax authorities identify profit shifting and assess transfer pricing risks.',
      'Public CbCR would allow civil society, journalists, and citizens to scrutinize multinational corporations\' tax practices.',
      'Currently, CbCR is only shared confidentially between tax authorities. Campaigners are pushing for public CbCR to increase accountability.',
    ],
  },
  'wealth-inequality': {
    title: 'Wealth Inequality',
    content: [
      'Wealth inequality refers to the unequal distribution of assets among individuals in a society. Global wealth inequality has reached extreme levels.',
      'The richest 1% now own more wealth than the bottom 95% of humanity combined. Tax systems often exacerbate rather than reduce this inequality.',
      'Wealth taxes, progressive income taxes, and inheritance taxes can help redistribute wealth and fund public services.',
      'Tax avoidance and evasion by the wealthy further worsens inequality, as the rich shift the tax burden onto ordinary workers and middle-class families.',
    ],
  },
  'public-services-funding': {
    title: 'Public Services Funding',
    content: [
      'Tax revenues are essential for funding public services like healthcare, education, infrastructure, and social protection.',
      'When corporations and wealthy individuals avoid taxes, governments must either cut services, increase taxes on ordinary people, or increase debt.',
      'Tax justice is fundamental to ensuring adequate public services funding. Fair taxation ensures everyone contributes according to their ability.',
      'The COVID-19 pandemic highlighted the critical importance of well-funded public services and the dangers of decades of underfunding driven partly by tax avoidance.',
    ],
  },
};

export default function TopicDetailPage({ params }: { params: { slug: string } }) {
  const topic = topicsData[params.slug];

  if (!topic) {
    return (
      <main className="min-h-screen bg-white">
        <Navbar />
        <div className="container-custom py-16 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Topic Not Found</h1>
          <Link href="/learning-hub/topics" className="text-primary-600 hover:text-primary-700">
            ← Back to Topics
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container-custom">
          <Link 
            href="/learning-hub/topics"
            className="inline-flex items-center text-blue-100 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Topics
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{topic.title}</h1>
          <div className="flex items-center space-x-2 text-blue-100">
            <BookOpen size={20} />
            <span>Learning Hub</span>
          </div>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {topic.content.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-700 mb-6 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 bg-primary-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Learn More</h3>
            <p className="text-gray-700 mb-6">
              Explore our research and resources on {topic.title.toLowerCase()}.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/research/reports"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
              >
                View Research Reports
              </Link>
              <Link
                href="/learning-hub/collections"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-600 text-primary-600 rounded-lg hover:bg-primary-50 transition-colors font-semibold"
              >
                Browse Collections
              </Link>
            </div>
          </div>

          <div className="mt-8">
            <Link
              href="/learning-hub/topics"
              className="inline-flex items-center text-primary-600 hover:text-primary-700 font-semibold"
            >
              <ArrowLeft size={20} className="mr-2" />
              Back to All Topics
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}

// Generate static params for all topics
export async function generateStaticParams() {
  return Object.keys(topicsData).map((slug) => ({
    slug,
  }));
}
