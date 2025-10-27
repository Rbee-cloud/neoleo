import React from 'react';
import type { Service, Market, TeamMember, Testimonial, ImpactStat } from './types';

// Icons for services - Modern, two-tone SVG components
const RegulationIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21.5C16.1421 21.5 19.5 18.1421 19.5 14C19.5 9.85786 16.1421 6.5 12 6.5C7.85786 6.5 4.5 9.85786 4.5 14C4.5 18.1421 7.85786 21.5 12 21.5Z" opacity=".4"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.5V2.5L10.5 4.5M12 2.5L13.5 4.5"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 14L11 16L15 12"></path></svg>;
const MarketAccessIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" opacity=".4"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 22C16 18 19 15.4183 19 10C19 5.58172 15.866 2 12 2C8.13401 2 5 5.58172 5 10C5 15.4183 8 18 12 22Z"></path></svg>;
const CommercialStrategyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.5 12.5L8.5 8.5L12.5 12.5L17.5 5.5L21.5 8.5" opacity=".4"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.5 19.5V4.5C2.5 3.39543 3.39543 2.5 4.5 2.5H19.5C20.6046 2.5 21.5 3.39543 21.5 4.5V19.5C21.5 20.6046 20.6046 21.5 19.5 21.5H4.5C3.39543 21.5 2.5 20.6046 2.5 19.5Z"></path></svg>;
const LifecycleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-brand-blue" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"></path><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6V12L16 14" opacity=".4"></path></svg>;

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Markets', href: '#markets' },
  { name: 'Team', href: '#team' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  { icon: <RegulationIcon />, title: 'Regulatory Consultation', description: 'Navigating complex global regulatory landscapes with precision and foresight to ensure compliance and expedite approvals.' },
  { icon: <MarketAccessIcon />, title: 'Product Market Access', description: 'Unlocking new territories by crafting bespoke entry strategies that resonate with local healthcare systems and payer demands.' },
  { icon: <CommercialStrategyIcon />, title: 'Pharma Commercialization', description: 'From launch sequencing to sales force effectiveness, we build robust commercial engines that drive sustainable growth.' },
  { icon: <LifecycleIcon />, title: 'Lifecycle Management', description: 'Maximizing your product’s value at every stage, from clinical development to post-launch optimization and patent expiry.' },
];

export const MARKETS: Market[] = [
  { name: 'India', image: 'https://images.unsplash.com/photo-1587732559009-94d7d3530863?q=80&w=1920&auto=format&fit=crop', description: 'A dynamic powerhouse of pharmaceutical manufacturing. We leverage deep local networks to navigate its complex supply chain and regulatory environment.' },
  { name: 'Colombia', image: 'https://images.unsplash.com/photo-1594100232491-908a3a035515?q=80&w=1920&auto=format&fit=crop', description: 'As a gateway to Latin America, Colombia offers a rapidly evolving healthcare market. Our expertise ensures a smooth entry and sustained growth.' },
  { name: 'Brazil', image: 'https://images.unsplash.com/photo-1483729558449-49ef09a8d42e?q=80&w=1920&auto=format&fit=crop', description: 'The largest market in South America presents unique challenges and opportunities. We provide the strategic insights needed to succeed with ANVISA and beyond.' },
  { name: 'Portugal', image: 'https://images.unsplash.com/photo-1582233841315-d35092a0a202?q=80&w=1920&auto=format&fit=crop', description: 'An established European market with access to the broader EU. Our strategies are tailored for success within the European Medicines Agency framework.' },
  { name: 'Mexico', image: 'https://images.unsplash.com/photo-1512810389923-a553c85da924?q=80&w=1920&auto=format&fit=crop', description: 'A key North American market with a significant demand for specialized medicines. We bridge cultural and regulatory gaps to ensure successful commercialization.' },
];

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Dr. Evelyn Reed', title: 'CEO & Founder', bio: 'With over 25 years in global pharma, Evelyn is a visionary leader specializing in market access for critical care products.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop' },
  { name: 'Marco Silva', title: 'Head of LATAM Operations', bio: 'A Brazil native, Marco possesses unparalleled expertise in the regulatory and commercial landscapes of South America.', image: 'https://images.unsplash.com/photo-1557862921-37829c790f19?q=80&w=800&auto=format&fit=crop' },
  { name: 'Aarav Sharma', title: 'Director, Asia Markets', bio: 'Aarav’s strategic insights have been instrumental in launching over 50 products across the Indian subcontinent.', image: 'https://images.unsplash.com/photo-1590086782792-42dd2350150d?q=80&w=800&auto=format&fit=crop' },
  { name: 'Sofia Ferreira', title: 'EU Regulatory Lead', bio: 'Based in Lisbon, Sofia masterfully navigates the complexities of the EMA, securing approvals for our partners.', image: 'https://images.unsplash.com/photo-1520466209939-4b6b58415715?q=80&w=800&auto=format&fit=crop' },
];

export const IMPACT_STATS: ImpactStat[] = [
  { value: '25', label: 'Years of Experience' },
  { value: '15', label: 'Countries Served' },
  { value: '100', label: 'Projects Delivered' },
  { value: '2', label: 'Billion Patients Impacted' },
];

export const TESTIMONIALS: Testimonial[] = [
  { quote: 'LeoCytte’s guidance was the catalyst for our successful launch in Brazil. Their local expertise is second to none.', author: 'Carlos Gutiérrez', company: 'CEO, InnovaCare Pharma' },
  { quote: 'Navigating the EU market seemed daunting until we partnered with LeoCytte. Their strategic clarity and execution were flawless.', author: 'Isabelle Dubois', company: 'Head of Global Expansion, Sentinel Biologics' },
  { quote: 'The depth of their regulatory knowledge in India saved us months of potential delays. A truly invaluable partner.', author: 'Rohan Mehta', company: 'COO, Apex Generics' },
  { quote: 'Their commercialization strategy for our injectable product in Mexico was a game-changer. We saw a 200% ROI in the first year.', author: 'Elena Rodriguez', company: 'Director, VidaMed' },
];