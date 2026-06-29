window.questions = [
  {
    id: 1,
    category: "Credentials & Auth",
    text: "You need to log into a work or personal dashboard, and you realize you forgot your password. How do you manage your credentials?",
    options: [
      {
        text: "I check my secure password manager, where I store a unique, strong password for this and every other account.",
        riskPoints: 0,
        riskLabel: "Excellent Security Hygiene",
        recommendation: null
      },
      {
        text: "I try variations of my standard password (using names, birthdates, or common variations) until I guess it.",
        riskPoints: 7,
        riskLabel: "Weak Credentials & Password Reuse",
        recommendation: "Use a secure password manager to generate and store high-entropy, unique passwords. Never use patterns or variations of passwords across multiple accounts, as attackers exploit these through credential stuffing."
      },
      {
        text: "I check a sticky note stuck under my keyboard or a text file on my desktop where I keep a list of passwords.",
        riskPoints: 10,
        riskLabel: "Insecure Plaintext Password Storage",
        recommendation: "Avoid writing passwords on physical notes, text files, or spreadsheets. If these physical or digital spaces are compromised, all your accounts are exposed. Transition to an encrypted digital vault."
      }
    ]
  },
  {
    id: 2,
    category: "Credentials & Auth",
    text: "How do you set up Multi-Factor Authentication (MFA) on your critical accounts (email, banking, work)?",
    options: [
      {
        text: "I enable MFA on all accounts using an authenticator app (like Google/Microsoft Authenticator) or a physical security key.",
        riskPoints: 0,
        riskLabel: "Strong Multi-Factor Authentication",
        recommendation: null
      },
      {
        text: "I only use SMS/Text message verification, or only enable it when forced by the platform.",
        riskPoints: 5,
        riskLabel: "Vulnerable SMS-based Authentication",
        recommendation: "Upgrade from SMS-based MFA to Authenticator Apps or Hardware Keys. SMS verification is vulnerable to SIM-swapping attacks and intercept tools."
      },
      {
        text: "I disable or bypass MFA whenever possible because typing the codes is tedious and slows down my workflow.",
        riskPoints: 10,
        riskLabel: "Missing Critical Access Controls",
        recommendation: "Enable MFA immediately across all services. MFA acts as your secondary line of defense; even if an attacker steals your password, MFA stops them in 99% of automated breach scenarios."
      }
    ]
  },
  {
    id: 3,
    category: "Social Engineering",
    text: "You receive an urgent email from your 'domain registrar' or 'finance department' stating a service is expiring and you must click a link to update billing info immediately. What do you do?",
    options: [
      {
        text: "I check the sender's full email address, inspect links without clicking, and verify the request via a separate official channel.",
        riskPoints: 0,
        riskLabel: "Proactive Phishing Detection",
        recommendation: null
      },
      {
        text: "I open the link in a browser tab to inspect the site. If the site looks official and has an HTTPS padlock, I assume it is safe.",
        riskPoints: 6,
        riskLabel: "Deceptive Site Vulnerability",
        recommendation: "Do not click links in unexpected urgent emails to inspect them. Attackers easily copy visual themes and buy free HTTPS certificates for phishing sites. Always log in directly via the official bookmark or application."
      },
      {
        text: "I immediately click the link and enter my credentials or billing information to prevent any account disruption.",
        riskPoints: 10,
        riskLabel: "High Susceptibility to Spear-Phishing",
        recommendation: "Pause and scrutinize any communication that demands urgent financial action or credential entry. Social engineering attacks rely on creating urgency to bypass logical critical thinking."
      }
    ]
  },
  {
    id: 4,
    category: "Social Engineering",
    text: "An 'IT Support Technician' calls you on the phone, claiming your computer is infected with malware and they need you to download a remote utility to let them fix it. How do you respond?",
    options: [
      {
        text: "I refuse, hang up, and call my IT department directly via their verified internal number to report the call.",
        riskPoints: 0,
        riskLabel: "Vishing (Voice Phishing) Resilient",
        recommendation: null
      },
      {
        text: "I ask them to verify their identity. If they know my name and department, I will answer their security questions.",
        riskPoints: 6,
        riskLabel: "Identity Spoofing Vulnerability",
        recommendation: "Never trust a caller simply because they know basic details like your name or department. This information is easily gathered from public sources like LinkedIn. Always verify independently."
      },
      {
        text: "I download the tool they recommend (e.g., AnyDesk, TeamViewer) and grant them remote control to resolve the issue.",
        riskPoints: 10,
        riskLabel: "High Vulnerability to Remote Access Scams",
        recommendation: "Never install remote access software or grant control of your computer to unsolicited callers. Giving access bypasses all local security controls, allowing malware deployment, credential theft, and data exfiltration."
      }
    ]
  },
  {
    id: 5,
    category: "Network & Web",
    text: "You are working remotely at a coffee shop and need to log into a banking app or corporate database. How do you connect to the network?",
    options: [
      {
        text: "I use my personal mobile hotspot, or connect to the coffee shop Wi-Fi only after enabling a secure, trusted VPN.",
        riskPoints: 0,
        riskLabel: "Encrypted Network Traffic",
        recommendation: null
      },
      {
        text: "I connect to the coffee shop Wi-Fi directly but verify the connection is secured with a password, thinking that makes it safe.",
        riskPoints: 6,
        riskLabel: "Misunderstood Public Network Risks",
        recommendation: "Understand that password-protected public Wi-Fi still exposes your traffic to other connected users. Rogue access points (evil twins) can masquerade as legitimate networks to sniff your traffic."
      },
      {
        text: "I connect to the open, free public Wi-Fi and log in directly, as most modern sites use HTTPS anyway.",
        riskPoints: 10,
        riskLabel: "Susceptible to Man-in-the-Middle (MitM)",
        recommendation: "Avoid using open, unencrypted networks for sensitive tasks. Attackers can execute Man-in-the-Middle attacks to intercept unencrypted DNS queries and redirect you to spoofed servers."
      }
    ]
  },
  {
    id: 6,
    category: "Network & Web",
    text: "While browsing, you land on a webpage, and your browser shows a warning: 'Your connection is not private' (SSL/TLS certificate error). What do you do?",
    options: [
      {
        text: "I immediately close the tab, check if I mistyped the domain, and avoid entering any details.",
        riskPoints: 0,
        riskLabel: "Safe Browser Decisions",
        recommendation: null
      },
      {
        text: "I reload the page or search online if the website is experiencing issues, hoping it's just a temporary bug.",
        riskPoints: 4,
        riskLabel: "Passive Risk Exposure",
        recommendation: "Treat certificate errors as serious alerts. If the site is a public service, a certificate mismatch often indicates a potential spoofing attempt or proxy interception on your network."
      },
      {
        text: "I click 'Advanced' and then click 'Proceed to website (unsafe)' so I can access the page content.",
        riskPoints: 10,
        riskLabel: "Explicit Security Warning Bypass",
        recommendation: "Never bypass SSL/TLS certificate warnings on untrusted networks. Bypassing warnings allows attackers to intercept your traffic, passwords, and sessions in plaintext."
      }
    ]
  },
  {
    id: 7,
    category: "Device & Data",
    text: "An operating system or software security update notification pops up while you are in the middle of a project. How do you handle it?",
    options: [
      {
        text: "I save my work and run the update immediately, or schedule it to run automatically overnight.",
        riskPoints: 0,
        riskLabel: "Proactive Patch Management",
        recommendation: null
      },
      {
        text: "I snooze the update for a few days or weeks until my project is completely done to avoid interruptions.",
        riskPoints: 5,
        riskLabel: "Delayed Vulnerability Patching",
        recommendation: "Apply patches as soon as possible. Delaying patches leaves your devices vulnerable to zero-day exploits and known vulnerabilities that are actively being targeted by automated scanner bots."
      },
      {
        text: "I disable automatic updates entirely because they slow down my computer and make unwanted system changes.",
        riskPoints: 10,
        riskLabel: "Unpatched Operating System",
        recommendation: "Re-enable automatic updates for all OS and software. Operating system updates frequently patch critical remote code execution (RCE) flaws that let malware compromise your device silently."
      }
    ]
  },
  {
    id: 8,
    category: "Device & Data",
    text: "You are working in a hybrid workspace (office, library, or café) and need to step away from your desk for a quick 2-minute restroom break. What do you do?",
    options: [
      {
        text: "I lock my screen (Win+L / Cmd+Ctrl+Q) and carry my high-value belongings with me.",
        riskPoints: 0,
        riskLabel: "Physical Access Control Active",
        recommendation: null
      },
      {
        text: "I leave the laptop unlocked but ask a coworker or the person at the next table to watch my things for a moment.",
        riskPoints: 7,
        riskLabel: "Social Engineering Exploitable",
        recommendation: "Never leave unlocked devices under the supervision of strangers or casual acquaintances. Physical access enables malware installation via USB rubber duckies in under 10 seconds."
      },
      {
        text: "I leave it unlocked and step away quickly, thinking that 2 minutes is too short for anyone to notice or do anything.",
        riskPoints: 10,
        riskLabel: "Uncontrolled Physical Security Risk",
        recommendation: "Lock your screen every time you step away, regardless of duration. An unlocked computer gives complete access to your logged-in active sessions, local keys, emails, and browser passwords."
      }
    ]
  },
  {
    id: 9,
    category: "Device & Data",
    text: "How do you backup your personal and professional data to prevent loss from a potential ransomware attack?",
    options: [
      {
        text: "I maintain automated, versioned backups to a secure cloud drive, plus a disconnected offline external hard drive.",
        riskPoints: 0,
        riskLabel: "Resilient Backup Strategy",
        recommendation: null
      },
      {
        text: "I manually copy my most important files to an external flash drive every few months.",
        riskPoints: 6,
        riskLabel: "Inconsistent Manual Backups",
        recommendation: "Automate your backups and perform them more frequently. Manual backups are often forgotten, leaving weeks or months of files unprotected if disaster strikes."
      },
      {
        text: "I don't keep backups; my files reside on my local hard drive, and I assume it won't crash or get infected.",
        riskPoints: 10,
        riskLabel: "High Vulnerability to Ransomware & Loss",
        recommendation: "Establish an automated backup routine following the 3-2-1 rule (3 copies of data, 2 different media types, 1 stored offline/offsite). Ransomware encrypts local drives completely, demanding ransom to recover access."
      }
    ]
  },
  {
    id: 10,
    category: "Device & Data",
    text: "A family member or close friend asks to borrow your work laptop for a few minutes to quickly browse the web. How do you handle this?",
    options: [
      {
        text: "I politely decline, explaining that my work policy strictly forbids unauthorized device access, and offer them a personal device instead.",
        riskPoints: 0,
        riskLabel: "Boundary Access Enforced",
        recommendation: null
      },
      {
        text: "I let them use it but log them into a guest profile or open an incognito browser window, while remaining nearby.",
        riskPoints: 6,
        riskLabel: "Unauthorized Device Sharing",
        recommendation: "Avoid sharing corporate or sensitive devices with anyone. Guest accounts do not prevent network-level anomalies or accidental downloads of malicious attachments."
      },
      {
        text: "I unlock my primary user account and hand it over, letting them browse freely since I trust them completely.",
        riskPoints: 10,
        riskLabel: "Unmonitored Third-Party Risk",
        recommendation: "Do not let unauthorized third parties use your active session on trusted devices. They may accidentally click malicious ads, download malware, or alter system settings that compromise the machine's integrity."
      }
    ]
  }
];
