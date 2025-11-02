import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: 'AHE Technology — %s',
    default: 'AHE Technology — Land Surveying, Underground Utility Mapping, 3D Modeling',
  },
  description: 'AHE Technology Sdn Bhd: Land Surveying, Underground Utility Mapping, and 3D Surface/Subsurface Modeling across Malaysia.',
  keywords: 'land surveying, utility mapping, 3D modeling, Malaysia, GPS, GPR, LiDAR, underground utility detection, GPR, EML',
  openGraph: {
    title: 'AHE Technology — Land Surveying, Underground Utility Mapping, 3D Modeling',
    description: 'AHE Technology Sdn Bhd: Land Surveying, Underground Utility Mapping, and 3D Surface/Subsurface Modeling across Malaysia.',
    url: siteUrl,
    siteName: 'AHE Technology',
    images: [
      {
        url: `${siteUrl}/og.jpg`,
        width: 1200,
        height: 630,
        alt: 'AHE Technology',
      },
    ],
    locale: 'en_MY',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AHE Technology — Land Surveying, Underground Utility Mapping, 3D Modeling',
    description: 'AHE Technology Sdn Bhd: Land Surveying, Underground Utility Mapping, and 3D Surface/Subsurface Modeling across Malaysia.',
    images: [`${siteUrl}/og.jpg`],
  },
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' }, // SVG fallback
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

// Structured Data (JSON-LD)
const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'AHE Technology Sdn Bhd',
  url: siteUrl,
  logo: `${siteUrl}/favicon.ico`,
  // 🔧 Replace below with your real social media links later
  sameAs: [],
  // 🔧 Replace below with your real contact info later
  contactPoint: {
    '@type': 'ContactPoint',
    // telephone: '+60 __-_______',
    // email: 'hello@ahetech.example',
    contactType: 'Customer Service',
  },
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'AHE Technology',
  url: siteUrl,
  // searchAction disabled (no site search)
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Site Verification - 🔧 Replace __GSC_TOKEN_TO_PASTE__ with your actual token */}
        <meta name="google-site-verification" content="__GSC_TOKEN_TO_PASTE__" />
      </head>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
      </body>
    </html>
  )
}