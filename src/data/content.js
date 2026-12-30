// All portfolio content. No phone number, no bug-bounty amounts.
export const EMAIL = 'deepanshu.infosec@gmail.com';

export const NAV = [
  ['work', 'Work'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['certifications', 'Certifications'],
  ['writing', 'Writing'],
  ['contact', 'Contact'],
];

// Hero marginalia — facts in the margin, not a stats band.
export const FACTS = [
  ['Currently', 'Engineer, Cloud & Infrastructure — LTM'],
  ['Looking for', 'AppSec / cloud security / security engineering'],
];

// Proof strip under the hero — every item is evidenced elsewhere on
// this page (bounty block, certifications, work index).
export const PROOF = [
  ['Liquid Web · Zoho', 'Rewarded findings'],
  ['Top 5%', 'TryHackMe'],
  ['18/18', 'HTB × Google CTF'],
  ['CAPen · CCSP-AWS', 'Certified'],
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

// Terminal artefacts for the work index. Lines are real output copied
// from each repository's README example run — not invented results.
// Segment classes: cmd (command), hot (verdict), dim (secondary).
export const ARTEFACTS = {
  authdiff: {
    head: 'authdiff — report',
    caption: 'Real example output from the README, validated against OWASP Juice Shop.',
    lines: [
      [['cli compare --a owner.har --b attacker.har --anon anon.har', 'cmd']],
      [['GET  /rest/basket/1       basket=1   200/200/401  '], ['LIKELY_IDOR_BOLA', 'hot'], ['       100%']],
      [['GET  /api/Users/1         Users=1    200/200/200  '], ['MISSING_AUTHENTICATION', 'hot'], ['  95%']],
      [['GET  /api/internal/admin  none       200/403/401  '], ['ENFORCED', 'dim'], ['                95%']],
      [['Summary: 3 evaluated · 1 IDOR/BOLA · 1 missing auth · 1 enforced', 'dim']],
    ],
  },
  'iam-pathfinder': {
    head: 'iam-pathfinder — analyze',
    caption: 'The bundled synthetic example account, which triggers all 23 rules. Zero AWS API calls.',
    lines: [
      [['iam-pathfinder analyze examples/vulnerable-account.json', 'cmd']],
      [['Findings: 27 (1 critical, 17 high, 8 medium, 1 low) · 19 escalation paths']],
      [['CRITICAL  '], ['FULL_ADMIN', 'hot'], ['              user bob']],
      [['HIGH      '], ['IAM_CREATE_POLICY_VERSION', 'hot'], ['  user alice']],
      [['HIGH      '], ['TRUST_POLICY_PUBLIC', 'hot'], ['        role LambdaExecRole']],
      [['user:alice --assume--> role:AdminRole --escalate--> virtual:admin', 'dim']],
    ],
  },
  'Bug Bounty Methodology 2026': {
    head: 'HuntBook — methodology flow',
    caption: '“Recon is 90% of the work. Attacks are the remaining 10%.” — the playbook, in six phases.',
    lines: [
      [['Phase 0  ', 'hot'], ['Scope & program analysis — before any tool runs']],
      [['Phase 1  ', 'hot'], ['Passive reconnaissance — zero interaction with target']],
      [['Phase 2  ', 'hot'], ['Active enumeration — subdomains → ports → live apps']],
      [['Phase 3  ', 'hot'], ['Vulnerability discovery — ebb & flow']],
      [['Phase 4  ', 'hot'], ['Exploitation & PoC   '], ['Phase 5  ', 'hot'], ['Reporting']],
    ],
  },
  'HTB × Google — Operation Cymbal': {
    head: 'Operation Cymbal: Cold Room',
    caption: 'Google SecOps (Chronicle SIEM, SOAR, GTI) walkthrough, documented end to end.',
    lines: [
      [['18/18 FLAGS SOLVED', 'hot'], ['  ·  2,075 points  ·  3 scenarios']],
      [['1  Deceptive Click    Investigation    6/6']],
      [['2  OAuth Heist        Threat Hunting   6/6']],
      [['3  Rogue Synthesis    AI Misuse        6/6']],
    ],
  },
};

// Writing — real, published pieces only. Medium dates/read times from
// the articles themselves (checked 2026-12-30).
export const WRITING = [
  {
    title: 'The $0 Purchase Bug: How Perfectly Working Code Cost a Company Thousands',
    desc: 'Discount code, referral credit, seasonal promotion, wallet balance — every feature worked exactly as intended. Together, they gave the store away.',
    source: 'Medium', meta: '7 Jun 2026 · 3 min read',
    href: 'https://su6osec.medium.com/the-0-purchase-bug-how-perfectly-working-code-cost-a-company-thousands-23133a455f93',
  },
  {
    title: 'Race Conditions in the Wild: How Parallel Requests Turned a Simple Bug into a Critical Exploit',
    desc: 'Most hunters ignore race conditions because they feel unpredictable. That is exactly why they work.',
    source: 'Medium', meta: '3 May 2026 · 3 min read',
    href: 'https://su6osec.medium.com/race-conditions-in-the-wild-how-parallel-requests-turned-a-simple-bug-into-a-critical-exploit-9050f18c44cc',
  },
  {
    title: 'Operation Cymbal: Cold Room — complete walkthrough',
    desc: 'All 18 flags from the HackTheBox × Google Cloud Security CTF, reconstructed step by step in Google SecOps.',
    source: 'GitHub', meta: '18/18 flags · walkthrough',
    href: 'https://github.com/su6osec/HTB-Google-SecOps-Operation-Cymbal',
  },
  {
    title: 'HuntBook — Bug Bounty Hunting Methodology 2026',
    desc: 'The operational playbook: recon, exploitation and reporting, structured for real targets.',
    source: 'GitHub', meta: 'Methodology · playbook',
    href: 'https://github.com/su6osec/Bug-Bounty-Hunting-Methodology-2026',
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

// Case studies — problem / how / output / learned, from each repo's
// README (checked 2026-12-30). No metrics beyond what the repos state.
export const CASE_STUDIES = {
  authdiff: {
    slug: 'authdiff',
    title: 'authdiff',
    kicker: 'Case study — Burp Suite extension · CLI · Java',
    lede: 'Automated authorisation diffing that finds IDOR / BOLA and missing authentication — the flaws single-session testing walks straight past.',
    href: 'https://github.com/su6osec/authdiff',
    metaTitle: 'authdiff — IDOR/BOLA authorisation diffing for Burp Suite & CLI | Deepanshu Chauhan',
    metaDesc: 'Case study: authdiff replays traffic as owner, attacker and anonymous, then diffs responses deterministically to surface IDOR/BOLA and missing authentication. Burp Suite Community extension and headless CLI by Deepanshu Chauhan (su6osec).',
    sections: [
      ['The problem', 'Broken access control is OWASP’s number one, yet testing for it is still mostly manual: capture a request as the owner, replay it as someone else, squint at two responses. Legacy plugins are GUI-only, match endpoints blindly, and drown you in false positives from timestamps, nonces and ETags.'],
      ['How it works', 'authdiff replays HTTP traffic captured under a resource owner’s session using alternative identities — a low-privilege attacker and an unauthenticated client — then computes deterministic response differentials. It is object-ID aware (path, query and JSON body), normalises volatile noise before comparing, and uses token-set Jaccard similarity instead of quadratic edit distance. Trap resistance flags 200-with-error bodies, login redirects and SPA shells instead of calling them findings.'],
      ['Safety by default', 'Only GET, HEAD and OPTIONS replay by default; state-changing verbs need an explicit flag. Requests outside the target scope are refused, rate limiting defaults to roughly two requests per second, and credentials are redacted in every exported log and report.'],
      ['Two ways to run it', 'As a Burp Suite extension on the Montoya API — fully compatible with Community Edition, no Pro-only APIs — or as a standalone CLI for offline HAR comparison and active replay in CI. The README’s real example run evaluates three requests and separates one likely IDOR/BOLA, one missing-authentication and one properly enforced endpoint, with confidence levels.'],
      ['What I learned', 'The hard part is not sending the second request; it is knowing when two responses are actually the same. Preferring INCONCLUSIVE over a false positive, and designing the safety defaults before the detection logic, made the tool something I would trust on a real engagement. Its limits are documented honestly: multi-step state machines and combinatorial body mutation still need a human.'],
    ],
  },
  'iam-pathfinder': {
    slug: 'iam-pathfinder',
    title: 'iam-pathfinder',
    kicker: 'Case study — AWS IAM · Python · offline analysis',
    lede: 'An offline AWS IAM privilege-escalation analyser: 23 rules, 6 output formats, zero AWS API calls — safe to run anywhere.',
    href: 'https://github.com/su6osec/iam-pathfinder',
    metaTitle: 'iam-pathfinder — offline AWS IAM privilege-escalation analyser | Deepanshu Chauhan',
    metaDesc: 'Case study: iam-pathfinder reads an AWS get-account-authorization-details export and reports risky permissions and multi-hop escalation paths with remediation — 23 rules, 6 formats, no AWS API calls. By Deepanshu Chauhan (su6osec).',
    sections: [
      ['The problem', 'An IAM export is a map of everything that can be done in an account — and most teams never read it. The dangerous permissions hide in plain sight: who can create a policy version, pass a role to Lambda, or assume an admin role through a trusting policy nobody re-checked. Cloud scanners want credentials and network access; sometimes you have neither, or should not use them.'],
      ['How it works', 'iam-pathfinder parses one local JSON file — the output of aws iam get-account-authorization-details — including group inheritance, managed and inline policies, trust policies, wildcards and condition blocks. It evaluates effective permissions per principal, runs 23 rules across single-permission escalation, iam:PassRole combinations and hygiene/exposure, then builds an escalation graph of AssumeRole and escalation edges to report multi-hop paths.'],
      ['Output you can act on', 'Every finding carries an explanation, the policy statement behind it and concrete remediation. Six renderers — table, JSON, Markdown, SARIF for GitHub code scanning, Mermaid diagrams and a self-contained HTML report — all come from one report object, so they never disagree. A --fail-on threshold turns it into a CI gate.'],
      ['The example account', 'The repository ships a fully synthetic account that triggers all 23 rules: 27 findings and 19 escalation paths, including a two-hop path from an ordinary user through an assumable admin role to full administrator. You can see every rule fire without touching a real account.'],
      ['What I learned', 'Offline-first is a feature, not a limitation: no SDK, no credentials, no network means the tool can run in the most locked-down review. The other lesson was explainability — a rule ID alone changes nothing, but the statement, the reason and the fix in one place gets policies actually tightened.'],
    ],
  },
};
