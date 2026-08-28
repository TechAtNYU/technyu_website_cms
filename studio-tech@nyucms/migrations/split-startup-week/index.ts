import {createIfNotExists, defineMigration} from 'sanity/migrate'

const LEGACY_STARTUP_WEEK_ID = '559412f0-6f5e-41a9-bfa4-582b968f9190'
const BUILDATHON_ID = 'program-buildathon'
const NYSW_ID = 'program-nysw'

type UnknownRecord = Record<string, unknown>

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function asSections(value: unknown): UnknownRecord[] {
  return Array.isArray(value) ? value.filter(isRecord) : []
}

function sectionOfType(sections: UnknownRecord[], type: string): UnknownRecord | undefined {
  return sections.find((section) => section._type === type)
}

function portableText(key: string, text: string): UnknownRecord {
  return {
    _key: key,
    _type: 'block',
    children: [
      {
        _key: `${key}-span`,
        _type: 'span',
        marks: [],
        text,
      },
    ],
    markDefs: [],
    style: 'normal',
  }
}

function copyOptional(document: UnknownRecord, field: string): UnknownRecord {
  return document[field] === undefined ? {} : {[field]: document[field]}
}

function buildStickySection(source: UnknownRecord | undefined): UnknownRecord | undefined {
  if (!source) return undefined

  const items = Array.isArray(source.items) ? source.items.filter(isRecord) : []
  const buildathonItems = items.filter(
    (item) => typeof item.title === 'string' && item.title.toLowerCase().includes('buildathon'),
  )

  if (buildathonItems.length === 0) return undefined

  return {
    ...source,
    heading: 'Buildathon Format',
    items: buildathonItems,
  }
}

function nyswStickySection(source: UnknownRecord | undefined): UnknownRecord | undefined {
  if (!source) return undefined

  const items = Array.isArray(source.items) ? source.items.filter(isRecord) : []
  const nyswItems = items.filter(
    (item) =>
      typeof item.title !== 'string' || !item.title.toLowerCase().includes('buildathon'),
  )

  if (nyswItems.length === 0) return undefined

  return {
    ...source,
    heading: 'NYSW Programming',
    items: nyswItems,
  }
}

export default defineMigration({
  title: 'Split Startup Week into Buildathon and NYSW programs',
  documentTypes: ['program'],
  filter: `_id == "${LEGACY_STARTUP_WEEK_ID}"`,

  migrate: {
    document(document) {
      const source = document as UnknownRecord
      const sections = asSections(source.sections)
      const logoSlider = sectionOfType(sections, 'logoSliderSection')
      const stickyScroll = sectionOfType(sections, 'stickyScrollSection')
      const roles = sectionOfType(sections, 'rolesSection')
      const buildathonSticky = buildStickySection(stickyScroll)
      const nyswSticky = nyswStickySection(stickyScroll)
      const sourceHero = isRecord(source.hero) ? source.hero : {}

      const buildathonSections = [logoSlider, buildathonSticky].filter(isRecord)
      const nyswSections = [logoSlider, nyswSticky, roles].filter(isRecord)

      return [
        createIfNotExists({
          _id: BUILDATHON_ID,
          _type: 'program',
          name: 'Buildathon',
          slug: {_type: 'slug', current: 'buildathon'},
          tagline: 'Build something ambitious in 48 hours',
          order: 3,
          descriptionSmall:
            'Team up, build under pressure, and turn an ambitious idea into a working project.',
          descriptionLarge:
            "Tech@NYU's 48-hour hackathon brings students together to turn ambitious ideas into working projects with a team.",
          hero: {
            title: 'Buildathon',
            body: [
              portableText(
                'buildathon-intro',
                "Tech@NYU's 48-hour hackathon brings students together to turn ambitious ideas into working projects with a team.",
              ),
            ],
            ...copyOptional(sourceHero, 'logoImage'),
            ...copyOptional(sourceHero, 'heroImage'),
          },
          apply: {
            status: false,
            statusText: 'Applications opening soon',
          },
          externalSite: 'https://nyusw.com/buildathon',
          sections: buildathonSections,
          ...copyOptional(source, 'desktopImage'),
          ...copyOptional(source, 'contacts'),
        }),
        createIfNotExists({
          _id: NYSW_ID,
          _type: 'program',
          name: 'NYSW',
          slug: {_type: 'slug', current: 'nysw'},
          tagline: 'New York Startup Week',
          order: 4,
          descriptionSmall:
            'Meet founders, operators, investors, and students through a week of startup programming.',
          descriptionLarge:
            "Help bring NYU's startup community together through student-run speakers, panels, workshops, and networking.",
          hero: {
            title: 'New York Startup Week',
            body: [
              portableText(
                'nysw-intro',
                "Tech@NYU brings NYU's startup community together through student-run speakers, panels, workshops, and networking.",
              ),
              portableText(
                'nysw-community',
                'Join the student committee that makes the week happen and connects NYU builders with founders, operators, and investors across New York City.',
              ),
            ],
            ...copyOptional(sourceHero, 'logoImage'),
            ...copyOptional(sourceHero, 'heroImage'),
          },
          apply: {
            status: false,
            statusText: 'Applications opening soon',
          },
          externalSite: 'https://nyusw.com',
          sections: nyswSections,
          ...copyOptional(source, 'desktopImage'),
          ...copyOptional(source, 'contacts'),
        }),
      ]
    },
  },
})
