import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Mic, Video } from 'lucide-react';

export default function PodcastsVideosPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Podcasts & Videos</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Engage with tax justice issues through our podcasts, webinars, and video content.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <Link
            href="/podcasts-videos/podcasts"
            className="group bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-2xl p-12 hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <div className="bg-white bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <Mic size={40} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Podcasts</h2>
            <p className="text-blue-100 mb-6">
              Listen to in-depth discussions with experts on tax justice, financial secrecy, and global inequality.
            </p>
            <div className="text-white font-semibold flex items-center">
              <span>Browse Podcasts</span>
              <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
            </div>
          </Link>

          <Link
            href="/podcasts-videos/videos"
            className="group bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-2xl p-12 hover:shadow-2xl transition-all duration-300 hover:scale-105"
          >
            <div className="bg-white bg-opacity-20 w-20 h-20 rounded-full flex items-center justify-center mb-6">
              <Video size={40} />
            </div>
            <h2 className="text-3xl font-bold mb-4">Videos</h2>
            <p className="text-purple-100 mb-6">
              Watch webinars, explainer videos, and recorded events on tax justice issues.
            </p>
            <div className="text-white font-semibold flex items-center">
              <span>Watch Videos</span>
              <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
            </div>
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
