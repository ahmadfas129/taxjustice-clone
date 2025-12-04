import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'What is tax justice?',
    answer: 'Tax justice means ensuring that tax and financial systems work fairly for everyone, not just the wealthy and powerful. It involves making sure multinational corporations and wealthy individuals pay their fair share of tax, ending financial secrecy, and using tax revenues to fund public services and reduce inequality.',
  },
  {
    question: 'What is a tax haven?',
    answer: 'A tax haven is a jurisdiction that offers low or zero taxes and high levels of financial secrecy, enabling individuals and corporations to hide wealth and avoid paying taxes in their home countries. Tax havens undermine the tax systems of other countries and facilitate corruption and money laundering.',
  },
  {
    question: 'How much money is lost to tax abuse each year?',
    answer: 'Countries lose over $480 billion annually to global tax abuse - $311 billion from corporate tax abuse by multinational corporations and $175 billion from private tax evasion by wealthy individuals. These losses deprive countries of funds needed for healthcare, education, infrastructure, and climate action.',
  },
  {
    question: 'What is financial secrecy?',
    answer: 'Financial secrecy refers to laws, regulations, and practices that allow people and companies to hide their financial affairs from authorities, regulators, and the public. This includes anonymous shell companies, secret trusts, and banking secrecy. Financial secrecy enables tax evasion, money laundering, and corruption.',
  },
  {
    question: 'What is the Financial Secrecy Index?',
    answer: 'The Financial Secrecy Index is our biennial ranking of jurisdictions based on their contribution to global financial secrecy. It combines measures of secrecy with the scale of offshore financial activity to identify which jurisdictions pose the greatest risks to global financial transparency.',
  },
  {
    question: 'How does corporate tax avoidance work?',
    answer: 'Multinational corporations use various strategies to shift profits from high-tax countries to low-tax jurisdictions, thereby reducing their overall tax bill. Common methods include transfer pricing manipulation, intellectual property schemes, and taking advantage of mismatches between different countries\' tax systems.',
  },
  {
    question: 'What is beneficial ownership transparency?',
    answer: 'Beneficial ownership transparency means knowing who really owns and controls companies and trusts. Many jurisdictions allow the creation of anonymous shell companies, making it impossible to know who benefits from their activities. Beneficial ownership registers help combat tax evasion, money laundering, and corruption.',
  },
  {
    question: 'What can I do to support tax justice?',
    answer: 'You can support tax justice by: staying informed about these issues; supporting organizations like the Tax Justice Network; contacting your political representatives to demand action on tax reform; and raising awareness in your community. You can also donate to support our research and advocacy work.',
  },
];

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-green-100 max-w-3xl">
            Find answers to common questions about tax justice and our work.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-6 group"
            >
              <summary className="flex items-center justify-between cursor-pointer font-semibold text-lg text-gray-900 list-none">
                <span>{faq.question}</span>
                <ChevronDown className="text-gray-500 group-open:rotate-180 transition-transform" size={20} />
              </summary>
              <p className="mt-4 text-gray-700 leading-relaxed">{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="mt-16 text-center bg-primary-50 p-12 rounded-xl max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-700 mb-6">
            Can&apos;t find what you&apos;re looking for? Get in touch with our team.
          </p>
          <button className="px-8 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold">
            Contact Us
          </button>
        </div>
      </div>

      <Footer />
    </main>
  );
}
