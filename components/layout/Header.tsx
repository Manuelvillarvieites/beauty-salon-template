'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/app/i18n/navigation';
import { Menu, X, Globe } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const navigationLinks = [
    { href: '/', label: t('home') },
    { href: '/services', label: t('services') },
    { href: '/about', label: t('about') },
    { href: '/contact', label: t('contact') },
  ];

  const switchLocale = (newLocale: 'de' | 'en') => {
    router.push(pathname, { locale: newLocale });
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-xl md:text-2xl font-semibold text-[#575348] hover:text-[#7F715A] transition-colors"
            >
              Beauty Salon
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-[#575348] ${
                  pathname === link.href
                    ? 'text-[#575348] border-b-2 border-[#575348]'
                    : 'text-gray-600'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <div className="flex items-center space-x-2 border border-gray-300 rounded-md p-1">
              <button
                onClick={() => switchLocale('de')}
                className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                  locale === 'de'
                    ? 'bg-[#575348] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                DE
              </button>
              <button
                onClick={() => switchLocale('en')}
                className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                  locale === 'en'
                    ? 'bg-[#575348] text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                EN
              </button>
            </div>

            {/* CTA Button */}
            <Link
              href="/contact"
              className="bg-[#575348] text-white px-6 py-2 rounded-md text-sm font-medium hover:bg-[#7F715A] transition-colors"
            >
              {t('bookNow')}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-base font-medium transition-colors hover:text-[#575348] ${
                    pathname === link.href
                      ? 'text-[#575348]'
                      : 'text-gray-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Mobile Language Switcher */}
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center space-x-2 mb-4">
                  <Globe className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-600">Language</span>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => switchLocale('de')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                      locale === 'de'
                        ? 'bg-[#575348] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Deutsch
                  </button>
                  <button
                    onClick={() => switchLocale('en')}
                    className={`flex-1 px-4 py-2 text-sm font-medium rounded transition-colors ${
                      locale === 'en'
                        ? 'bg-[#575348] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              {/* Mobile CTA Button */}
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="bg-[#575348] text-white px-6 py-3 rounded-md text-center text-base font-medium hover:bg-[#7F715A] transition-colors"
              >
                {t('bookNow')}
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
