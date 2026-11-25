export interface Project {
  name: string;
  short: string;
  color: string;
  summary: string;
  tags: string[];
  /** a page on this site, or the repository */
  href: string;
  repo: string;
}

export const projects: Project[] = [
  {
    name: 'trunkdb',
    short: 'tdb',
    color: '#b7410e',
    summary:
      'An embedded document database in Rust. One file, no server, no schema. Every step written down as a spec with its reasons and measurements.',
    tags: ['rust', 'database', 'embedded'],
    href: '/projects/trunkdb/',
    repo: 'https://github.com/u-schmidt/trunkdb',
  },
  {
    name: 'TrunkDB Admin',
    short: 'adm',
    color: '#0e7c86',
    summary:
      'A desktop app to look into trunkdb files without writing Rust: browse, filter, group and see how each query ran.',
    tags: ['tauri', 'react', 'typescript'],
    href: 'https://github.com/u-schmidt/trunkdb-admin',
    repo: 'https://github.com/u-schmidt/trunkdb-admin',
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
  },
  {
    name: 'eidolon',
    short: 'eid',
    color: '#5c6b73',
    summary:
      'Memory for AI agents: conversations split into topics, kept as fragments and found again by meaning, people and time.',
    tags: ['python', 'ai agents'],
    href: 'https://github.com/u-schmidt/eidolon',
    repo: 'https://github.com/u-schmidt/eidolon',
  },
];
