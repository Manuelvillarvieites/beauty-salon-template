import { getTranslations } from 'next-intl/server';

export default async function DataProtectionPage() {
  const t = await getTranslations('pages.dataProtection');

  return (
    <div className="min-h-screen bg-white">
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="mb-12 text-center">{t('title')}</h1>

          <div className="space-y-10">
            {/* Introduction */}
            <p className="text-lg leading-relaxed">{t('intro')}</p>

            {/* Data Collection */}
            <div>
              <h2 className="mb-4">{t('collection.title')}</h2>
              <p>{t('collection.text')}</p>
            </div>

            {/* Cookies */}
            <div>
              <h2 className="mb-4">{t('cookies.title')}</h2>
              <p>{t('cookies.text')}</p>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="mb-4">{t('contact.title')}</h2>
              <p>{t('contact.text')}</p>
            </div>

            {/* Your Rights */}
            <div>
              <h2 className="mb-4">{t('rights.title')}</h2>
              <p>{t('rights.text')}</p>
            </div>

            {/* Additional Information */}
            <div className="mt-16 pt-8 border-t border-gray-200">
              <h2 className="mb-4">Changes to Privacy Policy</h2>
              <p className="mb-4">
                We reserve the right to modify this privacy policy at any time. Please review this policy regularly to stay informed of how we protect your personal data.
              </p>
              <p className="mb-4">
                If you have questions about this privacy policy or the processing of your personal data, please do not hesitate to contact us using the information provided in our imprint.
              </p>
            </div>

            {/* Contact for Privacy Matters */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="mb-3">Privacy Officer</h3>
              <p className="text-sm">
                For all privacy-related inquiries, please contact us at:
              </p>
              <p className="text-sm mt-2">
                <strong>Email:</strong> info@ladylicious.ch<br />
                <strong>Phone:</strong> +41 44 250 65 40
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
