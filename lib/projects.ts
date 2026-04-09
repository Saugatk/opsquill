export type Project = {
  id: string
  title: string
  category: 'Live' | 'Internal'
  summary: string
  whatWeDid: string[]
  tech?: string[]
  href?: string // only for live
  image?: string // CSS class for gradient placeholder or URL
  imageUrl?: string // direct URL for placeholder images
  initials?: string
}

export const liveProjects: Project[] = [
  {
    id: 'wildflow',
    title: 'Wildflow Jungle Retreat',
    category: 'Live',
    summary:
      'A premium hospitality website with clean UI, responsive design, and conversion-focused layout. Built to drive bookings and showcase the retreat experience.',
    whatWeDid: [
      'Designed and developed a fully responsive hospitality website',
      'Implemented conversion-focused layout with clear CTAs',
      'Built mobile-first responsive design across all breakpoints',
      'Optimized page performance and SEO for organic discovery',
      'Integrated inquiry and booking flow',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    href: 'https://wildflowhomestay.com',
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Wildflow+Retreat',
    initials: 'WF',
  },
  {
    id: 'sparkle',
    title: 'Sparkle Nature Guide Service',
    category: 'Live',
    summary:
      'High-end travel/tour experience site designed for trust, clarity, and inquiry conversion. Showcases nature guide services with a premium visual experience.',
    whatWeDid: [
      'Crafted a premium visual identity for nature tourism',
      'Built trust-focused UI with testimonials and service showcases',
      'Developed responsive gallery and service listing pages',
      'Implemented inquiry/booking form flow',
      'Deployed with optimized performance on Vercel',
    ],
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
    href: 'https://sparklenatureguide.com',
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Sparkle+Nature',
    initials: 'SN',
  },
]

export const internalProjects: Project[] = [
  {
    id: 'workforce',
    title: 'Workforce Management System',
    category: 'Internal',
    summary:
      'A full-featured workforce management platform with employee profiles, attendance tracking, task assignment, and payroll reporting. Designed to replace spreadsheet-based HR workflows.',
    whatWeDid: [
      'Built employee management with role-based access control',
      'Developed attendance and timesheet tracking modules',
      'Created task assignment and project tracking workflows',
      'Implemented payroll calculation and reporting views',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Workforce+Mgmt',
    initials: 'WM',
  },
  {
    id: 'hospital',
    title: 'Hospital Management System',
    category: 'Internal',
    summary:
      'An admin dashboard for hospital operations including patient records, appointment scheduling, staff management, and billing workflows.',
    whatWeDid: [
      'Designed patient record management system',
      'Built appointment scheduling and calendar integration',
      'Implemented staff and department management',
      'Created billing and invoice generation modules',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Hospital+Mgmt',
    initials: 'HM',
  },
  {
    id: 'restaurant',
    title: 'Restaurant Management System',
    category: 'Internal',
    summary:
      'An integrated restaurant management tool covering table management, order/KOT tracking, inventory, and billing for dine-in and takeout operations.',
    whatWeDid: [
      'Built table and reservation management system',
      'Developed KOT (Kitchen Order Ticket) tracking',
      'Implemented menu management and inventory tracking',
      'Created billing and daily reporting dashboard',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Restaurant+Mgmt',
    initials: 'RM',
  },
  {
    id: 'gym',
    title: 'Gym Management System',
    category: 'Internal',
    summary:
      'A membership and fitness management platform with member tracking, class scheduling, payment management, and trainer assignment features.',
    whatWeDid: [
      'Built membership management with subscription tracking',
      'Developed class scheduling and booking system',
      'Implemented trainer assignment and workout tracking',
      'Created payment and renewal management',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Gym+Mgmt',
    initials: 'GM',
  },
  {
    id: 'education',
    title: 'Education / Mentor-led Learning Platform',
    category: 'Internal',
    summary:
      'A structured learning management platform focused on mentor-led instruction, progress tracking, and assignment workflows for educational institutions.',
    whatWeDid: [
      'Designed course and curriculum management system',
      'Built student-mentor interaction and assignment workflows',
      'Implemented progress tracking and grading modules',
      'Created dashboard for institutional admin oversight',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'https://placehold.co/600x400/0B1220/3B82F6?text=Education+LMS',
    initials: 'ED',
  },
]

export const allProjects: Project[] = [...liveProjects, ...internalProjects]
