import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const t = useTranslations();
  const navT = useTranslations('nav');
  const contactT = useTranslations('contact.info');
  const footerT = useTranslations('footer');

  const navigationLinks = [
    { href: '/', label: navT('home') },
    { href: '/services', label: navT('services') },
    { href: '/about', label: navT('about') },
    { href: '/contact', label: navT('contact') },
  ];

  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Logo & Description */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-foreground">
              Ladylicious
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {footerT('description')}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              {footerT('quickLinks')}
            </h4>
            <nav className="flex flex-col space-y-3">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              {contactT('hours.title')}
            </h4>
            <div className="flex flex-col space-y-2">
              <div className="text-sm">
                <p className="text-foreground font-medium">
                  {t('contact.info.hours.weekdays').split(':')[0]}
                </p>
                <p className="text-muted-foreground">
                  {t('contact.info.hours.weekdays').split(':').slice(1).join(':').trim()}
                </p>
              </div>
              <div className="text-sm">
                <p className="text-foreground font-medium">
                  {t('contact.info.hours.saturday').split(':')[0]}
                </p>
                <p className="text-muted-foreground">
                  {t('contact.info.hours.saturday').split(':').slice(1).join(':').trim()}
                </p>
              </div>
              <div className="text-sm">
                <p className="text-foreground font-medium">
                  {t('contact.info.hours.sunday').split(':')[0]}
                </p>
                <p className="text-muted-foreground">
                  {t('contact.info.hours.sunday').split(':').slice(1).join(':').trim()}
                </p>
              </div>
            </div>
          </div>

          {/* Column 4: Contact & Legal */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">
              {navT('contact')}
            </h4>
            <div className="flex flex-col space-y-3">
              {/* Address */}
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  {contactT('address')}
                </p>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href={`tel:${contactT('phone')}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {contactT('phone')}
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a
                  href={`mailto:${contactT('email')}`}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  {contactT('email')}
                </a>
              </div>

              {/* Legal Links */}
              <div className="pt-4 border-t border-border">
                <h5 className="text-xs font-semibold text-foreground uppercase tracking-wider mb-2">
                  {footerT('legal')}
                </h5>
                <div className="flex flex-col space-y-2">
                  <Link
                    href="/impressum"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {footerT('impressum')}
                  </Link>
                  <Link
                    href="/data-protection"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {footerT('dataProtection')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Section */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-sm text-center text-muted-foreground">
            {footerT('copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
