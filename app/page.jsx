import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import ServiceCard from '@/components/ServiceCard'
import ProjectCard from '@/components/ProjectCard'
import Reveal from '@/components/Reveal'
import Link from 'next/link'
import Image from 'next/image'

export const metadata = {
  title: 'Land Surveying, Underground Utility Mapping, 3D Modeling',
  description: 'AHE Technology Sdn Bhd: Professional land surveying, underground utility mapping (GPR & EML), and 3D surface/subsurface modeling across Malaysia.',
  alternates: {
    canonical: '/',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <Hero 
        title="Engineering & Utility Mapping Services / Perkhidmatan Ukur & Pemetaan Utiliti"
        subtitle="Accurate land surveying, underground utility detection (GPR & EML), and 3D modeling for Malaysia's infrastructure."
        ctaText="Request Proposal / Minta Sebut Harga"
        ctaLink="/contact"
      />

      {/* About Preview Section */}
      <section className="py-20 bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="relative h-96 rounded-lg overflow-hidden shadow-xl">
                <Image
                  src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&q=80"
                  alt="AHE Technology surveying team at work with GPS equipment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
              <div>
                <h2 className="text-4xl font-bold text-navy mb-6">
                  About AHE Technology
                </h2>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  AHE Technology Sdn Bhd delivers end-to-end geospatial solutions: Land Surveying (GNSS, Total Station), Underground Utility Mapping (GPR, EML PAS-style practices), and 3D Surface/Subsurface Modeling. Our field teams utilize GPS STEC, Leica DS2000 GPR (dual antenna), and RD8100 for confident decision-making on site.
                </p>
                <Link
                  href="/about"
                  className="inline-block bg-primary hover:bg-opacity-90 text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Service Highlights Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-navy mb-4">Our Services</h2>
              <p className="text-xl text-gray-600">Comprehensive Surveying Solutions</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0.1}>
              <ServiceCard
                title="Topographical Survey / Ukur Topografi"
                description="High-accuracy terrain & feature capture for planning and design."
                imageUrl="https://images.unsplash.com/photo-1581092334651-ddf26d541661?w=600&q=80"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <ServiceCard
                title="Underground Utility Mapping / Pemetaan Utiliti Bawah Tanah"
                description="GPR + EML workflows for locating water, fiber, power, and unknowns."
                imageUrl="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
              />
            </Reveal>
            <Reveal delay={0.3}>
              <ServiceCard
                title="3D Surface & Subsurface Modeling / Model 3D Permukaan & Bawah Permukaan"
                description="Integrated 3D deliverables for consultants & contractors."
                imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
              />
            </Reveal>
          </div>

          <Reveal>
            <div className="text-center mt-12">
              <Link
                href="/services"
                className="inline-block text-primary hover:text-opacity-80 font-semibold text-lg"
              >
                View All Services →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section className="py-20 bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-navy mb-4">Featured Projects</h2>
              <p className="text-xl text-gray-600">Recent Work Across Malaysia</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Reveal delay={0.1}>
              <ProjectCard
                title="TNB Substation Corridor Scan (GPR + EML)"
                description="Complete utility mapping using GPR and EML detection"
                imageUrl="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80"
                href="/projects"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <ProjectCard
                title="Telekom Fiber Route Survey (As-Built)"
                description="As-built survey for fiber optic infrastructure project"
                imageUrl="https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=600&q=80"
                href="/projects"
              />
            </Reveal>
            <Reveal delay={0.3}>
              <ProjectCard
                title="Water Reticulation Mapping (PAS-style practice)"
                description="Underground utility mapping following PAS guidelines"
                imageUrl="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
                href="/projects"
              />
            </Reveal>
          </div>

          <Reveal>
            <div className="text-center mt-12">
              <Link
                href="/projects"
                className="inline-block text-primary hover:text-opacity-80 font-semibold text-lg"
              >
                View All Projects →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-navy text-white">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's collaborate on your next project / Jom bekerjasama untuk projek seterusnya
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Get in touch with our team to discuss how we can help with your surveying and mapping needs.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-primary hover:bg-opacity-90 px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Contact Us / Hubungi Kami
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  )
}