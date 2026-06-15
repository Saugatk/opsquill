export type Project = {
  id: string
  title: string
  category: string 
  summary: string
  whatWeDid: string[]
  tech?: string[]
  href?: string 
  image?: string 
  imageUrl?: string 
  initials?: string
}

export const liveProjects: Project[] = [
  {
    id: 'wildflow',
    title: 'Wildflow Jungle Retreat',
    category: 'Website',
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
    imageUrl: '/images/img1.png',
    initials: 'WF',
  },
  {
    id: 'sparkle',
    title: 'Sparkle Nature Guide Service',
    category: 'Website',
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
    imageUrl: '/images/img3.png',
    initials: 'SN',
  },
  {
  id: 'khukuri-menu',
  title: 'Khukuri Restaurant & Bar Menu',
  category: 'Website',
  summary:
    'A QR-based digital menu experience for Khukuri Restaurant & Bar featuring swimming pool venue integration. Designed for fast access, clean readability, and mobile-first usability.',
  whatWeDid: [
    'Built a QR-accessible digital menu system',
    'Designed mobile-first UI for fast restaurant browsing',
    'Optimized layout for low-friction food selection',
    'Integrated venue branding for restaurant + pool experience',
    'Deployed for instant access via Vercel',
  ],
  tech: ['Next.js', 'React', 'Tailwind CSS', 'Vercel'],
  href: 'https://swimmingpoolrestro.vercel.app/',
  imageUrl: '/images/img2.png',
  initials: 'KR',
},
{
  id: 'k-kinfotech',
  title: 'K-K InfoTech Projects',
  category: 'Website',
  summary:
    'Web development work at K-K InfoTech focused on building client websites, UI systems, and production-ready frontend implementations.',
  whatWeDid: [
    'Developed responsive client websites using Next.js',
    'Implemented modern UI components and reusable layouts',
    'Worked on performance optimization and clean architecture',
    'Collaborated on production deployments and maintenance',
    'Translated UI designs into production-ready interfaces',
  ],
  tech: ['Next.js', 'React', 'Tailwind CSS'],
  href: 'https://k-kinfotech.com/',
  imageUrl: '/images/img7.png',
  initials: 'KK',
},
]

