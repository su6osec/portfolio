// All portfolio content, ported verbatim from the approved static site
// (index.html + public/app.js). No phone number, no bug-bounty amounts.
export const EMAIL = 'deepanshu.infosec@gmail.com';

export const NAV = [
  ['about', '01', 'About'],
  ['experience', '02', 'Experience'],
  ['skills', '03', 'Skills'],
  ['projects', '04', 'Projects'],
  ['bounty', '05', 'Bug Bounty'],
  ['certifications', '06', 'Certifications'],
  ['contact', '07', 'Contact'],
];

export const META_COLS = [
  ['Employer', 'LTM'],
  ['Location', 'Bengaluru, India'],
  ['Education', 'BCA, 2025'],
  ['Handle', 'su6osec'],
];

export const STATS = [
  ['D/01', 'Top 5%', 'TryHackMe rank'],
  ['D/02', '18/18', 'HTB CTF solved'],
  ['D/03', '524th', 'CTF team rank'],
  ['D/04', '2', 'Bug bounties'],
  ['D/05', '11', 'Certifications'],
];

export const ABOUT_FACTS = [
  ['Role', 'Cloud & Infrastructure Engineer, LTM'],
  ['Focus', 'OSINT · Responsible disclosure'],
  ['Location', 'Bengaluru, India'],
];

export const EXPERIENCE = [
  {
    date: 'Nov 2025 — Present',
    title: 'Engineer – Cloud & Infrastructure Management',
    org: 'LTM · Bengaluru, India',
    ticks: [
      'Maintain and reconcile CMDB configuration items in BMC Helix ITSM (admin-level access).',
      'Build BMC Discovery service models; update Remedy forms across Dev, QA and Production.',
      'Manage hardware assets (HAM); ensure infrastructure data consistency.',
    ],
  },
  {
    date: 'Independent',
    title: 'Freelance Security Researcher',
    org: 'Bug bounty · OSINT · Vulnerability research',
    ticks: [
      'Research web application vulnerabilities; report findings through responsible disclosure.',
      'Collect and analyse OSINT; automate reconnaissance of public-facing assets.',
      'Test authorisation flows using Burp Suite, Nmap and custom Python.',
    ],
  },
  {
    date: 'Sep 2022 — Jun 2025',
    title: 'Bachelor of Computer Applications',
    org: 'Graphic Era Hill University · Uttarakhand, India',
    ticks: [],
  },
];

export const SKILLS = [
  ['Threat Intelligence & OSINT', ['OSINT Collection', 'Reconnaissance', 'Vulnerability Research', 'Analysis', 'Report Writing']],
  ['Security Fundamentals', ['Phishing', 'Malware', 'Ransomware', 'Attack Techniques', 'IDOR / BOLA', 'Vulnerability Assessment', 'Penetration Testing']],
  ['Security Tools', ['Burp Suite', 'Nmap', 'Wireshark', 'Metasploit', 'Kali Linux']],
  ['Cloud & Systems', ['AWS', 'Azure', 'GCP', 'Linux', 'Windows Server', 'Active Directory']],
  ['Scripting', ['Python (basic)', 'PowerShell (basic)', 'Git']],
  ['IT Operations', ['BMC Helix ITSM / Remedy', 'CMDB', 'BMC Discovery', 'ITIL Fundamentals']],
];

export const FEATURED = [
  {
    code: 'P/01', label: 'Python · AWS IAM', title: 'iam-pathfinder',
    href: 'https://github.com/su6osec/iam-pathfinder',
    desc: 'Offline AWS IAM privilege-escalation analyser — 23 rules, 6 output formats, no account access required.',
  },
  {
    code: 'P/02', label: 'Burp Suite · CLI', title: 'authdiff',
    href: 'https://github.com/su6osec/authdiff',
    desc: 'IDOR/BOLA authorisation diffing across accounts to identify broken access control.',
  },
  {
    code: 'P/03', label: 'Methodology', title: 'Bug Bounty Methodology 2026',
    href: 'https://github.com/su6osec/Bug-Bounty-Hunting-Methodology-2026',
    desc: 'End-to-end bug bounty methodology: reconnaissance, exploitation and reporting.',
  },
];

