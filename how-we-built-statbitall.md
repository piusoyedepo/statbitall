# How We Built Statbitall: A Complete Step-by-Step Guide

A technical blog with KaTeX math rendering, syntax-highlighted code, chart thumbnails,
dark mode, search, responsive design, and automatic deployment.

Built with: Astro, Tailwind CSS, KaTeX, Framer Motion, Claude AI, Claude Code, Vercel.
No prior web development experience required.

---

## What You'll Have at the End

- A live technical blog at yourname.vercel.app (free)
- Blog posts written in Markdown with math equations and code blocks
- Automatic deployment: push to GitHub, site updates in 60 seconds
- A writing workflow powered by Claude AI

---

## Tools You Need Before Starting

Install these in order:

### 1. Node.js (the engine that runs everything)

Go to https://nodejs.org and download the LTS version.

Or use nvm (recommended, easier to manage versions):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.1/install.sh | bash
```

Close and reopen your terminal, then:

```bash
nvm install --lts
node --version   # should show v20 or higher
npm --version    # should show v10 or higher
```

### 2. VS Code (your code editor)

Download from https://code.visualstudio.com

After installing, open VS Code and press Cmd+Shift+P (Mac) or Ctrl+Shift+P (Windows).
Type "Shell Command: Install 'code' command in PATH" and click it.
Restart your terminal. Now you can type `code .` to open any folder in VS Code.

### 3. Claude Code (the AI that writes the code)

Install globally via npm:

```bash
npm install -g @anthropic/claude-code
```

You'll need a Claude Pro subscription at claude.ai. When you first run `claude`, it will ask you to log in.

### 4. Git (version control, already on Mac)

Check it's installed:

```bash
git --version
```

If not installed, run `xcode-select --install` on Mac.

### 5. GitHub account

Sign up free at https://github.com

---

## Phase 1: The Idea and Design System

Before writing a single line of code, define what your site is.

### Step 1: Define your niche in one sentence

Statbitall's was: "The statistics behind the code. Explaining the math behind every ML model, test, and algorithm."

Your sentence should answer:
- Who is the audience?
- What problem does the site solve?
- What makes it different from everything else?

### Step 2: Create your design system

This is the single document that drives every visual decision. It should define:

**Colors (pick 3 maximum):**
- Primary: your main brand color (we used deep navy #0B1D3A)
- Accent: your highlight color (we used teal #1B9E77)
- Background: page color (we used warm white #F5F3EF)

**Fonts (pick 2):**
- Display font: for headings (we used Source Serif 4)
- Body font: for prose and UI (we used IBM Plex Sans)
- Code font: for code blocks (we used JetBrains Mono)

**Spacing:**
- Content max-width: 720px (for blog post text)
- Page max-width: 1080px (for nav, hero, footer)

**Save this as `design-system.md`** in your project. Claude Code reads it to keep everything consistent.

---

## Phase 2: Set Up the Project

### Step 1: Create the Astro project

Open your terminal and navigate to where you want the project:

```bash
cd ~/Desktop   # or wherever you want it
npm create astro@latest mysite
```

When prompted:
- Template: **Use minimal (empty) template**
- Install dependencies: **Yes**
- TypeScript: **Yes (strict)**
- Initialize git: **Yes**

Then open it:

```bash
cd mysite
code .
```

### Step 2: Install the dependencies

In the VS Code terminal (Ctrl+backtick to open):

```bash
# Styling
npx astro add tailwind

# Blog posts with math and code
npx astro add mdx

# For animations
npx astro add react

# Math rendering (KaTeX)
npm install katex rehype-katex remark-math

