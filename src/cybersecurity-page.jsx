import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  KeyRound,
  Lock,
  Network,
  Search,
  Server,
  Shield,
  ShieldCheck,
  Sparkles,
  Terminal,
  FileCode2,
  FolderTree,
  Cpu,
} from "lucide-react";
import SectionDivider from "./section-divider.jsx";

const WHATSAPP_COMMUNITY_URL = "https://chat.whatsapp.com/JrNrBDp5DN992d0IkJh0jP";
const LINUX_PROGRESS_KEY = "garuda-cyber-linux-done-v1";

const CYBER_DOMAINS = [
  {
    code: "WING // 01",
    title: "Linux & Shell Mastery",
    badge: "LIVE NOTES BELOW",
    live: true,
    icon: Terminal,
    desc: "Permissions, SUID bits, process trees, logs, SSH hardening, and Bash text-fu every ethical hacker relies on daily.",
  },
  {
    code: "WING // 02",
    title: "Network Recon & Traffic",
    badge: "LABS · SOON",
    live: false,
    icon: Network,
    desc: "TCP/IP handshakes, DNS resolution, port scanning intuition, HTTP headers, and reading packet flows cleanly.",
  },
  {
    code: "WING // 03",
    title: "Web AppSec & OWASP",
    badge: "GUIDE · SOON",
    live: false,
    icon: Lock,
    desc: "SQLi, XSS, broken access control, CSRF, and writing secure authentication & input validation from day one.",
  },
  {
    code: "WING // 04",
    title: "CTF & Forensics Sprints",
    badge: "COMMUNITY",
    live: true,
    icon: KeyRound,
    desc: "Cryptography puzzles, steganography, log forensics, and beginner-friendly Capture-The-Flag practice nights.",
  },
];

