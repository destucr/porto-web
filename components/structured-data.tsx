export const SITE_URL = 'https://destucikal.site'
export const PERSON_ID = `${SITE_URL}/#person`

export function StructuredData() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Destu Cikal',
    url: SITE_URL,
    image: `${SITE_URL}/images/logo/og-cover.png`,
    jobTitle: 'iOS and macOS Developer',
    sameAs: [
      'https://linkedin.com/in/destucikal',
      'https://github.com/destucr',
    ],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Apple Developer Academy @ BINUS',
      },
      {
        '@type': 'CollegeOrUniversity',
        name: 'Telkom University',
      },
    ],
    knowsAbout: ['iOS Development', 'macOS Development', 'Swift', 'UIKit', 'SwiftUI', 'AppKit', 'Mobile App Development'],
    description:
      'iOS and macOS developer crafting native apps with Swift, UIKit, SwiftUI and AppKit. Maker of Keypause, featured on Product Hunt. Apple Developer Academy graduate.',
  }

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Destu Cikal',
    url: SITE_URL,
    author: { '@id': PERSON_ID },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([personSchema, websiteSchema]),
      }}
    />
  )
}
