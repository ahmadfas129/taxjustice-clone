'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Heart, Shield, TrendingUp, Users } from 'lucide-react';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

export default function DonatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const canceled = searchParams.get('canceled');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDonation = async () => {
    const amount = selectedAmount || parseFloat(customAmount);
    
    if (!amount || amount < 1) {
      setError('Please enter a valid donation amount (minimum $1)');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe Checkout
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Support Our Work</h1>
          <p className="text-xl text-primary-100 max-w-3xl">
            Your donation helps us fight for tax justice and financial transparency worldwide.
          </p>
        </div>
      </div>

      <div className="container-custom py-16">
        <div className="max-w-5xl mx-auto">
          <section className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Donate?</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              We rely on donations from people like you to fund our independent research, advocacy, 
              and campaigns for fair tax systems. Every contribution makes a difference.
            </p>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <div className="bg-blue-50 p-6 rounded-xl text-center">
              <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Research</h3>
              <p className="text-sm text-gray-600">Fund groundbreaking research exposing tax abuse</p>
            </div>

            <div className="bg-green-50 p-6 rounded-xl text-center">
              <div className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Advocacy</h3>
              <p className="text-sm text-gray-600">Support our policy advocacy for tax reform</p>
            </div>

            <div className="bg-purple-50 p-6 rounded-xl text-center">
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Education</h3>
              <p className="text-sm text-gray-600">Help us educate the public about tax justice</p>
            </div>

            <div className="bg-orange-50 p-6 rounded-xl text-center">
              <div className="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={28} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Impact</h3>
              <p className="text-sm text-gray-600">Drive real change in tax and financial systems</p>
            </div>
          </div>

          <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white p-12 rounded-2xl mb-16">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Make a Donation</h2>
              <p className="text-primary-100">Choose an amount or enter your own</p>
              {canceled && (
                <div className="mt-4 bg-yellow-500 text-yellow-900 px-4 py-2 rounded-lg">
                  Payment was canceled. You can try again below.
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[25, 50, 100, 250].map((amount) => (
                <button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                  className={`font-bold py-4 px-6 rounded-lg transition-all duration-300 hover:scale-105 ${
                    selectedAmount === amount
                      ? 'bg-white text-primary-600'
                      : 'bg-white bg-opacity-20 hover:bg-opacity-30 text-white'
                  }`}
                >
                  ${amount}
                </button>
              ))}
            </div>

            <div className="mb-6">
              <label className="block text-sm mb-2">Or enter a custom amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  placeholder="0.00"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </div>

            {error && (
              <div className="mb-4 bg-red-500 text-white px-4 py-2 rounded-lg">
                {error}
              </div>
            )}

            <button
              onClick={handleDonation}
              disabled={loading}
              className="w-full bg-white text-primary-600 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Processing...' : 'Donate Now'}
            </button>

            <p className="text-center text-sm text-primary-100 mt-6">
              Secure payment powered by Stripe. Donations are tax-deductible where applicable.
            </p>
          </section>

          <section className="bg-gray-50 p-8 rounded-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Other Ways to Support</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Monthly Giving:</strong> Become a sustaining donor with regular monthly contributions</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Corporate Partnerships:</strong> Partner with us on research or campaigns</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Legacy Gifts:</strong> Include us in your will to support tax justice for future generations</span>
              </li>
              <li className="flex items-start">
                <span className="text-primary-600 mr-2">•</span>
                <span><strong>Volunteer:</strong> Contribute your time and skills to our mission</span>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
