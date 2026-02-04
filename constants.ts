import { Event, FaqItem, NavLink, StoryItem } from './types';
import { Shield, Heart, Globe, Users, Coffee, Briefcase } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { label: 'Network', href: '#network' },
  { label: 'Mentorship', href: '#mentorship' },
  { label: 'Events', href: '#events' },
  { label: 'Marketplace', href: '#marketplace' },
];

export const UPCOMING_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Mindful Leadership',
    date: 'OCT 24 • Online',
    type: 'Online',
    imageUrl: 'https://picsum.photos/id/42/400/500'
  },
  {
    id: '2',
    title: 'NYC Community Potluck',
    date: 'OCT 28 • Brooklyn',
    type: 'In-Person',
    location: 'Brooklyn, NY',
    imageUrl: 'https://picsum.photos/id/76/400/500'
  },
  {
    id: '3',
    title: 'Career Pivots: Finding Purpose',
    date: 'NOV 02 • Online',
    type: 'Online',
    imageUrl: 'https://picsum.photos/id/20/400/500'
  },
  {
    id: '4',
    title: 'Morning Breathwork',
    date: 'NOV 05 • London',
    type: 'In-Person',
    imageUrl: 'https://picsum.photos/id/338/400/500'
  },
  {
    id: '5',
    title: 'Founder Circles',
    date: 'NOV 08 • Online',
    type: 'Online',
    imageUrl: 'https://picsum.photos/id/1/400/500'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Who is MettaMate actually for?",
    answer: "MettaMate is for anyone seeking deeper connection based on shared values and lived experience. Whether you are looking for professional mentorship, meaningful friendship, or a life partner, our ecosystem supports the whole person."
  },
  {
    question: "Is this just a dating site?",
    answer: "No. While many find partners here, MettaMate is an ecosystem for life. Over 60% of our connections are non-romantic, focusing on mentorship, career growth, and community initiatives."
  },
  {
    question: "How do you ensure safety?",
    answer: "Safety is our baseline. We use a combination of human verification, community vouching systems, and a zero-tolerance policy for harassment. We prioritize quality of members over quantity."
  },
  {
    question: "Is my privacy protected?",
    answer: "Absolutely. We do not sell data to advertisers. Your profile visibility is in your control, and we offer granular privacy settings to ensure you share only what you are comfortable with."
  }
];

// Updated to include human elements
export const FEATURES = [
  {
    id: 'mentorship',
    category: "Mentorship",
    title: "Guidance from shared history",
    desc: "Connect with mentors who don't just know the industry, they know the journey.",
    personName: "Sarah J.",
    personRole: "Design Leader",
    image: "https://picsum.photos/id/64/400/400"
  },
  {
    id: 'career',
    category: "Career Hub",
    title: "Opportunities that fit you",
    desc: "Find roles in organizations that value your specific lived experience.",
    personName: "David C.",
    personRole: "Founder",
    image: "https://picsum.photos/id/91/400/400"
  },
  {
    id: 'relationships',
    category: "Relationships",
    title: "Foundations for the future",
    desc: "Meet people who share your values before they share your time.",
    personName: "Marcus & Pri",
    personRole: "Members since '22",
    image: "https://picsum.photos/id/338/400/400"
  },
  {
    id: 'stories',
    category: "Community Stories",
    title: "Narratives that validate",
    desc: "Read and share stories that remind you that you are never alone.",
    personName: "Amara K.",
    personRole: "Writer",
    image: "https://picsum.photos/id/129/400/400"
  }
];

export const SUPPORT_INITIATIVES = [
  {
    title: "Small Business Alliance",
    image: "https://picsum.photos/id/119/400/300",
    desc: "Support entrepreneurs within the network."
  },
  {
    title: "Wellness Collective",
    image: "https://picsum.photos/id/338/400/300",
    desc: "Mental health resources and support groups."
  },
  {
    title: "Educational Grants",
    image: "https://picsum.photos/id/201/400/300",
    desc: "Funding the next generation of leaders."
  }
];