
import React from 'react';
import { Layout, Server, Cpu, ShoppingCart, Users, Briefcase, Boxes, Gamepad2 } from 'lucide-react';
import { Project, ExpertiseItem } from './types';

export const EXPERTISE: ExpertiseItem[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    skills: ['React.js & Redux', 'Next.js & TypeScript', 'Tailwind CSS', 'HTML5 & Responsive Design'],
    icon: 'Layout',
    colorClass: 'text-blue-400 bg-blue-500/10',
  },
  {
    id: 'backend',
    title: 'Backend Architecture',
    skills: ['Node.js & Express', 'RESTful API Design', 'MongoDB & SQL', 'Python Scripting'],
    icon: 'Server',
    colorClass: 'text-purple-400 bg-purple-500/10',
  },
  {
    id: 'solutions',
    title: 'Custom Solutions',
    skills: ['SaaS Platforms', 'Enterprise Dashboards', 'Rapid MVP Development', 'Git & Version Control'],
    icon: 'Cpu',
    colorClass: 'text-amber-500 bg-amber-600/10',
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'nexuspos',
    title: 'NexusPOS',
    tag: 'SaaS',
    description: 'A comprehensive Point of Sale system designed for retail scalability, inventory tracking, and real-time sales analytics.',
    technologies: ['React', 'Node.js'],
    icon: 'ShoppingCart',
    gradient: 'from-indigo-900/20 to-neutral-900',
  },
  {
    id: 'nexuscrm',
    title: 'NexusCRM',
    tag: 'Enterprise',
    description: 'Customer Relationship Management tool facilitating lead tracking, client communication pipelines, and automated follow-ups.',
    technologies: ['MongoDB', 'Express'],
    icon: 'Users',
    gradient: 'from-emerald-900/20 to-neutral-900',
  },
  {
    id: 'nexushrm',
    title: 'NexusHRM',
    tag: 'Internal Tool',
    description: 'Human Resource Management system streamlining employee onboarding, payroll processing, and performance reviews.',
    technologies: ['SQL', 'React'],
    icon: 'Briefcase',
    gradient: 'from-amber-900/20 to-neutral-900',
  },
  {
    id: 'inventory',
    title: 'Inventory Sys',
    tag: 'Logistics',
    description: 'Real-time stock management dashboard with alert triggers for low inventory and predictive ordering analysis.',
    technologies: ['Redux', 'API'],
    icon: 'Boxes',
    gradient: 'from-cyan-900/20 to-neutral-900',
  },
  {
    id: 'neon-oroborus',
    title: 'Neon Oroborus',
    tag: 'Game Dev',
    description: 'An immersive web-based game featuring dynamic physics and neon aesthetics. Showcasing advanced Javascript logic.',
    technologies: ['HTML5 Canvas', 'JS'],
    icon: 'Gamepad2',
    gradient: 'from-pink-900/20 to-neutral-900',
  }
];

export const CONTACT_INFO = {
  email: 'solutions.nexus.pk@gmail.com',
  whatsapp: '+923214696040',
  whatsappLink: 'https://wa.me/923214696040',
  github: 'https://github.com/mbj069',
  linkedin: 'https://www.linkedin.com/in/the-great-boss?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
  twitter: 'https://twitter.com/thegreatboss069',
};
