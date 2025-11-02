import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ServiceCard from '@/components/ServiceCard'
import Reveal from '@/components/Reveal'
import Link from 'next/link'

export const metadata = {
  title: 'Surveying & Utility Mapping Services',
  description: 'Comprehensive surveying services: Topographical Survey, Underground Utility Mapping (GPR & EML), Road & Transmission Line Survey, Hydrographic Survey, Aerial & LiDAR Mapping, and 3D Surface/Subsurface Modeling.',
  alternates: {
    canonical: '/services',
  },
}

const services = [
  {
    title: "Topographical Survey",
    description: "High-accuracy terrain and feature capture using GNSS and Total Station technology. We deliver precise elevation data, feature mapping, and detailed terrain models essential for infrastructure development, construction planning, and engineering design. Our RTK GPS systems ensure coordinate accuracy aligned with national geodetic frameworks.",
    imageUrl: "https://images.unsplash.com/photo-1581092334651-ddf26d541661?w=600&q=80"
  },
  {
    title: "Road, Waterway & Transmission Line Survey",
    description: "Specialized surveying for linear infrastructure projects including highways, waterways, and high-voltage transmission corridors. Our team maps existing networks and proposed routes with high precision, supporting planning, design, and maintenance activities. We understand the unique challenges of linear projects and deliver data formatted for engineering workflows.",
    imageUrl: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=600&q=80"
  },
  {
    title: "Hydrographic Survey (Basic)",
    description: "Marine and coastal surveying services for ports, harbors, waterways, and offshore projects. Using advanced sonar and GPS technologies, we map underwater topography, bathymetry, and navigational hazards. Basic hydrographic surveys support dredging operations, port development, and safe navigation planning.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80"
  },
  {
    title: "Underground Utility Mapping (GPR & EML)",
    description: "Non-destructive detection and mapping using Ground Penetrating Radar (GPR) and Electromagnetic Location (EML) technologies. We locate and map water mains, fiber optic cables, electrical conduits, gas lines, and unknown buried infrastructure. Following PAS 128-style practices, we reduce excavation risks and support confident decision-making before construction begins.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
  },
  {
    title: "Aerial & LiDAR Mapping",
    description: "High-resolution aerial surveying using drones and LiDAR technology. We provide detailed 3D point clouds, digital elevation models (DEM), and orthophoto mosaics for large-scale mapping projects. Aerial surveys offer rapid data collection over extensive areas with exceptional accuracy and detail, ideal for development planning and infrastructure design.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
  },
  {
    title: "3D Surface & Subsurface Modeling (BIM-ready exports)",
    description: "Advanced 3D modeling combining surface topography with subsurface utility data. We create comprehensive terrain models, geological cross-sections, and interactive visualizations for project planning and analysis. Deliverables include BIM-ready formats compatible with Civil 3D, Revit, and other engineering software platforms.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80"
  }
]

export default function Services() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-soft to-white">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-center">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
              Comprehensive Surveying & Mapping Solutions for Every Project
            </p>
          </div>
        </Reveal>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  imageUrl={service.imageUrl}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 bg-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-navy mb-4">Tech & Equipment</h2>
              <p className="text-xl text-gray-600">Professional-grade tools for precise results</p>
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Reveal delay={0.1}>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="bg-primary bg-opacity-10 p-4 rounded-lg mb-4 inline-block">
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="font-semibold text-navy mb-2">GPS STEC (Base / Rover)</h3>
                <p className="text-sm text-gray-600">RTK for true coordinates (MyRTKnet compatible)</p>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="bg-primary bg-opacity-10 p-4 rounded-lg mb-4 inline-block">
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-navy mb-2">Leica DS2000 (Dual Antenna GPR)</h3>
                <p className="text-sm text-gray-600">Subsurface detection depth coverage depends on soil conditions</p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="bg-primary bg-opacity-10 p-4 rounded-lg mb-4 inline-block">
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h3 className="font-semibold text-navy mb-2">Radiodetection RD8100 (EML)</h3>
                <p className="text-sm text-gray-600">Active & passive utility locating</p>
              </div>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="bg-white p-6 rounded-lg shadow-md text-center">
                <div className="bg-primary bg-opacity-10 p-4 rounded-lg mb-4 inline-block">
                  <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-navy mb-2">Total Station</h3>
                <p className="text-sm text-gray-600">Detail & control for tight tolerances</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-navy text-white">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl mb-8 text-gray-200">
              Contact us today to discuss how we can help with your surveying and mapping needs.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-white text-primary hover:bg-opacity-90 px-8 py-4 rounded-lg text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Get A Quote / Dapatkan Sebut Harga
            </Link>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  )
}