import { getTranslations } from 'next-intl/server';
import Image from 'next/image';

export default async function AboutPage() {
  const t = await getTranslations('pages.about');
  const teamT = await getTranslations('team');
  const featuresT = await getTranslations('features');

  const teamMembers = teamT.raw('members') as Array<{name: string; role: string}>;

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              {t('title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                {t('story.heading')}
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                {t('story.text')}
              </p>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <Image
                src="/images/about/salon-interior.jpg"
                alt="Luxury salon interior"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-background py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {teamT('title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {teamT('description')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers?.map((member, index) => (
              <div key={index} className="bg-muted rounded-lg overflow-hidden hover:shadow-lg transition-shadow border border-border">
                <div className="relative w-full h-72">
                  <Image
                    src={`/images/team/member-${index + 1}.jpg`}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-muted py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {featuresT('title')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                <svg className="w-8 h-8 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 15a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {featuresT('professionalism.title')}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {featuresT('professionalism.description')}
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                <svg className="w-8 h-8 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.5 1.5H5.25A2.25 2.25 0 003 3.75v12.5A2.25 2.25 0 005.25 18.5h9.5a2.25 2.25 0 002.25-2.25V6.5l-6-5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {featuresT('products.title')}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {featuresT('products.description')}
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-6">
                <svg className="w-8 h-8 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {featuresT('location.title')}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {featuresT('location.description')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
