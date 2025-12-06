import { getTranslations } from 'next-intl/server';
import { Award, Sparkles, MapPin } from 'lucide-react';
import Image from 'next/image';
import { Cta14 } from '@/components/cta14';
import { Testimonial7 } from '@/components/testimonial7';
import { Feature92 } from '@/components/feature92';
import { Team6 } from '@/components/team6';
import { Contact16 } from '@/components/contact16';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface TeamMember {
  name: string;
  role: string;
}

interface Service {
  title: string;
  description: string;
  treatments: string[];
}

interface Testimonial {
  text: string;
  author: string;
  rating: number;
}

interface Feature {
  title: string;
  description: string;
}

export default async function HomePage() {
  const t = await getTranslations();

  // Prepare services data from translations
  const services = [
    {
      key: 'manicure',
      icon: '💅',
      image: '/images/services/manicure.jpg',
    },
    {
      key: 'waxing',
      icon: '✨',
      image: '/images/services/waxing.jpg',
    },
    {
      key: 'laser',
      icon: '💫',
      image: '/images/services/laser.jpg',
    },
    {
      key: 'facials',
      icon: '🌸',
      image: '/images/services/facials.jpg',
    },
    {
      key: 'lashes',
      icon: '👁️',
      image: '/images/services/lashes.jpg',
    },
  ];

  // Prepare team members data from translations
  const teamMembers: TeamMember[] = [
    t.raw('team.members.0'),
    t.raw('team.members.1'),
    t.raw('team.members.2'),
    t.raw('team.members.3'),
    t.raw('team.members.4'),
    t.raw('team.members.5'),
    t.raw('team.members.6'),
    t.raw('team.members.7'),
  ];

  // Prepare testimonials data
  const testimonials: Testimonial[] = t.raw('testimonials.reviews');

  // Prepare features data
  const features = [
    {
      key: 'professionalism',
      icon: Award,
    },
    {
      key: 'products',
      icon: Sparkles,
    },
    {
      key: 'location',
      icon: MapPin,
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[620px] overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "linear-gradient(rgba(87, 83, 72, 0.6), rgba(87, 83, 72, 0.6)), url('/images/hero-bg.jpg')",
            }}
          >
            <div className="container mx-auto flex h-full items-center justify-center px-4 sm:px-6 lg:px-8">
              <div className="flex max-w-4xl flex-col gap-8 text-center">
                <h1 className="text-5xl font-bold text-white md:text-6xl lg:text-7xl">
                  {t('hero.title')}
                </h1>
                <p className="text-xl text-white/90 md:text-2xl">
                  {t('hero.subtitle')}
                </p>
                <div className="flex flex-col justify-center gap-4 sm:flex-row">
                  <Button
                    size="lg"
                    className="bg-[#7F715A] hover:bg-[#575348] text-white px-8 py-6 text-lg"
                  >
                    {t('hero.cta')}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="mb-6 text-4xl font-bold text-[#575348] md:text-5xl">
                {t('intro.heading')}
              </h2>
              <p className="text-lg leading-relaxed text-gray-700 md:text-xl">
                {t('intro.text')}
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="bg-[#F9F9F9] py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-[#575348] md:text-5xl">
                {t('testimonials.title')}
              </h2>
              <div className="flex items-center justify-center gap-4">
                <span className="text-2xl font-semibold text-[#7F715A]">
                  {t('testimonials.rating')}
                </span>
                <span className="text-gray-600">
                  {t('testimonials.reviewCount')}
                </span>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-[#7F715A]/20 bg-white p-6">
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <span key={i} className="text-[#7F715A]">★</span>
                    ))}
                  </div>
                  <p className="mb-4 text-gray-700">"{testimonial.text}"</p>
                  <p className="font-semibold text-[#575348]">
                    — {testimonial.author}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-[#575348] md:text-5xl">
                {t('services.title')}
              </h2>
              <p className="text-lg text-gray-600 md:text-xl">
                {t('services.description')}
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const serviceData: Service = t.raw(`services.${service.key}`);
                return (
                  <Card
                    key={service.key}
                    className="overflow-hidden border-[#7F715A]/20 transition-all hover:shadow-lg"
                  >
                    <div className="relative h-48 bg-[#F9F9F9]">
                      <div className="flex h-full items-center justify-center text-6xl">
                        {service.icon}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="mb-3 text-2xl font-semibold text-[#575348]">
                        {serviceData.title}
                      </h3>
                      <p className="mb-4 text-gray-700">
                        {serviceData.description}
                      </p>
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-[#7F715A]">
                          Treatments:
                        </p>
                        <ul className="space-y-1">
                          {serviceData.treatments.slice(0, 3).map((treatment, idx) => (
                            <li key={idx} className="text-sm text-gray-600">
                              • {treatment}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-[#F9F9F9] py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-[#575348] md:text-5xl">
                {t('team.title')}
              </h2>
              <p className="text-lg text-gray-600 md:text-xl">
                {t('team.description')}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="group rounded-lg border border-[#7F715A]/20 bg-white p-6 text-center transition-all hover:shadow-lg"
                >
                  <div className="relative mb-4">
                    <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#7F715A]/20 to-[#575348]/20">
                      <span className="text-3xl font-bold text-[#575348]">
                        {member.name
                          .split(' ')
                          .map((n) => n[0])
                          .join('')}
                      </span>
                    </div>
                  </div>
                  <h3 className="mb-1 text-lg font-semibold text-[#575348]">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#7F715A]">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-[#575348] md:text-5xl">
                {t('features.title')}
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              {features.map((feature) => {
                const featureData: Feature = t.raw(`features.${feature.key}`);
                const IconComponent = feature.icon;
                return (
                  <div
                    key={feature.key}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#7F715A]/10">
                      <IconComponent className="h-8 w-8 text-[#7F715A]" />
                    </div>
                    <h3 className="mb-3 text-xl font-semibold text-[#575348]">
                      {featureData.title}
                    </h3>
                    <p className="text-gray-700">{featureData.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-[#F9F9F9] py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mb-4 text-4xl font-bold text-[#575348] md:text-5xl">
                {t('contact.title')}
              </h2>
              <p className="text-lg text-gray-600 md:text-xl">
                {t('contact.description')}
              </p>
            </div>

            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Info */}
              <div className="space-y-6">
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-[#575348]">
                    Address
                  </h3>
                  <p className="text-gray-700">{t('contact.info.address')}</p>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-[#575348]">
                    Phone
                  </h3>
                  <a
                    href={`tel:${t('contact.info.phone')}`}
                    className="text-[#7F715A] hover:underline"
                  >
                    {t('contact.info.phone')}
                  </a>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-[#575348]">
                    Email
                  </h3>
                  <a
                    href={`mailto:${t('contact.info.email')}`}
                    className="text-[#7F715A] hover:underline"
                  >
                    {t('contact.info.email')}
                  </a>
                </div>
                <div>
                  <h3 className="mb-2 text-lg font-semibold text-[#575348]">
                    {t('contact.info.hours.title')}
                  </h3>
                  <div className="space-y-1 text-gray-700">
                    <p>{t('contact.info.hours.weekdays')}</p>
                    <p>{t('contact.info.hours.saturday')}</p>
                    <p>{t('contact.info.hours.sunday')}</p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      placeholder={t('contact.form.firstName')}
                      className="w-full rounded-lg border border-[#7F715A]/20 px-4 py-3 focus:border-[#7F715A] focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder={t('contact.form.lastName')}
                      className="w-full rounded-lg border border-[#7F715A]/20 px-4 py-3 focus:border-[#7F715A] focus:outline-none"
                      required
                    />
                  </div>
                </div>
                <div>
                  <input
                    type="email"
                    placeholder={t('contact.form.email')}
                    className="w-full rounded-lg border border-[#7F715A]/20 px-4 py-3 focus:border-[#7F715A] focus:outline-none"
                    required
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder={t('contact.form.phone')}
                    className="w-full rounded-lg border border-[#7F715A]/20 px-4 py-3 focus:border-[#7F715A] focus:outline-none"
                  />
                </div>
                <div>
                  <textarea
                    placeholder={t('contact.form.message')}
                    rows={5}
                    className="w-full rounded-lg border border-[#7F715A]/20 px-4 py-3 focus:border-[#7F715A] focus:outline-none"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[#7F715A] hover:bg-[#575348] text-white"
                >
                  {t('contact.form.submit')}
                </Button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