const LINUX_MODULES = [
  {
    id: "shell-basics",
    num: "01",
    title: "Why Cyber Pros Live in Linux",
    tag: "FOUNDATION",
    icon: Terminal,
    analogy:
      "GUI apps show you only the buttons a developer painted; the Linux shell lets you talk directly to the operating system’s engine room.",
    summary:
      "Almost every cloud server, Docker container, router, and security toolkit (Kali, Parrot, Ubuntu Server) runs Linux. Mastering the shell gives you speed, automation, and full visibility.",
    keyPoints: [
      "Kernel vs Shell: The Kernel manages hardware & memory; Bash/Zsh translates your typed commands for the kernel.",
      "Standard Streams: Every command has stdin (0), stdout (1), and stderr (2) — crucial for redirecting noisy errors during recon.",
      "Built-in Help: Never guess flags blindly — use man <cmd> or <cmd> --help right in the terminal.",
    ],
    commands: [
      { cmd: "whoami && id", note: "Check your current username, UID, GID, and security group memberships" },
      { cmd: "uname -a", note: "Print Linux kernel version & CPU architecture (vital for CVE checks)" },
      { cmd: "cat /etc/os-release", note: "Identify exact Linux distro & release codename" },
      { cmd: "man ls", note: "Open the offline manual page for any command (press q to quit)" },
    ],
    secTip:
      "Always run `id` first on any lab machine — spotting membership in `sudo`, `docker`, or `adm` groups immediately tells you what privileges you hold.",
  },
  {
    id: "filesystem-map",
    num: "02",
    title: "Linux Filesystem Hierarchy (/etc, /var, /proc)",
    tag: "FILESYSTEM",
    icon: FolderTree,
    analogy:
      "Unlike Windows drive letters (C:\\, D:\\), Linux is one single inverted tree rooted at `/` — and everything (even hardware & running processes!) is represented as a file.",
    summary:
      "Knowing where Linux stores configs, user hashes, logs, and temporary sockets lets you audit or debug any server in minutes.",
    keyPoints: [
      "/etc — System-wide configuration files (/etc/passwd user list, /etc/ssh/sshd_config, /etc/crontab).",
      "/var/log — Security & service logs (auth.log for SSH logins, nginx/access.log for web traffic).",
      "/tmp & /dev/shm — World-writable temporary folders; attackers love dropping scripts here, so defenders monitor them closely.",
      "/proc — Virtual live filesystem exposing running process memory, cmdlines, and kernel settings in real time.",
    ],
    commands: [
      { cmd: "ls -la /", note: "Inspect all top-level directories from the root `/` with permissions" },
      { cmd: "head -n 10 /etc/passwd", note: "View registered user accounts, home paths & login shells" },
      { cmd: "ls -lh /var/log", note: "List system and authentication log files with human-readable sizes" },
      { cmd: "cat /proc/version", note: "Read live kernel build info directly from the /proc virtual tree" },
    ],
    secTip:
      "Accounts in `/etc/passwd` ending with `/usr/sbin/nologin` or `/bin/false` are service accounts — if a web server account suddenly has `/bin/bash`, investigate immediately!",
  },
  {
    id: "navigation-search",
    num: "03",
    title: "Fast Navigation & Hunting Hidden Files",
    tag: "RECON CRAFT",
    icon: Search,
    analogy:
      "`find` is your forensic flashlight — instead of clicking through 400 folders, one line locates every secret `.env` or modified config across the entire disk.",
    summary:
      "Hidden dotfiles (`.bashrc`, `.ssh`, `.env`, `.git`) start with a period `.` and won’t appear in plain `ls`. Combine `ls -la`, `find`, and `file` to inspect anything safely.",
    keyPoints: [
      "Dotfiles: Always run `ls -la` so hidden `.ssh` keys, `.bash_history`, and `.env` secrets aren’t missed.",
      "Never trust extensions: A binary renamed `photo.jpg` is still an ELF executable — run `file photo.jpg` to check magic bytes!",
      "Silence permission noise: Append `2>/dev/null` to `find` so 'Permission denied' lines don’t bury real hits.",
    ],
    commands: [
      { cmd: "pwd && ls -la", note: "Print current working directory and reveal all hidden dotfiles" },
      { cmd: "file suspicious_upload.png", note: "Inspect real file header / magic bytes regardless of filename" },
      { cmd: 'find / -name "*.conf" 2>/dev/null', note: "Search entire filesystem for .conf files while hiding errors" },
      { cmd: "find /var/www -maxdepth 3 -name \".env\" 2>/dev/null", note: "Audit web directories for exposed .env credential files" },
    ],
    secTip:
      "Developers accidentally commit `.git` or `.env` folders to production web roots all the time — auditing with `find` catches leaks before attackers do.",
  },
  {
    id: "permissions-suid",
    num: "04",
    title: "Permissions, Ownership & SUID Privilege Bits",
    tag: "CRITICAL SEC",
    icon: Lock,
    analogy:
      "Linux permissions are a 3-tier VIP pass: Owner (u), Group (g), and Everyone Else (o) — each granted Read (4), Write (2), and Execute (1).",
    summary:
      "Misconfigured file permissions are the #1 cause of Linux privilege escalation. Master octal math (`755`, `600`) and special bits (`SUID`).",
    keyPoints: [
      "Octal Math: r = 4, w = 2, x = 1. So `rwx` = 7, `rw-` = 6, `r-x` = 5, `---` = 0.",
      "SSH Private Keys: Must be `chmod 600 ~/.ssh/id_ed25519` — SSH literally refuses keys that others can read!",
      "SUID Bit (4000 / `-rwsr-xr-x`): Runs a binary with the file OWNER’s privileges (often `root`!). Always audit SUID binaries.",
    ],
    commands: [
      { cmd: "chmod 600 ~/.ssh/id_ed25519", note: "Lock private key so ONLY your user can read/write it" },
      { cmd: "chmod 750 deploy.sh && chown root:devs deploy.sh", note: "Owner full access, `devs` group read/exec, zero access for others" },
      { cmd: "sudo -l", note: "List exact commands your current user is allowed to run via sudo" },
      { cmd: "find / -perm -4000 -type f 2>/dev/null", note: "Classic CTF & audit command: find all SUID binaries on the system" },
    ],
    secTip:
      "Never run `chmod 777` to 'fix' a permission error! `777` lets any compromised low-privilege process overwrite and execute your script.",
  },
  {
    id: "pipes-log-hunting",
    num: "05",
    title: "Pipes, Redirection & Log Analysis (grep, awk, cut)",
    tag: "BLUE TEAM",
    icon: FileCode2,
    analogy:
      "Unix pipes `|` work like Lego Snap-Blocks: one small tool filters lines, the next slices columns, and the last counts top attackers!",
    summary:
      "When a server gets hit with 50,000 requests, opening logs in a text editor crashes. Chaining `grep`, `awk`, `sort`, and `uniq -c` extracts answers in milliseconds.",
    keyPoints: [
      "`|` sends stdout of left command into stdin of right command; `>` overwrites file; `>>` appends.",
      "`grep -i` searches case-insensitively; `grep -E` enables regex; `grep -R` searches whole directories recursively.",
      "`sort | uniq -c | sort -nr | head` is the golden frequency-analysis pipeline for Blue Team incident response.",
    ],
    commands: [
      { cmd: 'grep "Failed password" /var/log/auth.log | tail -n 15', note: "Spot recent failed SSH brute-force attempts" },
      { cmd: "awk '{print $1}' access.log | sort | uniq -c | sort -nr | head -n 10", note: "Rank top 10 IP addresses hitting your web server" },
      { cmd: 'grep -rnw "API_KEY" ./src/', note: "Scan project source code for hardcoded secret keys" },
      { cmd: "sha256sum installer.tar.gz", note: "Verify cryptographic SHA-256 hash before trusting downloads" },
    ],
    secTip:
      "Combine `tail -f /var/log/auth.log` in a split pane while testing firewall rules to watch authentication events stream live!",
  },
  {
    id: "networking-recon",
    num: "06",
    title: "Networking, Open Ports & HTTP Inspection",
    tag: "NETWORKING",
    icon: Network,
    analogy:
      "Every open TCP/UDP port is an open door on your server — if you don’t know which process opened port 8080, an attacker will find out first.",
    summary:
      "Modern Linux replaces legacy `ifconfig`/`netstat` with `ip` and `ss`. Pair them with `curl` and `dig` to debug networks and inspect web security headers.",
    keyPoints: [
      "Loopback (`127.0.0.1`) vs All Interfaces (`0.0.0.0`): A database bound to `0.0.0.0:5432` is exposed to the network!",
      "Flags in `ss -tulpn`: TCP (`-t`), UDP (`-u`), Listening (`-l`), Process PID (`-p`), Numeric ports (`-n`).",
      "`curl -I` fetches response headers only — great for verifying CSP, HSTS, and server banner leakage.",
    ],
    commands: [
      { cmd: "ip -br a", note: "Clean, compact summary of all network interfaces and IP addresses" },
      { cmd: "sudo ss -tulpn", note: "List every listening TCP/UDP port and the exact process owning it" },
      { cmd: "curl -IL https://garuda-osc.vercel.app", note: "Inspect HTTP status codes & security headers across redirects" },
      { cmd: "dig +short garuda-osc.vercel.app", note: "Query DNS records cleanly from the command line" },
    ],
    secTip:
      "Run `sudo ss -tulpn` right after provisioning any VPS — bind internal Redis/Postgres services to `127.0.0.1` instead of `0.0.0.0`.",
  },
  {
    id: "processes-services",
    num: "07",
    title: "Processes, Systemd Daemons & Cron Persistence",
    tag: "OPERATIONS",
    icon: Cpu,
    analogy:
      "Processes are active workers in RAM; `systemd` is the shift manager restarting servers on crash, and `cron` is the alarm clock running scheduled tasks.",
    summary:
      "Learn how to spot rogue CPU-mining processes, inspect background daemons, and audit scheduled tasks (`/etc/crontab`) for unauthorized persistence.",
    keyPoints: [
      "`ps aux` snapshots every running process across all users with PID, CPU%, MEM%, and startup command.",
      "`systemctl` controls background daemons (`nginx`, `ssh`, `docker`, `ufw`).",
      "Cron jobs run automatically on schedule — if a root cron script is writable by a normal user, that’s instant root escalation!",
    ],
    commands: [
      { cmd: "ps aux --sort=-%cpu | head -n 10", note: "List top 10 CPU-consuming processes on the machine" },
      { cmd: "sudo systemctl status ssh", note: "Check liveness and recent log lines of the SSH daemon" },
      { cmd: "crontab -l && cat /etc/crontab", note: "Audit user and system-wide scheduled cron tasks" },
      { cmd: "journalctl -u nginx --since \"1 hour ago\"", note: "Read structured systemd logs for Nginx from the past hour" },
    ],
    secTip:
      "If a mysterious process hides its binary after starting, inspect `/proc/<PID>/exe` and `/proc/<PID>/cmdline` before killing it!",
  },
  {
    id: "ssh-hardening",
    num: "08",
    title: "SSH Keys, UFW Firewalls & Server Hardening",
    tag: "DEFENSE",
    icon: Server,
    analogy:
      "Passwords can be guessed or brute-forced; Ed25519 SSH keys are cryptographic locks combined with a UFW bouncer at the front gate.",
    summary:
      "Before putting any Linux project online, apply this 5-minute baseline hardening checklist to block 99% of automated botnet scans.",
    keyPoints: [
      "Use `ed25519` SSH keys instead of passwords, and disable `PasswordAuthentication` + `PermitRootLogin` in `/etc/ssh/sshd_config`.",
      "Default-Deny Firewall: Block all incoming ports by default with `ufw`, then explicitly allow only `22/tcp`, `80/tcp`, and `443/tcp`.",
      "Unattended security patches keep OpenSSL and kernel vulnerabilities patched automatically.",
    ],
    commands: [
      { cmd: 'ssh-keygen -t ed25519 -C "student@garuda-club"', note: "Generate a modern, compact Ed25519 SSH keypair" },
      { cmd: "sudo ufw default deny incoming && sudo ufw default allow outgoing", note: "Set strict default-deny firewall posture" },
      { cmd: "sudo ufw allow 22/tcp && sudo ufw allow 443/tcp && sudo ufw enable", note: "Allow SSH + HTTPS and activate firewall" },
      { cmd: "sudo apt update && sudo apt upgrade -y", note: "Fetch and install latest Debian/Ubuntu security patches" },
    ],
    secTip:
      "Always `sudo ufw allow 22/tcp` BEFORE running `sudo ufw enable` on a remote cloud VM — otherwise you’ll lock yourself out of SSH!",
  },
];

