// All portfolio content. No phone number, no bug-bounty amounts.
export const EMAIL = 'deepanshu.infosec@gmail.com';

export const NAV = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['certifications', 'Certifications'],
  ['contact', 'Contact'],
];

// Hero marginalia — facts in the margin, not a stats band.
export const FACTS = [
  ['Currently', 'Engineer, Cloud & Infrastructure — LTM'],
  ['Looking for', 'AppSec / cloud security / security engineering'],
  ['Proof, briefly', 'HTB 18/18 · TryHackMe Top 5%'],
  ['Paid findings', 'Liquid Web · Zoho (responsible disclosure)'],
  ['Certified', 'CAPen · CCSP-AWS'],
];

export const STATS = [
  ['18/18', 'HTB CTF flags solved'],
  ['Top 5%', 'TryHackMe rank'],
  ['2', 'Rewarded bug bounties — Liquid Web, Zoho'],
  ['CAPen + CCSP-AWS', 'AppSec & cloud security certifications'],
];

export const EXPERIENCE = [
  {
    date: 'Nov 2025 — Present',
    title: 'Engineer – Cloud & Infrastructure Management',
    org: 'LTM, Bengaluru',
    ticks: [
      'CMDB configuration items in BMC Helix ITSM — reconciled, not just recorded.',
      'BMC Discovery service models; Remedy forms across Dev, QA, Production.',
      'Hardware asset management; infrastructure data kept consistent.',
    ],
  },
  {
    date: 'Independent',
    title: 'Freelance Security Researcher',
    org: 'Bug bounty · vulnerability research',
    ticks: [
      'Web application flaws found, reported, fixed — through responsible disclosure.',
      'Authorisation testing with Burp Suite, Nmap and custom Python.',
    ],
  },
  {
    date: 'Sep 2022 — Jun 2025',
    title: 'Bachelor of Computer Applications',
    org: 'Graphic Era Hill University, Uttarakhand',
    ticks: [],
  },
];

export const SKILLS = [
  ['Application security', 'OWASP Top 10, IDOR / BOLA, API security testing, Burp Suite, vulnerability assessment, penetration testing.'],
  ['Cloud security', 'AWS IAM, Azure, GCP, Active Directory.'],
  ['Offensive security & recon', 'Nmap, Wireshark, Metasploit, Kali Linux, OSINT, vulnerability research.'],
  ['Cloud & infrastructure', 'BMC Helix ITSM / Remedy, CMDB, BMC Discovery, HAM, Linux, Windows Server.'],
  ['Scripting & tools', 'Python, PowerShell, Git.'],
];

export const FEATURED = [
  {
    label: 'Burp Suite · CLI', title: 'authdiff',
    href: 'https://github.com/su6osec/authdiff',
    desc: 'Automated authorisation diffing across accounts — finds IDOR / BOLA and broken access control that single-session testing walks straight past.',
  },
  {
    label: 'Python · AWS IAM', title: 'iam-pathfinder',
    href: 'https://github.com/su6osec/iam-pathfinder',
    desc: 'Offline AWS IAM privilege-escalation analyser. 23 rules, 6 output formats, zero AWS API calls — safe to run anywhere.',
  },
  {
    label: 'Methodology', title: 'Bug Bounty Methodology 2026',
    href: 'https://github.com/su6osec/Bug-Bounty-Hunting-Methodology-2026',
    desc: 'How I actually hunt: reconnaissance, exploitation, reporting. Written from programmes, not from other write-ups.',
  },
  {
    label: 'CTF Walkthrough', title: 'HTB × Google — Operation Cymbal',
    href: 'https://github.com/su6osec/HTB-Google-SecOps-Operation-Cymbal',
    desc: 'The full HackTheBox × Google Cloud Security CTF, documented end to end. 18 of 18 flags.',
  },
];

export const BOUNTY = [
  ['Bounty rewarded', 'Liquid Web', 'Responsibly disclosed and remediated. Amount confidential.'],
  ['Bounty rewarded', 'Zoho', 'Responsibly disclosed and patched. Amount confidential.'],
  ['Recognition', 'ACT Fibernet', 'Certificate of Appreciation.'],
];

export const ACHIEVEMENTS = [
  ['HTB × Google “Cold Room”', '18/18 flags solved'],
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
