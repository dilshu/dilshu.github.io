# Website Revamp Plan — dilshu.mdchub.org

## Objective
Refactor the existing portfolio website into a clean, responsive, **Tech-First Job Portfolio** for Mohammed Dilshad C (based in Dubai, UAE). Prioritize IT, Cloud, ERPNext, and Web Development skills/projects at the top, followed by UAE Driver & Sales experience below.

## 1. Critical Security & Contact Fixes
- **Remove sensitive info:** Completely remove the UAE Driving License number from the website. Replace it with plain text: `"Valid UAE Driving License (LMV — Manual) • Available for verification upon request"`. Do NOT link any driving license PDF.
- **Email update:** Replace the old email everywhere (visible text and `mailto:` links) with `info@mdchub.org`.
- **Contact & Social links:** Add clickable links for Phone (`+971 55 161 8462`), WhatsApp (`https://wa.me/971551618462`), LinkedIn (`https://www.linkedin.com/in/dilshu`), and GitHub (`https://github.com/dilshu`).
- **Auto Footer Year:** Make the copyright year update automatically via JavaScript (`© <year> Mohammed Dilshad C. All Rights Reserved.`).

## 2. Section Order & Content Structure
1. **Hero Section:**
   - Headline focused on IT, Self-Hosted Cloud, ERPNext & Web Development.
   - Keep existing profile photo.
   - Action buttons: `View Projects` and `Contact Me`.
2. **Core Skills (3 Categorized Cards):**
   - *Cloud, ERP & Web Tech:* ERPNext v16/Frappe, Docker, Linux, Oracle Cloud (OCI), HTML/CSS/JS, Python Basics, Cloudflare DNS & SSL, Git & GitHub Actions, Nextcloud, n8n, Brevo SMTP.
   - *Accounting, Data & IT Support:* Tally Prime, Manual Accounting, Data Analytics, Predictive Modeling (Python), Hardware & OS Setup, Digital Marketing Basics, Google Workspace / MS Office.
   - *UAE Operations & Sales:* Valid UAE Driving License (LMV Manual), UAE Logistics & Route Navigation, B2B Van Sales, Customer Relations.
3. **Featured Tech Projects:**
   - Multi-Tenant ERPNext v16 Cloud Platform (`https://mdchub.org`)
   - Self-Hosted Automation & Cloud Stack (Docker, Nextcloud, n8n, Telegram Bots, GitHub Actions CI/CD — link to `https://github.com/dilshu`)
   - Doc Builder — Static CV & Invoice Generator (`https://github.com/dilshu`)
   - Salon Booking App (`https://dilshu.github.io/booking`) & WhatsApp Product Catalog (`https://store1758.store.link`)
4. **Verified Certifications (Individual Click-to-Preview Modal):**
   - Group into two sub-categories: **Tech, AI & Data** and **Accounting, Business & Digital**.
   - Display each certificate as a compact, clickable card (Title, Issuer, Date, and "View Certificate" cue).
   - **Behavior:** Clicking a certificate card must open an in-page Modal Popup with an `<iframe>` showing ONLY that individual Google Drive PDF (automatically convert standard Drive `/view` share links to `/preview` via JS), plus an "Open in New Tab" button and Close/Escape handlers.
   - Do NOT link any Drive folder. Only individual files below:
     - Predictive Modeling with Python (Upcode Software Labs, Dec 2025): `https://drive.google.com/file/d/1nILNpF7ZlTOpBm1Oa1gRrI03KjnNjZJB/preview`
     - Python Programming (Jan 2026): `https://drive.google.com/file/d/17NF2RZJ8_5jsGNukBGR_Bpqzb1O8YrVB/preview`
     - 7-Day Tech Boot Camp (Hackbit Hackers Academy, Jan 2026): `https://drive.google.com/file/d/1mBWfCtr3lQpF7NrQZ4kS2xa98HtZMHjc/preview`
     - Tally Prime Workshop (Golden Wings, Jan 2026): `https://drive.google.com/file/d/1f6_gDaMnoGaa5aWAzuvU1MiDnaCCAxE9/preview`
     - Manual Accounting — Grade A+ (Multysense Edutech, Nov 2025): `https://drive.google.com/file/d/1Sqcpxuy-STEJssxI7ICVo3a0ctonrDT2/preview`
     - Basics of Digital Marketing (Jan 2026): `https://drive.google.com/file/d/10pzVUo8VF2wxlcfrXCS0a5lGvEf-mtq5/preview`
     - Trading Module (Hedge School of Applied Economics, Dec 2025): `https://drive.google.com/file/d/1w2Vj8Z5xUxI8BLbDD14SBsxAxIw4wrlE/preview` *(optional — delete line if not needed)*
5. **Professional Experience (Tech First, Operations Below):**
   - *IT & Tech:* Independent IT, Web & ERPNext Solutions — `mdchub.org` (2025 – Present)
   - *UAE Operations & Sales:*
     - Private / Executive Driver — Dubai, UAE (2025 – Present)
     - Driver & Sales Representative — Tandem Trading LLC, Dubai (08/2023 – 09/2025)
     - Van Sales Representative — Ajson Transportation LLC, Dubai (12/2021 – 03/2023)
6. **Education & Technical Training:**
   - Higher Secondary (+2) — P.M.S.A.H.S.S. Elankur, Kerala
   - Hardware & Software Technical Training — Hardware Research & Development Council, Thiruvananthapuram
7. **Contact Section:**
   - Direct contact links + Web3Forms Contact Form (`access_key`: `09dfe897-28b2-4e64-bdb3-ecdf4a94abae`) submitting via Fetch API with inline success/error messages.

## 3. Technical, Design & SEO Polish
- Clean, modern responsive design (mobile-friendly navigation menu; keep dark charcoal `#1E2B2E` and mint green `#4ED1A5` palette or enhance existing theme consistently).
- Add `<link rel="canonical" href="https://dilshu.mdchub.org/">`, Favicon, and Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) meta tags for WhatsApp/LinkedIn link previews.
- Preserve existing working image paths and CNAME file (do not delete `CNAME`).
