export interface BlogPost {
  id: string
  title: string
  date: string
  category: string
  excerpt: string
  image: string
}

export const blogPosts: BlogPost[] = [
  {
    id: 'p1',
    title: 'Top Tech Deals This Week',
    date: 'Jan 01, 2026',
    category: 'Deals',
    excerpt:
      'Discover the best discounts on audio, wearables, and accessories. Limited stock available—don’t miss out.',
    image: 'https://placehold.co/960x540/png?text=Blog+Post+1',
  },
  {
    id: 'p2',
    title: 'How to Choose the Perfect Headphones',
    date: 'Dec 20, 2025',
    category: 'Guides',
    excerpt:
      'A quick guide to drivers, noise cancellation, comfort, and what matters most for your daily listening.',
    image: 'https://placehold.co/960x540/png?text=Blog+Post+2',
  },
  {
    id: 'p3',
    title: 'New Arrivals: Drones & Action Cameras',
    date: 'Dec 02, 2025',
    category: 'New Arrivals',
    excerpt:
      'From compact drones to 4K action cameras, explore the latest gear built for creators and adventurers.',
    image: 'https://placehold.co/960x540/png?text=Blog+Post+3',
  },
]