# Animations
npm install framer-motion
```

Say Yes to every prompt.

### Step 3: Test it runs

```bash
npm run dev
```

Open http://localhost:4321 in your browser. You should see a blank page. That's correct. Stop it with Ctrl+C.

---

## Phase 3: Build with Claude Code

This is where the magic happens. You describe what you want in plain English, and Claude Code builds it.

### Step 1: Copy your design system file into the project root

Put `design-system.md` in the same folder as `package.json`.

### Step 2: Open Claude Code

In your terminal (inside the project folder):

```bash
claude
```

The first time, it will open your browser to log in. After that, you're in.

### Step 3: Build in rounds, not all at once

This is the key lesson. Don't ask for everything at once. Build in focused rounds:

---

**Round 1: Foundation (ask Claude Code this)**

```
Read design-system.md. Set up the site foundation:
1. Create src/styles/global.css with Tailwind and my color/font tokens
2. Create src/layouts/Base.astro with HTML shell, Google Fonts, dark mode
3. Create src/components/Nav.astro with sticky nav, logo, links, dark mode toggle
4. Update src/pages/index.astro with a placeholder "Coming soon" heading
```

Run `npm run dev` and check http://localhost:4321. You should see your nav.

---

**Round 2: Homepage (ask Claude Code this)**

```
Read design-system.md. Build the homepage:
1. Hero section with your tagline, subtitle, CTA button
2. "What you'll find here" section with 3 value cards
3. "Our approach" section showing your post structure
4. Blog card grid showing latest posts
5. Newsletter signup section
6. Footer with social links
```

---

**Round 3: Blog system (ask Claude Code this)**

```
Read design-system.md. Set up the blog:
1. src/content/config.ts with blog collection schema
2. src/layouts/BlogPost.astro with reading layout, author byline, author card
3. src/pages/blog/[...slug].astro for dynamic post routes
4. Configure KaTeX math rendering in astro.config.mjs
5. Create a test post to verify math and code highlighting work
```

---

**Round 4: Polish (ask Claude Code this)**

```
Read design-system.md. Add final polish:
1. About page
2. Search bar in nav
3. Sticky table of contents on blog posts
4. Heading anchor links
5. Chart image thumbnails on blog cards
6. Mobile hamburger nav
7. RSS feed, sitemap, OG meta tags
```

### Step 4: When Claude Code asks for approval

- Pick **"Yes, and don't ask again for this session"** for file edits
- Pick **"Yes"** for npm commands
- This lets it work without interruption

### Step 5: Check and iterate

After each round:
1. Save any prompted files in VS Code
2. Refresh http://localhost:4321
3. If something looks wrong, describe it to Claude Code: "The cards have no background color, they should be white"

---

## Phase 4: Write Content with Claude AI (not Claude Code)

This is done in the Claude.ai chat, not the terminal.

### The workflow

1. Open claude.ai in your browser
2. Tell it: "Write a blog post about [topic] following this structure: Underlying Idea, Historical Root, Key Assumptions, The Math, The Code, Business Application."
3. After it writes the post, ask: "Review this for AI-sounding patterns and rewrite any that sound generic or corporate."
4. Save the final version as a `.mdx` file

### The MDX format

Every blog post is a `.mdx` file with this frontmatter at the top:

```
---
title: "Your post title"
description: "One sentence summary"
module: A
date: 2025-01-15
readTime: '8 min read'
draft: false
---

Your content here...
```

### Critical MDX rules (avoid build errors)

**Never use curly braces in prose text.** MDX treats `{n}` as JavaScript.
- Wrong: "the sample size {n} grows"
- Right: "the sample size $n$ grows" (use inline math instead)

**Always wrap Greek letters in math.** Never type α, β, σ as plain text.
- Wrong: "at α = 0.05"
- Right: "at $\alpha = 0.05$"

**Math syntax:**
- Inline: `$formula here$`
- Display (own line): `$$formula here$$` with blank lines before and after

### Add the post to your site

1. Save the `.mdx` file into `src/content/blog/`
2. Save any chart images into `src/assets/images/`
3. Run `npm run dev` to preview at http://localhost:4321
4. When it looks right, deploy (next phase)

---

## Phase 5: Deploy to Vercel

### Step 1: Push to GitHub

Create a new repository at https://github.com/new (name it `mysite`, make it public).

Then in your terminal:

```bash
git remote add origin https://github.com/YOURUSERNAME/mysite.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to https://vercel.com and sign up with GitHub
2. Click "Add New Project"
3. Import your `mysite` repository
4. Vercel auto-detects Astro. Click Deploy.
5. In about 60 seconds, your site is live at `mysite.vercel.app`

