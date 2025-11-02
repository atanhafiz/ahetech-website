import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProjectCard from '@/components/ProjectCard'
import Reveal from '@/components/Reveal'

export const metadata = {
  title: 'Project Showcase',
  description: 'AHE Technology project portfolio: TNB Substation Corridor Scan, Telekom Fiber Route Survey, Water Reticulation Mapping, and other infrastructure surveying projects across Malaysia.',
  alternates: {
    canonical: '/projects',
  },
}

const projects = [
  {
    title: "TNB Substation Corridor Scan (GPR + EML)",
    description: "Complete utility mapping for major electrical substation using GPR and EML detection. Located buried power cables, conduits, and unknown utilities within the corridor before infrastructure upgrade. Value: Prevented costly cable strikes during excavation.",
    imageUrl: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80"
  },
  {
    title: "Telekom Fiber Route Survey (As-Built)",
    description: "As-built survey for fiber optic infrastructure route spanning 15km through urban and suburban areas. Documented existing installations, pole locations, and underground conduits. Client: Telekom Malaysia.",
    imageUrl: "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?w=600&q=80"
  },
  {
    title: "Water Reticulation Mapping (PAS-style practice)",
    description: "Underground utility mapping following PAS guidelines for water distribution network. Located and mapped water mains, valves, and service connections across residential development. Delivered BIM-ready 3D model for infrastructure management.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
  },
  {
    title: "Highway Infrastructure Survey",
    description: "Topographical survey for 50km highway development project. Delivered high-accuracy terrain data, feature mapping, and cross-sections for engineering design. Used RTK GPS and Total Station for precision control.",
    imageUrl: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&q=80"
  },
  {
    title: "Port Hydrographic Survey",
    description: "Basic hydrographic survey for port expansion project. Mapped bathymetry, navigation channels, and underwater obstructions. Supported dredging operations and safe navigation planning.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80"
  },
  {
    title: "Urban Utility Detection - KL City Center",
    description: "Comprehensive GPR and EML scanning for underground utility detection in dense urban environment. Located fiber, power, water, and gas infrastructure before major redevelopment. Reduced excavation risks and supported safe construction planning.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
  }
]

export default function Projects() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-soft to-white">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6 text-center">
              Our Projects
            </h1>
            <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
              Showcase of Recent Work Across Malaysia
            </p>
          </div>
        </Reveal>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Reveal key={index} delay={index * 0.1}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  imageUrl={project.imageUrl}
                  href="#"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-soft">
        <Reveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100+</div>
                <div className="text-gray-600 font-medium">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">50+</div>
                <div className="text-gray-600 font-medium">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">10+</div>
                <div className="text-gray-600 font-medium">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">100%</div>
                <div className="text-gray-600 font-medium">Accuracy Guaranteed</div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer />
    </main>
  )
}