export function httpsUrl(value: string | undefined) {
  if (!value) return ''
  try {
    const url = new URL(value)
    return url.protocol === 'https:' && !url.username && !url.password ? url.toString() : ''
  } catch {
    return ''
  }
}

export const site = {
  name: 'DaKa World',
  location: 'Dar es Salaam, Tanzania',
  description: 'Connecting people, businesses and institutions to opportunities, markets and growth.',
  origin: httpsUrl(import.meta.env.VITE_SITE_URL).replace(/\/$/, ''),
  financialHub: httpsUrl(import.meta.env.VITE_FINANCIAL_HUB_URL),
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL?.trim() || 'info@example.invalid',
  contactPhone: import.meta.env.VITE_CONTACT_PHONE?.trim() || '+255 000 000 000',
  contactAddress: import.meta.env.VITE_CONTACT_ADDRESS?.trim() || 'Dar es Salaam, Tanzania',
  sampleContactDetails: !import.meta.env.VITE_CONTACT_EMAIL?.trim() || !import.meta.env.VITE_CONTACT_PHONE?.trim() || !import.meta.env.VITE_CONTACT_ADDRESS?.trim(),
  linkedin: httpsUrl(import.meta.env.VITE_LINKEDIN_URL),
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/financial-hub', label: 'Financial Hub' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
] as const
