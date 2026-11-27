export interface Project {
  name: string;
  short: string;
  color: string;
  summary: string;
  tags: string[];
  href: string;
  repo: string;
  /** a real logo instead of the letter tile */
  logo?: 'trunkdb' | 'trunkdb-admin' | 'groundwork-th' | 'eidolon';
}

export const projects: Project[] = [
  {
    name: 'trunkdb',
    short: 'tdb',
    color: '#b7410e',
    summary:
      'An embedded document database in Rust. No server, no schema: open a database, get collections of typed documents. Every step written down as a spec with its reasons and measurements.',
    tags: ['rust', 'database', 'embedded'],
    href: '/projects/trunkdb/',
    repo: 'https://github.com/u-schmidt/trunkdb',
    logo: 'trunkdb',
  },
  {
    name: 'TrunkDB Admin',
    short: 'adm',
    color: '#0e7c86',
    summary:
      'A desktop app to look into trunkdb databases without writing Rust: browse, filter, group and see how each query ran.',
    tags: ['tauri', 'react', 'typescript'],
    href: '/projects/trunkdb-admin/',
    repo: 'https://github.com/u-schmidt/trunkdb-admin',
    logo: 'trunkdb-admin',
  },
  {
    name: 'GroundworkTH',
    short: 'gw',
    color: '#5a4fcf',
    summary:
      'UI tests written as plain sentences, run by a language model against a real desktop app, with evidence for every step.',
    tags: ['testing', 'llm', 'macos'],
    href: '/projects/groundwork-th/',
    repo: 'https://github.com/u-schmidt/groundwork-th',
    logo: 'groundwork-th',
  },
  {
    name: 'eidolon',
    short: 'eid',
    color: '#5c6b73',
    summary:
      'Memory for AI agents: conversations split into topics, kept as fragments and found again by meaning, people and time.',
    tags: ['python', 'ai agents'],
    href: '/projects/eidolon/',
    repo: 'https://github.com/u-schmidt/eidolon',
    logo: 'eidolon',
  },
];
