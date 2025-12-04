import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, Clock, User } from 'lucide-react';
import { getArticleBySlug } from '@/lib/db';
import { notFound } from 'next/navigation';

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getArticleBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <article className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${
              article.category === 'press' 
                ? 'bg-red-100 text-red-700' 
                : 'bg-blue-100 text-blue-700'
            }`}>
              {article.category.toUpperCase()}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{article.title}</h1>
            <p className="text-xl text-gray-600 mb-6">{article.excerpt}</p>
            
            <div className="flex flex-wrap items-center gap-4 text-gray-600 border-t border-b border-gray-200 py-4">
              <div className="flex items-center">
                <User size={18} className="mr-2" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={18} className="mr-2" />
                <span>
                  {new Date(article.published_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              </div>
              {article.read_time && (
                <div className="flex items-center">
                  <Clock size={18} className="mr-2" />
                  <span>{article.read_time} min read</span>
                </div>
              )}
            </div>
          </div>

          {/* Featured Image */}
          <div className="aspect-video bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl mb-12 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-white text-8xl font-bold opacity-20">
              TJ
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-700 leading-relaxed space-y-4">
              {article.content.split('\n\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Tags/Categories */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Related Topics</h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                Tax Justice
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                Financial Secrecy
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                Corporate Tax
              </span>
            </div>
          </div>
        </div>
      </article>

      <Footer />
    </main>
  );
}