export const FALLBACK_REPOS = [
  'zapp', 'faceless-shorts', 'iam-pathfinder', 'authdiff',
  'HTB-Google-SecOps-Operation-Cymbal', 'fyr', 'Bug-Bounty-Hunting-Methodology-2026',
].map((name) => ({
  name,
  description: name === 'zapp'
    ? 'Native macOS screenshot and 60fps recording app with Apple Vision OCR, built in Swift.'
    : '',
  html_url: 'https://github.com/su6osec/' + name,
  language: null, stargazers_count: 0, forks_count: 0,
}));

export const BOUNTY = [
  ['Bounty rewarded', 'Liquid Web', 'Responsibly disclosed and remediated. Amount confidential.'],
  ['Bounty rewarded', 'Zoho', 'Responsibly disclosed and patched. Amount confidential.'],
  ['Recognition', 'ACT Fibernet', 'Certificate of Appreciation.'],
];

export const ACHIEVEMENTS = [
  ['HTB × Google “Cold Room”', '18/18 · 524th of 1,716'],
  ['TryHackMe', 'Top 5%'],
  ['BSides 0x01 CTF', 'Participant'],
];

// [name, issuer, tier, date, url, linkLabel] — url/label kept from static
// data for completeness; the approved design does not render them.
export const CERTS = [
  ['Certified AppSec Pentester (CAPen)', 'The SecOps Group', 'advanced', 'Nov 2026', 'https://pentestingexams.com/certifications/professional/certified-appsec-pentester/', 'Program page'],
  ['Claude Certified Architect – Professional (Generative AI)', 'Anthropic', 'advanced', 'Jul 2026 — Jul 2027', 'https://claude.com/resources/articles/four-role-based-claude-certifications', 'Program page'],
  ['Google Cybersecurity Professional Certificate', 'Google · Coursera', 'intermediate', 'Jul 2025', 'https://www.coursera.org/professional-certificates/google-cybersecurity', 'Program page'],
  ['Cybersecurity in the Cloud Specialization', 'University of Minnesota · Coursera', 'intermediate', 'May 2026', 'https://www.coursera.org/verify/XFJQSBOOEBRU', 'Verify credential'],
  ['SOC L1 / L2 Monitoring', 'LTM Internal Training', 'intermediate', 'Feb 2026', null, null],
  ['Offensive Penetration Testing', 'Cybrary', 'intermediate', '2026', null, null],
  ['Certified Cloud Security Practitioner – AWS (CCSP-AWS)', 'The SecOps Group', 'foundational', 'Nov 2026', 'https://pentestingexams.com/certifications/essentials/certified-cloud-security-practitioner-aws-ccsp-aws', 'Program page'],
  ['HTB × Google Cloud Security CTF', 'Hack The Box', 'foundational', 'Nov 2026', 'https://github.com/su6osec/HTB-Google-SecOps-Operation-Cymbal', 'Walkthrough'],
  ['Introduction to Cyber Attacks', 'New York University · Coursera', 'foundational', 'Mar 2026', 'https://www.coursera.org/verify/DTXMTKPY4XMP', 'Verify credential'],
  ['Bash Shell Scripting', 'LTM Internal Training', 'foundational', 'Feb 2026', null, null],
  ['Network Security', 'LTM Internal Training', 'foundational', 'Feb 2026', null, null],
];

export const SOCIALS = [
  ['LinkedIn', 'https://linkedin.com/in/su6osec'],
  ['GitHub', 'https://github.com/su6osec'],
  ['TryHackMe', 'https://tryhackme.com/p/su6osec'],
  ['Medium', 'https://medium.com/@su6osec'],
];
