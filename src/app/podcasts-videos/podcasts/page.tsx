import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Play, Calendar, Clock } from 'lucide-react';

const episodes = [
  {
    title: 'The UN Tax Convention: A Historic Opportunity',
    date: '2024-11-15',
    duration: '42 min',
    description: 'Exploring the potential of the UN tax convention to reshape global tax governance.',
  },
  {
    title: 'Corporate Tax Havens Explained',
    date: '2024-10-28',
    duration: '35 min',
    description: 'Understanding how multinational corporations use tax havens to avoid paying their fair share.',
  },
  {
    title: 'Financial Secrecy and Corruption',
    date: '2024-10-10',
    duration: '38 min',
    description: 'How financial secrecy enables corruption and undermines democracy.',
  },
  {
    title: 'Tax Justice and Climate Finance',
    date: '2024-09-22',
    duration: '45 min',
    description: 'The role of fair taxation in funding climate action and reparations.',
  },
];

export default function PodcastsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Podcasts</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            In-depth conversations on tax justice with experts, policymakers, and advocates.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto space-y-6">
          {episodes.map((episode, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start space-x-6">
                <button className="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                  <Play className="text-white ml-1" size={24} fill="white" />
                </button>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{episode.title}</h3>
                  <p className="text-gray-600 mb-4">{episode.description}</p>
                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-2" />
                      <span>{new Date(episode.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-2" />
                      <span>{episode.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center bg-blue-50 p-12 rounded-xl max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Subscribe to Our Podcast</h3>
          <p className="text-gray-700 mb-6">
            Get the latest episodes delivered to your favorite podcast app.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Apple Podcasts
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Spotify
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
              Google Podcasts
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
