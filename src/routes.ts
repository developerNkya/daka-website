export const pages = {
  home: () => import('./pages/Home'),
  about: () => import('./pages/About'),
  finance: () => import('./pages/FinancialHub'),
  careers: () => import('./pages/Careers'),
  career: () => import('./pages/CareerDetails'),
  contact: () => import('./pages/Contact'),
  admin: () => import('./pages/admin/Admin'),
  legal: () => import('./pages/Legal'),
  missing: () => import('./pages/NotFound'),
}

export type PageKey = keyof typeof pages

export function selectPage(pathname: string): PageKey {
  const path = pathname.replace(/\/+$/, '') || '/'
  switch (path) {
    case '/': return 'home'
    case '/about': return 'about'
    case '/financial-hub': return 'finance'
    case '/careers': return 'careers'
    case '/contact': return 'contact'
    case '/admin':
    case '/admin/login': return 'admin'
    case '/privacy':
    case '/terms': return 'legal'
    default: return /^\/careers\/[^/]+$/.test(path) ? 'career' : 'missing'
  }
}
