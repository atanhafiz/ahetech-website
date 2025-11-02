import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ContactForm from '@/components/ContactForm'
import Reveal from '@/components/Reveal'

export const metadata = {
  title: 'Contact AHE Technology',
  description: 'Get in touch with AHE Technology for your surveying and utility mapping needs. Contact us for quotes, project inquiries, and consultation.',
  alternates: {
    canonical: '/contact',
  },
}

export default function Contact() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-soft to-white">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-center">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
              Get in Touch / Hubungi Kami
            </p>
          </div>
        </Reveal>
      </section>

      {/* Contact Form & Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Reveal>
              <div>
                <h2 className="text-3xl font-bold text-navy mb-6">Send Us a Message</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
                <ContactForm />
              </div>
            </Reveal>

            {/* Map & Contact Info */}
            <Reveal delay={0.2}>
              <div>
                <h2 className="text-3xl font-bold text-navy mb-6">Office Location</h2>
                
                {/* Map Placeholder */}
                <div className="bg-gray-200 rounded-lg overflow-hidden shadow-lg mb-8 h-80 flex items-center justify-center" role="img" aria-label="Map placeholder">
                  <div className="text-center text-gray-500">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="font-medium">Map Embed Placeholder</p>
                    <p className="text-sm mt-2">🔧 Replace with Google Maps embed later</p>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy mb-1">Phone / Telefon</h3>
                      {/* 🔧 Replace below with your real contact info later */}
                      <p className="text-gray-600">COMPANY_NAME: AHE Technology Sdn Bhd</p>
                      <p className="text-gray-600">PHONE: +60 __-_______</p>
                      <p className="text-gray-600">+60 12-XXX XXXX (Mobile)</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy mb-1">Email</h3>
                      {/* 🔧 Replace below with your real email later */}
                      <p className="text-gray-600">EMAIL: hello@ahetech.example</p>
                      <p className="text-gray-600">support@ahetechnology.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-primary bg-opacity-10 p-3 rounded-lg mr-4 flex-shrink-0">
                      <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy mb-1">Address / Alamat</h3>
                      {/* 🔧 Replace below with your real address later */}
                      <p className="text-gray-600">ADDRESS: __ (City, State)</p>
                      <p className="text-gray-600 text-sm mt-1">WORKING HOURS: Mon–Fri 9:00–18:00</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}