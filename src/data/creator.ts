export interface CreatorLink {
  label: string;
  href: string;
}

export interface CreatorProfile {
  name: string;
  initials: string;
  role: string;
  location: string;
  bio: string;
  avatarUrl: string | null;
  statusBadge: string;
  links: CreatorLink[];
}

/**
 * Single config file for the Creator Spotlight section on `/`.
 * Replace the placeholders below whenever you share your photo & details.
 */
export const CREATOR_PROFILE: CreatorProfile = {
  name: 'Your Name Here',
  initials: 'YN',
  role: 'Creator & Builder · DEZINDEK',
  location: 'Your City / Country',
  bio: 'Your personal photo, story, and social links go right here. Share your image and details anytime and I will plug them straight into this spotlight card.',
  avatarUrl: null,
  statusBadge: 'Open to Connect',
  links: [
    { label: 'GitHub', href: '#creator' },
    { label: 'LinkedIn', href: '#creator' },
    { label: 'X / Twitter', href: '#creator' },
    { label: 'Portfolio', href: '#creator' },
  ],
};
