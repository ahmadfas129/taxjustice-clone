'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, LogOut, LayoutDashboard, ChevronDown, Shield, Globe } from 'lucide-react';
import { useState } from 'react';
import taxjusticeLogo from '@/lib/taxjustice.jpg';

const menuItems = [
  {
    label: 'What we\'re fighting for',
    href: '/fighting-for',
  },
  {
    label: 'Learning Hub',
    href: '/learning-hub',
    submenu: [
      { label: 'Topics', href: '/learning-hub/topics' },
      { label: 'Collections', href: '/learning-hub/collections' },
      { label: 'FAQs', href: '/learning-hub/faqs' },
    ],
  },
  {
    label: 'Research',
    href: '/research',
    submenu: [
      { label: 'Reports', href: '/research/reports' },
      { label: 'Country profiles', href: '/research/country-profiles' },
      { label: 'Indexes & tools', href: '/research/indexes-tools' },
      { label: 'Tax Justice Focus', href: '/research/tax-justice-focus' },
    ],
  },
  {
    label: 'Events',
    href: '/events',
  },
  {
    label: 'Podcasts & Videos',
    href: '/podcasts-videos',
    submenu: [
      { label: 'Podcasts', href: '/podcasts-videos/podcasts' },
      { label: 'Videos', href: '/podcasts-videos/videos' },
    ],
  },
  {
    label: 'About us',
    href: '/about',
    submenu: [
      { label: 'Our strategic framework', href: '/about/strategic-framework' },
      { label: 'Our history', href: '/about/history' },
      { label: 'Our team', href: '/about/team' },
      { label: 'Global network', href: '/about/global-network' },
      { label: 'Funding and financials', href: '/about/funding' },
    ],
  },
  {
    label: 'Donate',
    href: '/donate',
    highlight: true,
  },
];

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
  { code: 'da', name: 'Dansk', flag: '🇩🇰' },
  { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴' },
  { code: 'el', name: 'Ελληνικά', flag: '🇬🇷' },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState<string | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  
  const isAdmin = (session?.user as any)?.role === 'admin';

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
              <Image
                src={taxjusticeLogo}
                alt="Tax Justice Network logo"
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <span className="font-bold text-lg text-gray-900 hidden lg:inline">Tax Justice Network</span>
            <span className="font-bold text-lg text-gray-900 lg:hidden">TJN</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <div
                key={item.label}
                className="relative group"
                onMouseEnter={() => item.submenu && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                {item.submenu ? (
                  <>
                    <button className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors">
                      <span>{item.label}</span>
                      <ChevronDown size={16} />
                    </button>
                    {openDropdown === item.label && (
                      <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-200 rounded-lg shadow-lg py-2">
                        {item.submenu.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`px-3 py-2 text-sm transition-colors ${
                      item.highlight
                        ? 'bg-primary-600 text-white rounded-lg hover:bg-primary-700'
                        : 'text-gray-700 hover:text-primary-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Languages Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setOpenDropdown('languages')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button className="flex items-center space-x-1 px-3 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors">
                <Globe size={16} />
                <span>{selectedLanguage.flag}</span>
                <ChevronDown size={16} />
              </button>
              {openDropdown === 'languages' && (
                <div className="absolute right-0 mt-0 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 max-h-96 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setSelectedLanguage(lang)}
                      className="w-full text-left flex items-center space-x-2 px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Auth Buttons - Desktop */}
          <div className="hidden lg:flex items-center space-x-3">
            {session ? (
              <div className="flex items-center space-x-3">
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="flex items-center space-x-2 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
                  >
                    <Shield size={16} />
                    <span>Admin</span>
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors text-sm"
                >
                  <LayoutDashboard size={18} />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="flex items-center space-x-2 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login?admin=true"
                  className="flex items-center space-x-2 px-3 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm"
                  title="Admin Login"
                >
                  <Shield size={16} />
                  <span>Admin</span>
                </Link>
                <Link
                  href="/login"
                  className="px-4 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-4 py-2 text-sm bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-primary-600"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 max-h-[80vh] overflow-y-auto">
            <div className="flex flex-col space-y-2">
              {menuItems.map((item) => (
                <div key={item.label}>
                  {item.submenu ? (
                    <>
                      <button
                        onClick={() =>
                          setMobileOpenDropdown(
                            mobileOpenDropdown === item.label ? null : item.label
                          )
                        }
                        className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={16}
                          className={`transform transition-transform ${
                            mobileOpenDropdown === item.label ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {mobileOpenDropdown === item.label && (
                        <div className="bg-gray-50 py-2">
                          {item.submenu.map((subItem) => (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              className="block px-8 py-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {subItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`block px-4 py-2 transition-colors ${
                        item.highlight
                          ? 'bg-primary-600 text-white rounded-lg hover:bg-primary-700 mx-4'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              {/* Mobile Languages Dropdown */}
              <div className="border-t border-gray-200 pt-4 mt-4">
                <button
                  onClick={() =>
                    setMobileOpenDropdown(
                      mobileOpenDropdown === 'languages' ? null : 'languages'
                    )
                  }
                  className="flex items-center justify-between w-full px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  <span className="flex items-center space-x-2">
                    <Globe size={20} />
                    <span>Languages</span>
                    <span>{selectedLanguage.flag}</span>
                  </span>
                  <ChevronDown
                    size={16}
                    className={`transform transition-transform ${
                      mobileOpenDropdown === 'languages' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileOpenDropdown === 'languages' && (
                  <div className="bg-gray-50 py-2 max-h-64 overflow-y-auto">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setSelectedLanguage(lang);
                          setMobileOpenDropdown(null);
                        }}
                        className="w-full text-left flex items-center space-x-2 px-8 py-2 text-sm text-gray-600 hover:text-primary-600 transition-colors"
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Auth Buttons */}
              <div className="border-t border-gray-200 pt-4 mt-4 px-4 space-y-2">
                {session ? (
                  <>
                    {isAdmin && (
                      <Link
                        href="/admin"
                        className="flex items-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Shield size={20} />
                        <span>Admin Dashboard</span>
                      </Link>
                    )}
                    <Link
                      href="/dashboard"
                      className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <LayoutDashboard size={20} />
                      <span>Dashboard</span>
                    </Link>
                    <button
                      onClick={() => {
                        signOut();
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center space-x-2 w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <LogOut size={18} />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login?admin=true"
                      className="flex items-center justify-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Shield size={20} />
                      <span>Admin Login</span>
                    </Link>
                    <Link
                      href="/login"
                      className="block px-4 py-2 text-center text-gray-700 hover:bg-gray-50 transition-colors border border-gray-300 rounded-lg"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="block px-4 py-2 text-center bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
