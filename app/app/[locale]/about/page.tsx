import { getTranslations } from 'next-intl/server';

export default async function AboutPage() {
  const t = await getTranslations('pages.about');
  const teamT = await getTranslations('team');
  const featuresT = await getTranslations('features');

  const teamMembers = teamT.raw('members') as Array<{name: string; role: string}>;

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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

      {/* Company Story */}
      <section className="bg-[#F9F9F9] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-[#575348]">
                {t('story.heading')}
              </h2>
              <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                {t('story.text')}
              </p>
            </div>
            <div className="relative h-96 bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-gray-500">Salon Interior Image</span>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#575348] mb-4">
              {teamT('title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {teamT('description')}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers?.map((member, index) => (
              <div key={index} className="bg-[#F9F9F9] rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="w-full h-72 bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-500">Photo</span>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-[#575348] mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-[#F9F9F9] py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#575348] mb-4">
              {featuresT('title')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#575348] rounded-full mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 15a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2zm0-4a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#575348] mb-3">
                {featuresT('professionalism.title')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {featuresT('professionalism.description')}
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#575348] rounded-full mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.5 1.5H5.25A2.25 2.25 0 003 3.75v12.5A2.25 2.25 0 005.25 18.5h9.5a2.25 2.25 0 002.25-2.25V6.5l-6-5z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#575348] mb-3">
                {featuresT('products.title')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {featuresT('products.description')}
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#575348] rounded-full mb-6">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-[#575348] mb-3">
                {featuresT('location.title')}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {featuresT('location.description')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