function rot13Transform(str) {
  return str.replace(/[a-zA-Z]/g, ch => {
    const base = ch <= "Z" ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });
}

function decodeCyberPayload(input, mode) {
  const trimmed = input.trim();
  if (!trimmed) return "";
  try {
    if (mode === "b64-decode") {
      return decodeURIComponent(
        Array.from(window.atob(trimmed))
          .map(c => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
    }
    if (mode === "b64-encode") {
      return window.btoa(
        encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, p1) => String.fromCharCode(parseInt(p1, 16)))
      );
    }
    if (mode === "hex-decode") {
      const hex = trimmed.replace(/\s+/g, "");
      if (hex.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(hex)) {
        return "⚠ Enter valid even-length hex bytes (e.g. 47 41 52 55 44 41)";
      }
      let out = "";
      for (let i = 0; i < hex.length; i += 2) {
        out += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16));
      }
      return out;
    }
    if (mode === "rot13") {
      return rot13Transform(input);
    }
  } catch {
    return "⚠ Invalid encoded string for selected cipher mode.";
  }
  return "";
}

export function CybersecurityPage({ onNavigate }) {
  const [activeModuleId, setActiveModuleId] = useState(LINUX_MODULES[0].id);
  const [query, setQuery] = useState("");
  const [copiedCmd, setCopiedCmd] = useState("");
  const [doneIds, setDoneIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(LINUX_PROGRESS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Mini Cyber Decoder Lab state
  const [cipherMode, setCipherMode] = useState("b64-decode");
  const [cipherInput, setCipherInput] = useState("R0FSVURBe2xpbnV4X3NoZWxsX21hc3Rlcn0=");

  useEffect(() => {
    try {
      window.localStorage.setItem(LINUX_PROGRESS_KEY, JSON.stringify(doneIds));
    } catch {
      // ignore storage errors
    }
  }, [doneIds]);

  const filteredModules = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LINUX_MODULES;
    return LINUX_MODULES.filter(
      m =>
        m.title.toLowerCase().includes(q) ||
        m.summary.toLowerCase().includes(q) ||
        m.tag.toLowerCase().includes(q) ||
        m.commands.some(c => c.cmd.toLowerCase().includes(q) || c.note.toLowerCase().includes(q))
    );
  }, [query]);

  const activeModule =
    filteredModules.find(m => m.id === activeModuleId) ||
    filteredModules[0] ||
    LINUX_MODULES[0];

  function toggleDone(id) {
    setDoneIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  }

  async function copyCommand(cmd) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      setTimeout(() => setCopiedCmd(""), 1800);
    } catch {
      setCopiedCmd("");
    }
  }

  const decodedOutput = useMemo(
    () => decodeCyberPayload(cipherInput, cipherMode),
    [cipherInput, cipherMode]
  );

  const progressPct = Math.round((doneIds.length / LINUX_MODULES.length) * 100);

  return (
    <main className="cyb-page" id="cybersecurity-top">
      {/* ================= CYBER WING HERO ================= */}
      <section className="cyb-hero sprue-backdrop">
        <div className="container">
          <div className="cert-hero-topbar">
            <a
              href="/"
              className="cert-back-pill"
              onClick={e => {
                e.preventDefault();
                onNavigate("/");
              }}
            >
              <ArrowLeft size={15} />
              <span>Back to Garuda Club Home</span>
            </a>
            <div className="cyb-live-pill">
              <i aria-hidden="true" />
              <span>GARUDA CYBER WING · LINUX NOTES LIVE</span>
            </div>
          </div>

          <div className="cyb-hero-grid">
            <div className="cyb-hero-copy">
              <div className="cyb-eyebrow">
                <ShieldCheck size={14} aria-hidden="true" />
                <span>CYBERSECURITY &amp; LINUX DEFENSE HUB · LED BY SHADOWXG</span>
              </div>

              <h1>
                Think like an attacker. <br />
                Build like a <span className="cyb-emerald-word">defender.</span>
              </h1>

              <p className="cyb-hero-sub">
                Welcome to Garuda Club’s Cybersecurity Wing — hands-on <strong>Linux command-line notes</strong>,
                privilege &amp; network fundamentals, ethical hacking workflows, and live browser cyber labs built
                in plain human English.
              </p>

              <div className="cyb-hero-actions">
                <a
                  href="#linux-notes-card"
                  className="button cyb-emerald-btn"
                  onClick={e => {
                    e.preventDefault();
                    document.getElementById("linux-notes-card")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Terminal size={17} />
                  <span>Open Linux Security Notes</span>
                </a>

                <a
                  href="#cyber-decoder-lab"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    document.getElementById("cyber-decoder-lab")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Sparkles size={17} />
                  <span>Try Flag Decoder Lab</span>
                </a>
              </div>

              <div className="cyb-hero-metrics">
                <div>
                  <strong>8 Modules</strong>
                  <span>Linux Cyber Handbook</span>
                </div>
                <div>
                  <strong>32+ Cmds</strong>
                  <span>Copy-ready terminal blocks</span>
                </div>
                <div>
                  <strong>100% Free</strong>
                  <span>Open student SecOps wing</span>
                </div>
              </div>
            </div>

            <figure className="cyb-hero-diorama-stage">
              <div className="cyb-diorama-aura" aria-hidden="true" />
              <div className="cyb-diorama-orbit" aria-hidden="true" />

              <div className="cyb-float-chip cyb-chip-top" aria-hidden="true">
                <span className="cyb-chip-dot" />
                <span>SECOPS &amp; LINUX WING</span>
              </div>

              <img
                className="cyb-hero-diorama-img"
                src="/images/illustrations/cyber-hero-diorama-v56.webp?v=56"
                width="1020"
                height="923"
                alt="Floating cybersecurity command island showing the cartoon Garuda eagle in a black hoodie, red scarf, and glowing emerald visor typing on a green Linux terminal beside Tux the Linux penguin, a ghost buddy with a padlock, and a glowing Cyber Shield hologram"
                draggable="false"
              />

              <div className="cyb-float-chip cyb-chip-cmd" aria-hidden="true">
                <code>$ chmod 700 ~/.ssh</code>
              </div>

              <figcaption className="cyb-diorama-handnote">
                curiosity + ethics + shell mastery ↗
              </figcaption>
            </figure>
          </div>

          {/* 4 Cyber Wing Pillars */}
          <div className="cyb-domains-strip">
            {CYBER_DOMAINS.map(item => {
              const Icon = item.icon;
              return (
                <article key={item.code} className="cyb-domain-mini">
                  <div className="cyb-domain-mini-top">
                    <span className="cyb-domain-code">
                      <Icon size={13} aria-hidden="true" /> {item.code}
                    </span>
                    <span className={`cyb-domain-badge ${item.live ? "is-live" : ""}`}>{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider variant="cyber-cable" note="sudo check your permissions!" />

      {/* ================= FEATURED CREATIVE LINUX NOTES CARD ================= */}
      <section className="cyb-linux-showcase section section-dark" id="linux-notes-card">
        <div className="container">
          <div className="cyb-section-head-row">
            <div className="cyb-section-head">
              <div className="section-kicker"><span>01</span> / FEATURED CYBERSECURITY HANDBOOK</div>
              <h2>Linux Notes for <span className="cyb-emerald-word">Cybersecurity.</span></h2>
              <p>
                Before Nmap, Burp Suite, or Docker — every security engineer masters the Linux shell. Dive into
                our custom-illustrated, copy-ready handbook right below.
              </p>
            </div>

            <figure className="cyb-doodle-vignette" aria-hidden="true">
              <img
                src="/images/illustrations/doodle-cyb-terminal.webp?v=53"
                width="560"
                height="395"
                alt=""
                loading="lazy"
                draggable="false"
              />
              <figcaption>master the shell first ↙</figcaption>
            </figure>
          </div>

          {/* Creative Collector Card with Generated Linux Eagle + Tux Artwork */}
          <article className="cyb-linux-collector-card">
            <div className="cyb-linux-art-col">
              <div className="cyb-linux-art-frame">
                <img
                  src="/images/illustrations/cyber-linux-card.webp?v=52"
                  width="1280"
                  height="714"
                  alt="Creative comic card illustration of the Garuda eagle in a black ROOT hoodie and green glasses typing sudo chmod +x on a Linux laptop next to a cheerful penguin holding a golden key and Linux Security shield"
                  draggable="false"
                />
                <div className="cyb-linux-art-badges">
                  <span className="cyb-chip-solid">🐧 LINUX + BASH</span>
                  <span className="cyb-chip-glass">8 MODULES · LIVE</span>
                </div>
              </div>
            </div>

            <div className="cyb-linux-info-col">
              <div className="cyb-linux-kicker-row">
                <span className="cyb-handbook-id">HANDBOOK // CYB-01</span>
                <span className="cyb-progress-pill">
                  <CheckCircle2 size={13} aria-hidden="true" />
                  {doneIds.length}/{LINUX_MODULES.length} Completed ({progressPct}%)
                </span>
              </div>

              <h3>The Linux Command-Line &amp; Hardening Field Guide.</h3>

              <p>
                Written in zero-gatekeeping human language: filesystem internals (<code>/etc</code>,{" "}
                <code>/proc</code>, <code>/var/log</code>), octal permission math (<code>chmod</code> &amp;{" "}
                <code>SUID</code>), log hunting with pipes, port inspection (<code>ss -tulpn</code>), and SSH +{" "}
                <code>ufw</code> server defense.
              </p>

              <div className="cyb-linux-topic-chips">
                <span>/root &amp; /etc</span>
                <span>chmod &amp; SUID</span>
                <span>grep / awk Pipes</span>
                <span>ss &amp; Recon</span>
                <span>SSH &amp; UFW Firewall</span>
              </div>

              <div className="cyb-linux-card-actions">
                <a
                  href="#linux-handbook-reader"
                  className="button cyb-emerald-btn"
                  onClick={e => {
                    e.preventDefault();
                    document.getElementById("linux-handbook-reader")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  <Terminal size={17} />
                  <span>Start Reading Linux Notes ↓</span>
                </a>
                <a
                  href="/notes/c"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/notes/c");
                  }}
                >
                  <span>Pair with C Handbook</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      <SectionDivider variant="cyber-right" note="hunt every bug down!" />

      {/* ================= INTERACTIVE 8-MODULE LINUX HANDBOOK READER ================= */}
      <section className="cyb-reader-section section section-dark">
        <div className="container">
          <div className="cyb-reader-shell" id="linux-handbook-reader">
            <aside className="cyb-reader-sidebar" aria-label="Linux handbook chapters">
              <div className="cyb-search-box">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Filter topics or commands (chmod, ssh...)"
                  aria-label="Search Linux notes"
                />
              </div>

              <div className="cyb-progress-bar-wrap" aria-hidden="true">
                <div className="cyb-progress-bar-fill" style={{ width: `${progressPct}%` }} />
              </div>

              <div className="cyb-module-list">
                {filteredModules.map(mod => {
                  const isCurrent = mod.id === activeModule.id;
                  const isDone = doneIds.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      className={`cyb-module-tab ${isCurrent ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
                      onClick={() => setActiveModuleId(mod.id)}
                    >
                      <span className="cyb-mod-num">{isDone ? "✓" : mod.num}</span>
                      <span className="cyb-mod-text">
                        <strong>{mod.title}</strong>
                        <small>{mod.tag}</small>
                      </span>
                    </button>
                  );
                })}
                {filteredModules.length === 0 && (
                  <p className="cyb-empty-search">No Linux module matched “{query}”.</p>
                )}
              </div>
            </aside>

            <article className="cyb-reader-main" aria-live="polite">
              <div className="cyb-reader-top">
                <div>
                  <span className="cyb-reader-tag">
                    MODULE {activeModule.num} · {activeModule.tag}
                  </span>
                  <h3>{activeModule.title}</h3>
                </div>

                <button
                  type="button"
                  className={`cyb-done-toggle ${doneIds.includes(activeModule.id) ? "is-done" : ""}`}
                  onClick={() => toggleDone(activeModule.id)}
                >
                  <CheckCircle2 size={15} />
                  <span>{doneIds.includes(activeModule.id) ? "Completed" : "Mark Complete"}</span>
                </button>
              </div>

              <div className="cyb-analogy-callout">
                <strong>💡 Plain-Human Intuition:</strong> {activeModule.analogy}
              </div>

              <p className="cyb-reader-summary">{activeModule.summary}</p>

              <h4 className="cyb-subhead">Core Concepts to Lock In</h4>
              <ul className="cyb-keypoints">
                {activeModule.keyPoints.map(pt => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>

              <h4 className="cyb-subhead">Essential Terminal Commands (Click to Copy)</h4>
              <div className="cyb-cmd-list">
                {activeModule.commands.map(item => {
                  const isCopied = copiedCmd === item.cmd;
                  return (
                    <div key={item.cmd} className="cyb-cmd-card">
                      <div className="cyb-cmd-line">
                        <code>
                          <span className="cyb-prompt">$</span> {item.cmd}
                        </code>
                        <button
                          type="button"
                          className="cyb-copy-btn"
                          onClick={() => copyCommand(item.cmd)}
                          aria-label={`Copy command ${item.cmd}`}
                        >
                          {isCopied ? <Check size={14} /> : <Copy size={14} />}
                          <span>{isCopied ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <p className="cyb-cmd-note">{item.note}</p>
                    </div>
                  );
                })}
              </div>

              <div className="cyb-sectip-box">
                <Shield size={17} aria-hidden="true" />
                <div>
                  <strong>Defender &amp; CTF Pro-Tip:</strong> {activeModule.secTip}
                </div>
              </div>

              {/* Next / Previous Module Navigation */}
              <div className="cyb-reader-pager">
                {(() => {
                  const idx = LINUX_MODULES.findIndex(m => m.id === activeModule.id);
                  const prev = idx > 0 ? LINUX_MODULES[idx - 1] : null;
                  const next = idx < LINUX_MODULES.length - 1 ? LINUX_MODULES[idx + 1] : null;
                  return (
                    <>
                      {prev ? (
                        <button
                          type="button"
                          className="cyb-pager-btn"
                          onClick={() => setActiveModuleId(prev.id)}
                        >
                          ← {prev.num}. {prev.title}
                        </button>
                      ) : (
                        <span />
                      )}
                      {next && (
                        <button
                          type="button"
                          className="cyb-pager-btn is-next"
                          onClick={() => setActiveModuleId(next.id)}
                        >
                          Next: {next.num}. {next.title} →
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
            </article>
          </div>
        </div>
      </section>

      <SectionDivider variant="cyber-shield" note="decode everything!" />

      {/* ================= BONUS INTERACTIVE MINI CTF DECODER LAB ================= */}
      <section className="cyb-decoder-section section section-plum sprue-backdrop" id="cyber-decoder-lab">
        <div className="container">
          <div className="cyb-decoder-card">
            <div className="cyb-decoder-head">
              <div>
                <div className="section-kicker"><span>02</span> / MINI BROWSER CYBER SANDBOX</div>
                <h2>Decode your first <span className="cyb-emerald-word">CTF payload.</span></h2>
                <p>
                  Test Base64, Hex, and ROT13 transformations right in your browser — we preloaded an encoded
                  Garuda Club flag below to try!
                </p>
              </div>
              <div className="cyb-preset-pills">
                <button
                  type="button"
                  onClick={() => {
                    setCipherMode("b64-decode");
                    setCipherInput("R0FSVURBe2xpbnV4X3NoZWxsX21hc3Rlcn0=");
                  }}
                >
                  Flag #1 (Base64)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCipherMode("hex-decode");
                    setCipherInput("47 41 52 55 44 41 7b 72 6f 6f 74 5f 64 65 66 65 6e 64 65 72 7d");
                  }}
                >
                  Flag #2 (Hex)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCipherMode("rot13");
                    setCipherInput("TNehqn{plore_jvatzna_2026}");
                  }}
                >
                  Flag #3 (ROT13)
                </button>
              </div>
            </div>

            <div className="cyb-decoder-modes" role="tablist" aria-label="Cipher mode">
              {[
                ["b64-decode", "Base64 → Text"],
                ["b64-encode", "Text → Base64"],
                ["hex-decode", "Hex → ASCII"],
                ["rot13", "ROT13 Cipher"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={cipherMode === id}
                  className={cipherMode === id ? "is-active" : ""}
                  onClick={() => setCipherMode(id)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="cyb-decoder-io">
              <label className="cyb-io-box">
                <span>INPUT PAYLOAD</span>
                <textarea
                  rows={3}
                  value={cipherInput}
                  onChange={e => setCipherInput(e.target.value)}
                  placeholder="Paste Base64, Hex, or ROT13 payload..."
                />
              </label>

              <div className="cyb-io-box cyb-io-output">
                <span>DECODED OUTPUT</span>
                <pre>{decodedOutput || "Waiting for input..."}</pre>
              </div>
            </div>

            <div className="cyb-decoder-foot">
              <span>Want live CTF rooms, Linux workshops &amp; AppSec reviews with ShadowXg and the flock?</span>
              <div className="cyb-decoder-actions">
                <a
                  href={WHATSAPP_COMMUNITY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button cyb-emerald-btn"
                >
                  Join Cyber Wing on WhatsApp <ArrowUpRight size={17} />
                </a>
                <a
                  href="/roadmaps"
                  className="button button-light"
                  onClick={e => {
                    e.preventDefault();
                    onNavigate("/roadmaps");
                  }}
                >
                  View All Tech Roadmaps <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
