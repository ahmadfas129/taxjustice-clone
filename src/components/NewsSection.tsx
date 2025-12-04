import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { getAllArticles } from '@/lib/db';

export default function NewsSection() {
  const articles = getAllArticles(6);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Latest News & Research
            </h2>
            <p className="text-lg text-gray-600">
              Stay updated with our latest findings and press releases
            </p>
          </div>
          <Link
            href="/news"
            className="hidden md:flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            View all
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/news/${article.slug}`}
              className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-video bg-gradient-to-br from-primary-500 to-primary-700 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center text-white text-6xl font-bold opacity-20">
                  TJ
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    article.category === 'press' 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {article.category.toUpperCase()}
                  </span>
                  <span className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    {new Date(article.published_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">{article.author}</span>
                  {article.read_time && (
                    <span className="flex items-center text-gray-500">
                      <Clock size={14} className="mr-1" />
                      {article.read_time} min read
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link
            href="/news"
            className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors"
          >
            View all news
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
