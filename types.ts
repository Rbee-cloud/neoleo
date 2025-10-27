
import type { ReactElement } from 'react';

export interface Service {
  icon: ReactElement;
  title: string;
  description: string;
}

export interface Market {
  name: string;
  image: string;
  description: string;
}

export interface TeamMember {
  name: string;
  title: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

export interface ImpactStat {
  value: string;
  label: string;
}
