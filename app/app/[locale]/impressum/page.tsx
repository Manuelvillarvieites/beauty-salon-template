import { getTranslations } from 'next-intl/server';

export default async function ImpressumPage() {
  const t = await getTranslations('pages.impressum');

  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-12 text-center">{t('title')}</h1>

          <div className="space-y-10">
            {/* Company Information */}
            <div>
              <h2 className="mb-4">{t('company')}</h2>
              <p>{t('companyPlaceholder')}</p>
            </div>

            {/* Address */}
            <div>
              <h2 className="mb-4">{t('address')}</h2>
              <p>{t('addressPlaceholder')}</p>
            </div>

            {/* Contact Information */}
            <div>
              <h2 className="mb-4">{t('contact')}</h2>
              <div className="space-y-2">
                <p>
                  <strong>{t('phone')}:</strong> +41 44 250 65 40
                </p>
                <p>
                  <strong>{t('email')}:</strong> info@ladylicious.ch
                </p>
              </div>
            </div>

            {/* Responsible for Content */}
            <div>
              <h2 className="mb-4">{t('responsible')}</h2>
              <p>Sarah Müller</p>
            </div>

            {/* VAT ID */}
            <div>
              <h2 className="mb-4">{t('vat')}</h2>
              <p>CHE-123.456.789</p>
            </div>

            {/* Commercial Register */}
            <div>
              <h2 className="mb-4">{t('register')}</h2>
              <p>Canton of Zurich, Commercial Register</p>
            </div>

            {/* Disclaimer */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <h2 className="mb-4">Disclaimer</h2>
              <p className="mb-4">
                The content of this website is prepared with great care. However, we do not accept any liability for the correctness, completeness, or current state of the information provided. This applies particularly to all external links.
              </p>
              <p>
                We are responsible for the content of our web pages in accordance with general law. However, we are not responsible for the content of pages linked from our pages. The operators of linked pages are solely responsible for their content.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
