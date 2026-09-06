# Swanand Nalawade - Story-Driven Portfolio

## Overview
A premium, modern, story-driven developer portfolio showcasing Swanand's journey from ENTC to building intelligent AI systems. The website is a personal product experience that tells his narrative as a software engineer.

## ✨ Features

### 1. Story-Driven Narrative
The portfolio presents Swanand's journey chronologically:
- Electronics & Telecom student → Software developer → AI engineer
- Each section transitions naturally into the next
- Project ordering reinforces the narrative arc

### 2. Animated Components
- **Framer Motion** for smooth transitions and scroll animations
- Elements fade and slide in as user scrolls
- Respects `prefers-reduced-motion` for accessibility

### 3. Design System
- Premium, minimal dark mode
- Manrope typography for strong hierarchy
- Electric blue accent color
- Generous whitespace and readable layouts

### 4. Featured Projects
Three case studies presented as chapters:
- **LaunchPad AI** - Multi-agent startup builder with RAG
- **Gurukul AI** - Adaptive AI study companion
- **MedNav** - Healthcare platform (hackathon)

### 5. Full-Stack Showcase
- Skills by category with hover descriptions
- Engineering stack layers visualization
- Professional experience with teams
- Research at IIT Bombay

### 6. Personal Story
- Sports leadership (Football Captain)
- Administrative roles and event curation
- Education details with achievements

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will run on `http://localhost:5174`

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── StoryIntro.tsx
│   ├── JourneySection.tsx
│   ├── FeaturedProjects.tsx
│   ├── ProjectCard.tsx
│   ├── SkillsSection.tsx
│   ├── EngineeringStack.tsx
│   ├── ExperienceSection.tsx
│   ├── AchievementsSection.tsx
│   ├── BeyondCodeSection.tsx
│   ├── FinalCTA.tsx
│   ├── Footer.tsx
│   └── index.ts
│
├── data/                # Content data
│   ├── projects.ts
│   ├── skills.ts
│   ├── experience.ts
│   ├── achievements.ts
│   └── constants.ts
│
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## 🛠 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite 8** - Build tool
- **Tailwind CSS 3** - Styling
- **Framer Motion** - Animations
- **PostCSS & Autoprefixer** - CSS processing

## 🎨 Design System

### Colors
- **Background**: `#0a0a0a` (near-black)
- **Surfaces**: `#141414` - `#1f1f1f`
- **Text**: `#e5e5e5` - `#f3f4f6`
- **Accent**: `#0066ff` (electric blue)

### Typography
- **Font**: Manrope
- **Hero H1**: 96px → 48px on mobile
- **Sections**: Proper heading hierarchy

## ♿ Accessibility

- ✅ Semantic HTML structure
- ✅ Proper heading hierarchy
- ✅ ARIA labels on interactive elements
- ✅ Focus states on buttons/links
- ✅ `prefers-reduced-motion` support
- ✅ Color contrast ratios (WCAG AA+)
- ✅ Mobile-responsive navigation

## 📝 Customization

### Adding a Project
Edit `src/data/projects.ts` and add a new project object

### Changing Colors
Edit `tailwind.config.js` theme colors

### Updating Resume
Update `RESUME_URL` in `src/data/constants.ts`

### Social Links
Modify `SOCIAL_LINKS` in `src/data/constants.ts`

## 🌐 SEO

- Semantic page title and meta description
- Open Graph tags for social sharing
- Mobile viewport configuration
- Proper HTML structure

## 📊 Performance Targets

- Lighthouse Score: 90+
- FCP: < 1.5s
- LCP: < 2.5s
- CLS: < 0.1

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Other Platforms
- GitHub Pages
- Netlify
- AWS Amplify
- Any static hosting

Build command: `npm run build`
Output directory: `dist/`

## 📞 Contact

- Email: [swanandnalawade06@gmail.com](mailto:swanandnalawade06@gmail.com)
- GitHub: [github.com/Swanand08](https://github.com/Swanand08)
- LinkedIn: [linkedin.com/in/swanand-nalawade](https://www.linkedin.com/in/swanand-nalawade)

---

**Status**: Production Ready ✅  
**Last Updated**: September 2026

  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
