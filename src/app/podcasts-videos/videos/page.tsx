import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Play, Calendar } from 'lucide-react';

const videos = [
  {
    title: 'State of Tax Justice 2025 Launch Event',
    date: '2024-11-03',
    duration: '1:15:30',
    thumbnail: 'bg-gradient-to-br from-blue-500 to-blue-700',
  },
  {
    title: 'How Financial Secrecy Works',
    date: '2024-10-15',
    duration: '8:45',
    thumbnail: 'bg-gradient-to-br from-purple-500 to-purple-700',
  },
  {
    title: 'Corporate Tax Avoidance Explained',
    date: '2024-09-28',
    duration: '12:20',
    thumbnail: 'bg-gradient-to-br from-green-500 to-green-700',
  },
  {
    title: 'The Cost of Tax Havens',
    date: '2024-09-10',
    duration: '10:15',
    thumbnail: 'bg-gradient-to-br from-orange-500 to-orange-700',
  },
  {
    title: 'UN Tax Convention Webinar',
    date: '2024-08-22',
    duration: '1:30:00',
    thumbnail: 'bg-gradient-to-br from-red-500 to-red-700',
  },
  {
    title: 'Beneficial Ownership Transparency',
    date: '2024-08-05',
    duration: '15:30',
    thumbnail: 'bg-gradient-to-br from-indigo-500 to-indigo-700',
  },
];

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Videos</h1>
          <p className="text-xl text-purple-100 max-w-3xl">
            Watch webinars, explainer videos, and recorded events on tax justice.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`aspect-video ${video.thumbnail} relative group cursor-pointer`}>
                <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 group-hover:bg-opacity-50 transition-all">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="text-purple-600 ml-1" size={28} fill="rgb(147, 51, 234)" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{video.title}</h3>
                <div className="flex items-center text-sm text-gray-500">
                  <Calendar size={14} className="mr-2" />
                  <span>{new Date(video.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-purple-50 p-12 rounded-xl">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Subscribe to Our YouTube Channel</h3>
          <p className="text-gray-700 mb-6">
            Get notified when we publish new videos and webinars.
          </p>
          <button className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold">
            Subscribe on YouTube
          </button>
        </div>
      </div>

      <Footer />
    </main>
  );
}