### Step 3: Every future update is one command

```bash
git add .
git commit -m "added new post about X"
git push origin main
```

Vercel detects the push and auto-deploys. Your live site updates in 60 seconds.

---

## Phase 6: Connect Your Custom Domain (Optional)

If you have a domain at Namecheap (or any registrar):

**In Namecheap → Advanced DNS:**
- Delete existing A records
- Add A Record: Host `@` → Value `76.76.21.21`
- Add CNAME: Host `www` → Value `cname.vercel-dns.com`

**In Vercel:**
- Settings → Domains → Add your domain

DNS propagates in 5-30 minutes. SSL certificate issued automatically.

---

## Phase 7: Connect a Newsletter

1. Sign up at https://buttondown.com (free up to 100 subscribers)
2. Set your newsletter name, description, accent color, and icon
3. Get your form endpoint: `https://buttondown.com/api/emails/embed-subscribe/YOURNAME`
4. Ask Claude Code: "Connect the newsletter form to Buttondown using this endpoint: [paste URL]"

---

## The Ongoing Workflow

Once the site is built, this is your weekly routine:

```
1. Open claude.ai
2. Write the post (6-part structure)
3. Humanize it (remove AI patterns)
4. Save as .mdx file
5. Generate chart with Python (Claude AI writes the code)
6. Drop both files into VS Code
7. git add . && git commit -m "new post" && git push
8. Site updates automatically
```

---

## Skills Claude Uses Internally

When writing content with Claude AI, these "skills" shape the output:

**statbitall-content skill:**
Tells Claude to follow the 6-part structure (Underlying Idea, Historical Root, Key Assumptions, The Math, The Code, Business Application), write at the right depth, connect theory to code to business, and avoid surface-level explanations.

**the-humanizer skill:**
Scores the draft for AI patterns (overused phrases, passive voice, filler transitions), flags specific sentences, and rewrites them to sound like a real person wrote them.

Both skills are instructions stored in Claude's memory for your project. You activate them by mentioning them at the start of a conversation or by having them saved as project instructions.

---

## Troubleshooting

**"npm: command not found"**
Node.js isn't installed. Go back to Phase 0 and install Node.js.

**"code: command not found"**
VS Code shell command isn't linked. Open VS Code → Cmd+Shift+P → "Install 'code' command in PATH."

**Build fails with "X is not defined"**
Curly braces in prose text. Find `{X}` in your MDX file and replace with `$X$`.

**Local site shows old content after git pull**
```bash
git stash
git pull origin main
npm run dev
```

**Port 4321 already in use**
```bash
lsof -ti:4321 | xargs kill
npm run dev
```

**Vercel not picking up new commits**
Check Vercel Settings → Git → confirm it's connected to the right repository.

---

## Quick Reference

| Action | Command |
|--------|---------|
| Start local dev server | `npm run dev` |
| Stop dev server | Ctrl+C |
| Build for production | `npm run build` |
| Open Claude Code | `claude` |
| Commit and deploy | `git add . && git commit -m "message" && git push` |
| Pull latest from GitHub | `git pull origin main` |
| Check git status | `git status` |

---

## The Stack Summary

| Layer | Tool | Why |
|-------|------|-----|
| Framework | Astro | Static-first, MDX support, fast builds |
| Styling | Tailwind CSS | Utility classes, easy to customize |
| Math | KaTeX | Faster than MathJax, beautiful output |
| Code highlighting | Shiki (built into Astro) | Zero config, great themes |
| Animations | Framer Motion | Scroll reveals, page transitions |
| Fonts | Google Fonts | Source Serif 4, IBM Plex Sans, JetBrains Mono |
| Deployment | Vercel | Auto-deploy from GitHub, free tier is generous |
| Content | MDX files | Write in Markdown, embed React components |
| AI writing | Claude AI (claude.ai) | 6-part structure, humanizer review |
| AI coding | Claude Code (terminal) | Builds components, fixes bugs, runs commands |
| Newsletter | Buttondown | Simple, privacy-friendly, free to 100 subscribers |
