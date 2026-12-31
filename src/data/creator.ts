export type SocialIconKey =
  | 'linkedin'
  | 'github'
  | 'leetcode'
  | 'hackerrank'
  | 'instagram'
  | 'email';

export interface CreatorLink {
  label: string;
  href: string;
  icon: SocialIconKey;
  external?: boolean;
}

export interface CreatorProfile {
  name: string;
  initials: string;
  role: string;
  bio: string;
  avatarUrl: string | null;
  competencies: string[];
  links: CreatorLink[];
}

export const CREATOR_PROFILE: CreatorProfile = {
  name: 'Saksham Kumar',
  initials: 'SK',
  role: 'Agentic AI Developer & Software Engineer',
  bio: 'Passionate about designing and constructing autonomous multi-agent frameworks, advanced prompt compilers, and highly concurrent software architectures. Crafting intelligent systems at Auribises Technologies.',
  avatarUrl: '/saksham.jpeg',
  competencies: [
    'Agentic AI',
    'Multi-Agent Systems',
    'Python & Concurrency',
    'REST APIs & Integrations',
    'Full-Stack Web Dev',
    'System Design',
  ],
  links: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/saksham-kumar-31991a317/',
      icon: 'linkedin',
      external: true,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Saksham3736',
      icon: 'github',
      external: true,
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Saksham3736/',
      icon: 'leetcode',
      external: true,
    },
    {
      label: 'HackerRank',
      href: 'https://www.hackerrank.com/profile/saksham_kj_3736',
      icon: 'hackerrank',
      external: true,
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com/sk._.official._.3125/',
      icon: 'instagram',
      external: true,
    },
    {
      label: 'Email saksham.kj.3736@gmail.com',
      href: 'mailto:saksham.kj.3736@gmail.com',
      icon: 'email',
      external: false,
    },
  ],
};