export const internalProjects: Project[] = [
  // ==================== NEW 3D & AR PROJECTS ====================
  {
    id: 'restaurant-3d-1',
    title: 'Fine Dining 3D Experience',
    category: '3D Walkthrough',
    summary:
      'An immersive, high-fidelity 3D walkthrough of a luxury restaurant. We used Gaussian Splatting to capture the exact mood and ambiance of the space.',
    whatWeDid: [
      'Captured spatial data using high-resolution scanning',
      'Processed Gaussian Splats for photorealistic rendering',
      'Optimized 3D assets for seamless web browser performance',
      'Implemented interactive navigation hotspots',
    ],
    tech: ['Gaussian Splatting', 'SuperSplat', 'Three.js', 'WebGPU'],
    imageUrl: 'https://placehold.co/600x400/0B1220/C8A97E?text=Restaurant+3D+1',
    initials: 'R1',
  },
  {
    id: 'restaurant-3d-2',
    title: 'Modern Bistro Virtual Tour',
    category: '3D Walkthrough',
    summary:
      'A complete interactive 3D tour of a modern bistro, allowing potential customers to explore the seating and interior design before visiting.',
    whatWeDid: [
      'Created an optimized mesh-based 3D environment',
      'Developed a smooth first-person navigation system',
      'Integrated a custom lighting setup to mimic the venue mood',
      'Ensured fast loading times across mobile and desktop',
    ],
    tech: ['Three.js', 'React Three Fiber', 'WebGL'],
    imageUrl: 'https://placehold.co/600x400/0B1220/C8A97E?text=Restaurant+3D+2',
    initials: 'R2',
  },
  {
    id: 'saloon-3d',
    title: 'Premium Grooming Saloon Tour',
    category: '3D Walkthrough',
    summary:
      'A high-end virtual tour of a luxury grooming saloon, showcasing the premium facilities and professional environment.',
    whatWeDid: [
      'Full spatial capture and 3D reconstruction of the venue',
      'Implemented interactive 360° view points',
      'Optimized textures for a high-end, luxury visual feel',
      'Integrated seamlessly into a brand website',
    ],
    tech: ['Gaussian Splatting', 'Three.js', 'Vercel'],
    imageUrl: 'https://placehold.co/600x400/0B1220/C8A97E?text=Saloon+3D',
    initials: 'SL',
  },
  {
    id: 'ar-food-menu',
    title: 'Interactive AR Food Menu',
    category: 'AR',
    summary:
      'An augmented reality experience allowing diners to place photorealistic 3D food models on their real-world table via their smartphone camera.',
    whatWeDid: [
      'Created high-poly 3D food models with realistic textures',
      'Optimized models to GLB format for fast WebAR loading',
      'Implemented a "no-app-required" AR viewer',
      'Created interactive touch controls to rotate and scale items',
    ],
    tech: ['WebAR', 'Google Model-Viewer', 'Blender'],
    imageUrl: 'https://placehold.co/600x400/0B1220/C8A97E?text=AR+Food+Menu',
    initials: 'AF',
  },
  {
    id: 'ar-saloon-product',
    title: 'Saloon Product AR Viewer',
    category: 'AR',
    summary:
      'A specialized AR viewer for luxury grooming products, letting customers see the product in their own space before purchasing.',
    whatWeDid: [
      'Developed precise 3D models of product packaging',
      'Implemented real-world scale accuracy for AR placement',
      'Integrated AR triggers for a seamless user journey',
      'Optimized asset pipeline for rapid mobile deployment',
    ],
    tech: ['WebAR', 'Three.js', 'Blender'],
    imageUrl: 'https://placehold.co/600x400/0B1220/C8A97E?text=Product+AR',
    initials: 'PA',
  },

  // ==================== ORIGINAL SOFTWARE PROJECTS ====================
  {
  id: 'scopeos',
  title: 'ScopeOS',
  category: 'Software',
  summary:
    'A business operations system designed to streamline workflows, manage core operational data, and centralize internal tools into a single platform.',
  whatWeDid: [
    'Designed modular system architecture for scalable business operations',
    'Built centralized dashboard for operational control and monitoring',
    'Implemented structured data workflows for internal processes',
    'Developed role-based access and system-level permissions',
  ],
  tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
  imageUrl: '/images/img4.png',
   href: 'https://scopeos.vercel.app/',
  initials: 'SO',
},
{
    id: 'workforce',
    title: 'Workforce Management System',
    category: 'Software',
    summary:
      'A full-featured workforce management platform with employee profiles, attendance tracking, task assignment, and payroll reporting.',
    whatWeDid: [
      'Built employee management with role-based access control',
      'Developed attendance and timesheet tracking modules',
      'Created task assignment and project tracking workflows',
      'Implemented payroll calculation and reporting views',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'images/img6.png',
    href: 'https://pms-i63cb20c4-aaryan-karkis-projects.vercel.app/auth/login',
    initials: 'WM',
  },
  {
    id: 'restaurant-mgmt',
    title: 'Restaurant Management System',
    category: 'Software',
    summary:
      'An integrated restaurant management tool covering table management, order/KOT tracking, inventory, and billing.',
    whatWeDid: [
      'Built table and reservation management system',
      'Developed KOT (Kitchen Order Ticket) tracking',
      'Implemented menu management and inventory tracking',
      'Created billing and daily reporting dashboard',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'images/img8.png',
    initials: 'RM',
  },
  {
    id: 'education',
    title: 'Education / Mentor-led Learning Platform',
    category: 'Software',
    summary:
      'A structured learning management platform focused on mentor-led instruction, progress tracking, and assignment workflows.',
    whatWeDid: [
      'Designed course and curriculum management system',
      'Built student-mentor interaction and assignment workflows',
      'Implemented progress tracking and grading modules',
      'Created dashboard for institutional admin oversight',
    ],
    tech: ['Next.js', 'React', 'Node.js', 'PostgreSQL'],
    imageUrl: 'images/img5.png',
    href: 'https://frysta.vercel.app/',
    initials: 'ED',
  },
]

export const allProjects: Project[] = [...liveProjects, ...internalProjects]