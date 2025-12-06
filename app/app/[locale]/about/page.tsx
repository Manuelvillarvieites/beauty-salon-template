'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

export default function AboutPage() {
  const t = useTranslations('pages.about');
  const teamT = useTranslations('team');
  const featuresT = useTranslations('features');

  const teamMembers = teamT.raw('members');
  const features = [
    {
      title: featuresT('professionalism.title'),
      description: featuresT('professionalism.description'),
    },
    {
      title: featuresT('products.title'),
      description: featuresT('products.description'),
    },
    {
      title: featuresT('location.title'),
      description: featuresT('location.description'),
    },
  ];

  return (
    <>
      <Header />

      <main className="flex-grow">
        {/* Page Header Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-[#575348] mb-4">
                {t('title')}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                {t('subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Company Story Section */}
        <section className="bg-[#F9F9F9] py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              {/* Text Content */}
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-[#575348]">
                  {t('story.heading')}
                </h2>
                <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                  {t('story.text')}
                </p>
                <div className="pt-4">
                  <a
                    href="/contact"
                    className="inline-block bg-[#575348] text-white px-8 py-3 rounded-md font-medium hover:bg-[#7F715A] transition-colors"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>

              {/* Image Placeholder */}
              <div className="relative h-96 md:h-full min-h-96 bg-gray-300 rounded-lg overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-200 to-gray-400">
                  <div className="text-center">
                    <p className="text-gray-600 text-lg font-medium">
                      Salon Interior
                    </p>
                    <p className="text-gray-500 text-sm mt-2">
                      /images/salon-interior.jpg
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#575348] mb-4">
                {teamT('title')}
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                {teamT('description')}
              </p>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers &&
                teamMembers.map(
                  (
                    member: { name: string; role: string },
                    index: number
                  ) => (
                    <div
                      key={index}
                      className="bg-[#F9F9F9] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      {/* Team Member Image Placeholder */}
                      <div className="w-full h-72 bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center">
                        <div className="text-center">
                          <p className="text-gray-600 text-sm">
                            Team Photo
                          </p>
                        </div>
                      </div>

                      {/* Team Member Info */}
                      <div className="p-6 text-center">
                        <h3 className="text-lg font-semibold text-[#575348] mb-2">
                          {member.name}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  )
                )}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="bg-[#F9F9F9] py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-[#575348] mb-4">
                {featuresT('title')}
              </h2>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  {/* Feature Icon */}
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-[#575348] rounded-full mb-6">
                    {index === 0 && (
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2z" />
                      </svg>
                    )}
                    {index === 1 && (
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M10.5 1.5H5.25A2.25 2.25 0 003 3.75v12.5A2.25 2.25 0 005.25 18.5h9.5a2.25 2.25 0 002.25-2.25V6.5l-6-5z" />
                      </svg>
                    )}
                    {index === 2 && (
                      <svg
                        className="w-8 h-8 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </div>

                  {/* Feature Content */}
                  <h3 className="text-xl font-semibold text-[#575348] mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-[#575348] mb-6">
                Ready to Experience Our Services?
              </h2>
              <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                Book your appointment today and discover why our customers love us.
              </p>
              <a
                href="/contact"
                className="inline-block bg-[#575348] text-white px-10 py-4 rounded-md font-medium text-lg hover:bg-[#7F715A] transition-colors"
              >
                Schedule Your Visit
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
