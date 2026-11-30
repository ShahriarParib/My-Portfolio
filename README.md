# Al Shahriar Hossain — Portfolio

Personal multi-page portfolio of **Al Shahriar Hossain**, built with **Next.js 15**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

- **Live Site:** https://alshahriarhossain.vercel.app (mirror: https://shahriarhossain-liard.vercel.app)
- **Repository:** https://github.com/ShahriarParib/My-Portfolio

---

## Pages

| Route | Section | Highlights |
|---|---|---|
| `/` | **Home** | Introduction, CUET CSE / HSC / SSC education, categorized technical skills, and languages |
| `/experience` | **Experience & Training** | AI/LLM Research Intern (BanglaLLM) at TechOptions, 3-Week Industrial Attachment at Brain Machine AI, and 80-Hour EDGE DS4 Training at IICT, CUET |
| `/research` | **Research** | 4 IEEE 2026 conference publications with DOIs, presentation certificates, and published Karnaphuli Hydropower & Satellite Climate dataset (Zenodo & Kaggle) |
| `/projects` | **Projects** | Software engineering repositories on GitHub and competitive programming profiles (Codeforces & LeetCode) |
| `/achievements` | **Achievements** | AI Hackathon 3rd Prize, National Science Carnival, Math & Physics Olympiads, and HSC/SSC Board Merit Scholarships |
| `/certifications` | **Certifications** | Filterable gallery of credentials from Bangladesh Computer Society, Microsoft, LinkedIn Learning, and Sololearn |
| `/activities` | **Activities** | Co-curricular leadership roles, Executive Committee announcements, and volunteering photos (Prodip School, NHSPC 2026) |
| `/travelling` | **Travelling** | Interactive region-filtered travel gallery across Bandarban, Sylhet, and Chattogram with swipeable cards and full-screen lightbox |
| `/contact` | **Contact** | Email, location, and message composer |

---

## Tech Stack

- **Framework:** Next.js 15 (App Router, `output: "export"`)
- **Language:** TypeScript & React 19
- **Styling:** Tailwind CSS v4
- **Icons:** `lucide-react`

---

## Local Setup

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build static export (outputs to ./out)
npm run build
```

---

## Project Structure

```text
├── public/
│   └── images/           # Profile photo, logos, certificates, activities, travel albums
├── src/
│   ├── app/              # Multi-page App Router routes
│   ├── components/       # Navbar, Footer, Lightbox modals, Travel & Certification galleries
│   └── data/
│       └── portfolio.ts  # Centralized portfolio data
├── next.config.ts
└── package.json
```
