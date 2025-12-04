import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { BookOpen, Layers, HelpCircle, ArrowRight } from 'lucide-react';

export default function LearningHubPage() {
  const sections = [
    {
      title: 'Topics',
      description: 'Explore key issues in tax justice, financial secrecy, and global taxation.',
      icon: BookOpen,
      href: '/learning-hub/topics',
      color: 'bg-blue-500',
    },
    {
      title: 'Collections',
      description: 'Curated resources on specific themes and campaigns.',
      icon: Layers,
      href: '/learning-hub/collections',
      color: 'bg-purple-500',
    },
    {
      title: 'FAQs',
      description: 'Answers to frequently asked questions about tax justice.',
      icon: HelpCircle,
      href: '/learning-hub/faqs',
      color: 'bg-green-500',
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Learning Hub</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Your comprehensive resource for understanding tax justice and financial transparency.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.title}
                href={section.href}
                className="group bg-white border border-gray-200 rounded-xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`${section.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {section.title}
                </h2>
                <p className="text-gray-600 mb-4">{section.description}</p>
                <div className="flex items-center text-primary-600 font-semibold">
                  <span>Explore</span>
                  <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
                </div>
              </Link>
            );
          })}
        </div>

        <section className="bg-gray-50 p-12 rounded-xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Why Learn About Tax Justice?</h2>
          <div className="max-w-3xl mx-auto space-y-4 text-gray-700">
            <p>
              Tax and financial systems shape our societies in profound ways. Understanding how they work 
              - and how they can be manipulated - is essential for anyone who cares about fairness, 
              democracy, and the future of our communities.
            </p>
            <p>
              Our Learning Hub provides accessible, evidence-based resources to help you understand 
              complex issues like corporate tax avoidance, financial secrecy, and tax haven networks.
            </p>
            <p>
              Whether you&apos;re a student, journalist, policymaker, or concerned citizen, you&apos;ll find 
              the information and tools you need to engage with these critical issues.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
