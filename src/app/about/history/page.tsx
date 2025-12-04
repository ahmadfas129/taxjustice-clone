import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const timeline = [
  {
    year: '2003',
    title: 'Foundation',
    description: 'Tax Justice Network founded by a group of tax experts and campaigners.',
  },
  {
    year: '2009',
    title: 'First Financial Secrecy Index',
    description: 'Launch of our groundbreaking Financial Secrecy Index.',
  },
  {
    year: '2015',
    title: 'Panama Papers Impact',
    description: 'Our research helps inform global response to Panama Papers revelations.',
  },
  {
    year: '2019',
    title: 'Corporate Tax Haven Index',
    description: 'Launch of first Corporate Tax Haven Index ranking enablers of corporate tax abuse.',
  },
  {
    year: '2020',
    title: 'State of Tax Justice Report',
    description: 'First annual State of Tax Justice report quantifying global tax losses.',
  },
  {
    year: '2023',
    title: 'UN Tax Convention',
    description: 'Historic UN vote to negotiate a tax convention, following years of our advocacy.',
  },
];

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our History</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Two decades of fighting for tax justice worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-4xl mx-auto">
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Journey</h2>
            <p className="text-lg text-gray-700 mb-4">
              Since 2003, the Tax Justice Network has been at the forefront of the global movement 
              for fair taxation and financial transparency. What began as a small group of tax experts 
              and campaigners has grown into a global network driving policy change worldwide.
            </p>
          </section>

          <section className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200"></div>
            
            <div className="space-y-12">
              {timeline.map((event, index) => (
                <div key={index} className="relative pl-20">
                  <div className="absolute left-0 w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                    {event.year.slice(2)}
                  </div>
                  <div className="bg-white border-2 border-primary-200 rounded-xl p-6 hover:border-primary-500 transition-colors">
                    <div className="text-sm text-primary-600 font-semibold mb-1">{event.year}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-700">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-16 bg-primary-50 p-12 rounded-xl text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Looking Ahead</h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              As we continue our work, we remain committed to our founding mission: creating tax 
              and financial systems that work for everyone, not just the wealthy and powerful.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
