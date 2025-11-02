import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Reveal from '@/components/Reveal'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'About AHE Technology',
  description: 'AHE Technology Sdn Bhd: Trusted geospatial partner delivering end-to-end surveying solutions. Expert team using GPS STEC, Leica DS2000 GPR, and RD8100 equipment for accurate utility mapping across Malaysia.',
  alternates: {
    canonical: '/about',
  },
}

export default function About() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-soft to-white">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-center">
              Trusted Geospatial Partner / Rakan Geospatial Dipercayai
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
              Delivering precision surveying solutions across Malaysia
            </p>
          </div>
        </Reveal>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <Reveal>
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-navy mb-6">Who We Are</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  AHE Technology Sdn Bhd delivers end-to-end geospatial solutions: Land Surveying (GNSS, Total Station), Underground Utility Mapping (GPR, EML PAS-style practices), and 3D Surface/Subsurface Modeling. Our field teams utilize GPS STEC base/rover + Controller, Leica DS2000 GPR (dual antenna), and RD8100 EML for confident decision-making on site.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  With a strong commitment to quality assurance and accuracy, we serve leading utility providers including TNB (Tenaga Nasional Berhad), Syabas/Air Selangor, Telekom Malaysia, and fiber infrastructure companies. Our experience spans critical infrastructure projects where safety, precision, and timely delivery are non-negotiable.
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  We combine advanced technology with field-tested workflows to deliver reliable data that engineers and project managers can trust. Every project undergoes rigorous QA checks to ensure accuracy standards meet or exceed industry requirements.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-navy mb-6">Equipment & Technology</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div className="bg-soft p-4 rounded-lg">
                    <h3 className="font-semibold text-navy mb-2">GPS STEC (Base / Rover)</h3>
                    <p className="text-gray-700 text-sm">RTK positioning with MyRTKnet compatibility for true coordinate accuracy.</p>
                  </div>
                  <div className="bg-soft p-4 rounded-lg">
                    <h3 className="font-semibold text-navy mb-2">Leica DS2000 GPR (Dual Antenna)</h3>
                    <p className="text-gray-700 text-sm">Subsurface detection with depth coverage dependent on soil conditions.</p>
                  </div>
                  <div className="bg-soft p-4 rounded-lg">
                    <h3 className="font-semibold text-navy mb-2">Radiodetection RD8100 (EML)</h3>
                    <p className="text-gray-700 text-sm">Active & passive utility locating for comprehensive detection.</p>
                  </div>
                  <div className="bg-soft p-4 rounded-lg">
                    <h3 className="font-semibold text-navy mb-2">Total Station</h3>
                    <p className="text-gray-700 text-sm">High-precision detail & control surveys for tight tolerance requirements.</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-navy mb-6">Why Choose Us</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-soft p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-navy mb-3">Accuracy & Quality Assurance</h3>
                    <p className="text-gray-700">
                      Rigorous QA processes ensure every deliverable meets industry standards. We understand that accurate data prevents costly errors.
                    </p>
                  </div>
                  <div className="bg-soft p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-navy mb-3">Safety First</h3>
                    <p className="text-gray-700">
                      PAS-style utility mapping practices reduce excavation risks. Our teams are trained in safe working procedures for all site conditions.
                    </p>
                  </div>
                  <div className="bg-soft p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-navy mb-3">Timely Delivery</h3>
                    <p className="text-gray-700">
                      We respect project timelines. Efficient workflows and experienced teams ensure deliverables arrive when you need them.
                    </p>
                  </div>
                  <div className="bg-soft p-6 rounded-lg">
                    <h3 className="text-xl font-semibold text-navy mb-3">Proven Experience</h3>
                    <p className="text-gray-700">
                      Extensive portfolio across utilities, infrastructure, and development projects. Trusted by Malaysia's leading engineering firms.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal>
            <div className="text-center mt-12">
              <Link
                href="/contact"
                className="inline-block bg-primary hover:bg-opacity-90 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105"
              >
                Get In Touch →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Background Image Section */}
      <section className="relative py-32">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920&q=80"
            alt="AHE Technology team working on surveying project"
            fill
            className="object-cover"
            sizes="100vw"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-navy bg-opacity-80"></div>
        <Reveal>
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Trusted by Malaysia's Leading Engineers
            </h2>
            <p className="text-xl text-gray-200">
              Partnering with top engineering firms and government agencies to deliver 
              precision surveying solutions nationwide.
            </p>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  )
}