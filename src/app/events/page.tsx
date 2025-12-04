import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar, MapPin, Clock } from 'lucide-react';

const upcomingEvents = [
  {
    title: 'UN Tax Convention: What\'s Next?',
    date: '2025-01-15',
    time: '14:00 UTC',
    location: 'Online Webinar',
    description: 'Join our experts for a discussion on the latest developments in UN tax convention negotiations.',
  },
  {
    title: 'Tax Justice Week 2025',
    date: '2025-02-10',
    time: 'All Week',
    location: 'Global',
    description: 'A week of action and advocacy for fair tax systems worldwide.',
  },
  {
    title: 'Corporate Tax Reform Summit',
    date: '2025-03-05',
    time: '09:00 - 17:00 GMT',
    location: 'London, UK',
    description: 'Annual summit bringing together policymakers, civil society, and experts.',
  },
];

const pastEvents = [
  {
    title: 'State of Tax Justice 2025 Launch',
    date: '2024-11-03',
    type: 'Report Launch',
  },
  {
    title: 'Financial Secrecy Index 2024 Release',
    date: '2024-05-20',
    type: 'Index Launch',
  },
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Events</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Join us at upcoming events and webinars on tax justice and financial transparency.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Upcoming Events</h2>
          <div className="space-y-6">
            {upcomingEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{event.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="mr-2" size={20} />
                    <span>{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="mr-2" size={20} />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="mr-2" size={20} />
                    <span>{event.location}</span>
                  </div>
                </div>
                <p className="text-gray-700 mb-6">{event.description}</p>
                <button className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Past Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEvents.map((event, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-6"
              >
                <div className="text-sm text-gray-500 mb-2">{event.type}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{event.title}</h3>
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar className="mr-2" size={16} />
                  <span>{new Date(event.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
