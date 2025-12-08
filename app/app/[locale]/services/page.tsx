import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { ChevronRight } from 'lucide-react';
import Image from 'next/image';

interface Service {
  id: string;
  titleKey: string;
  descriptionKey: string;
  treatmentsKey: string;
  image: string;
}

const services: Service[] = [
  {
    id: 'manicure',
    titleKey: 'services.manicure.title',
    descriptionKey: 'services.manicure.description',
    treatmentsKey: 'services.manicure.treatments',
    image: '/images/services/manicure.jpg',
  },
  {
    id: 'waxing',
    titleKey: 'services.waxing.title',
    descriptionKey: 'services.waxing.description',
    treatmentsKey: 'services.waxing.treatments',
    image: '/images/services/waxing.jpg',
  },
  {
    id: 'laser',
    titleKey: 'services.laser.title',
    descriptionKey: 'services.laser.description',
    treatmentsKey: 'services.laser.treatments',
    image: '/images/services/laser.jpg',
  },
  {
    id: 'facials',
    titleKey: 'services.facials.title',
    descriptionKey: 'services.facials.description',
    treatmentsKey: 'services.facials.treatments',
    image: '/images/services/facials.jpg',
  },
  {
    id: 'lashes',
    titleKey: 'services.lashes.title',
    descriptionKey: 'services.lashes.description',
    treatmentsKey: 'services.lashes.treatments',
    image: '/images/services/lashes.jpg',
  },
];

interface ServiceCardProps {
  service: Service;
  t: Awaited<ReturnType<typeof getTranslations>>;
}

function ServiceCard({ service, t }: ServiceCardProps) {
  const treatments = t.raw(service.treatmentsKey) as string[];

  return (
    <div className="bg-background rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col border border-border">
      {/* Service Image */}
      <div className="relative h-80 w-full">
        <Image
          src={service.image}
          alt={t(service.titleKey) as string}
          fill
          className="object-cover"
          priority={false}
        />
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold text-foreground mb-3">
          {t(service.titleKey)}
        </h3>

        <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
          {t(service.descriptionKey)}
        </p>

        {/* Treatments List */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wide">
            {t('services.title')}
          </h4>
          <ul className="space-y-2">
            {Array.isArray(treatments) &&
              treatments.map((treatment, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <ChevronRight className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{treatment}</span>
                </li>
              ))}
          </ul>
        </div>

        {/* CTA Button */}
        <Link
          href="/contact"
          className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors"
        >
          {t('pages.services.cta')}
        </Link>
      </div>
    </div>
  );
}

export default async function ServicesPage() {
  const t = await getTranslations();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Page Header */}
      <section className="py-16 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('pages.services.title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('pages.services.subtitle')}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="flex-grow py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                Ready to Book?
              </h2>
              <p className="text-muted-foreground text-lg">
                Contact us today to schedule your appointment
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
            >
              {t('pages.services.cta')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
