import { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Videos', href: '#videos' },
  { name: 'Get Featured', href: '#get-featured' },
  { name: 'Rigs for Sale', href: '#rigs-for-sale' },
  { name: 'Sell Your Rig', href: '#sell-your-rig' },
  { name: 'Skoolie Support', href: '#skoolie-support' },
  { name: 'About', href: '#about' },
];

const socialLinks = [
  { name: 'YouTube', href: 'https://youtube.com/@mobiledwellings', icon: '▶' },
  { name: 'Instagram', href: 'https://instagram.com/mobile.dwellings', icon: '📷' },
  { name: 'TikTok', href: 'https://tiktok.com/@mobiledwellings', icon: '🎵' },
  { name: 'Patreon', href: 'https://patreon.com/mobiledwellings', icon: '💝' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between border-b border-gray-200 py-4 lg:border-none">
          <div className="flex items-center">
            <a href="#home" className="text-xl font-bold text-primary">
              MOBILE DWELLINGS
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            {navigation.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Social Links */}
          <div className="hidden lg:flex lg:items-center lg:space-x-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-600 hover:text-primary transition-colors"
                aria-label={social.name}
              >
                <span className="text-lg">{social.icon}</span>
              </a>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="sr-only">Toggle menu</span>
              {mobileMenuOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="space-y-1 pb-3 pt-2">
              {navigation.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-primary"
                >
                  {link.name}
                </button>
              ))}
              <div className="flex space-x-4 px-3 pt-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 hover:text-primary"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Tagline */}
      <div className="bg-gray-50 py-3">
        <p className="text-center text-sm text-gray-600 px-4">
          Exploring authenticity, sustainability, and freedom through intimate video portraits
          about mobile living
        </p>
      </div>
    </header>
  );
}
