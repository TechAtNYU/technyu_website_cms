// index.ts - Schema exports
// Documents
import teamMember from './teamMember'
import program from './program'
import value from './value'
import eboardBio from './eboardBio'

// Legacy documents (can be deprecated after migration)
import programRole from './programRole'
import faq from './faq'
import companyLogo from './companyLogo'
import galleryImage from './galleryImage'

// Embedded Objects
import stickyStep from './objects/stickyStep'
import partnerLogo from './objects/partnerLogo'
import role from './objects/role'
import faqItem from './objects/faqItem'
import contactLink from './objects/contactLink'

// Section Blocks
import textSection from './sections/textSection'
import stickyScrollSection from './sections/stickyScrollSection'
import rolesSection from './sections/rolesSection'
import faqSection from './sections/faqSection'
import logoSliderSection from './sections/logoSliderSection'
import ctaSection from './sections/ctaSection'

export const schemaTypes = [
  // 1. Embedded Objects (must be registered FIRST - they're referenced by sections)
  stickyStep,
  partnerLogo,
  role,
  faqItem,
  contactLink,

  // 2. Section Blocks (must be registered BEFORE documents that use them)
  textSection,
  stickyScrollSection,
  rolesSection,
  faqSection,
  logoSliderSection,
  ctaSection,

  // 3. Documents (can now reference objects and sections)
  teamMember,
  program,
  value,
  eboardBio,

  // 4. Legacy documents (keep for backwards compatibility during migration)
  programRole,
  faq,
  companyLogo,
  galleryImage
]
