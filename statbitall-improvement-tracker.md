# Statbitall Site Improvement Tracker

Reviews consolidated from Gemini and expert mentor feedback.
Last updated: April 2026

---

## DO NOW (Quick wins, high impact)

| # | Task | Source | Status | Notes |
|---|------|--------|--------|-------|
| 1 | Add "Run in Colab" button to every code block | Expert review | ✅ | Single highest-ROI suggestion. 10 min per post. Signals credibility immediately. |
| 2 | Bold "aha" moments in existing posts | Expert review | ✅ | E.g. p-value definition: bold "probability of the data given the null, not the null given the data." Do retroactively in one Claude Code pass. |
| 3 | Add professional headshot to About page | Expert review | ✅ | You task, not code task. Faceless brand is a trust gap. |
| 4 | About page closing CTA | Expert review | ✅ | Currently ends with LinkedIn link. Replace with newsletter signup + "Start Here" post link. |
| 5 | Cmd+K keyboard shortcut for search | Expert review | ✅ | Technical readers expect this. Small JavaScript addition to Nav.astro. |
| 6 | Hero CTA button contrast | Gemini review | ✅ | "Start Reading" button contrast is "muddy." Increase contrast on the teal CTA. |

---

## DO LATER (After DNS switch, once you have real traffic)

| # | Task | Source | Status | Notes |
|---|------|--------|--------|-------|
| 7 | Interactive charts with Plotly/D3 | Expert review | ⬜ | p-value slider, CLT demo. Significant engineering per post. Build one proof-of-concept first (CLT or p-values), then decide. |
| 8 | Callout boxes (Definition, Danger, Pro-tip) | Expert review | ⬜ | Design one reusable component in Claude Code. Use in new posts going forward. Retroactively add to key sections. |
| 9 | Learning paths progress tracker | Gemini + Expert | ⬜ | localStorage-based. Compelling at 30+ posts. Premature now. Revisit after Phase 3. |
| 10 | Fisher vs Neyman-Pearson TL;DR table | Expert review | ⬜ | Specific to the p-values post (B5). Small addition, high value for that post. |
| 11 | Lead magnet for newsletter | Expert review | ⬜ | Instead of just "Subscribe," offer a cheat sheet (e.g. "10 Most Common Distributions"). Requires creating the PDF. |
| 12 | Business value snippet on blog cards | Expert review | ⬜ | Move a line from "Business Application" section to the card preview. "This is for optimizing marketing spend" not just "Chi-square test." |
| 13 | Math-to-code bridge comments in code blocks | Expert review | ⬜ | Add inline comments mapping Python variables back to math symbols. x_bar = np.mean(sample) # This is X-bar. |
| 14 | Outcome-driven module descriptions on About | Expert review | ⬜ | Rewrite module descriptions to say what readers will BECOME, not just what they will read. |
| 15 | "Topic Map" or sticky sidebar for categories | Expert review | ⬜ | Current horizontal filter pills work for now. Revisit when 50+ posts. |

---

## SKIP / OVERKILL (Not worth building now)

| # | Task | Source | Why Skip |
|---|------|--------|---------|
| - | Categorized search (Posts/Concepts/Code) | Expert review | Algolia-level complexity. Fine at 100+ posts, not 15. |
| - | "No results" suggest-a-topic CTA | Expert review | Requires backend infrastructure. Not worth building. |
| - | "Verified by / Peer Reviewed" tags | Expert review | Solo creator. Not applicable. |
| - | Outcome-driven module copy ("DNA of every model") | Expert review | Sounds like marketing fluff. Current clean descriptions are better. |
| - | "Process Map" graphic for 6-step framework | Expert review | Numbered list on homepage already does this. Graphic adds complexity without information. |
| - | Wave dividers between sections | Gemini review | Decorative. Conflicts with clean design system. |
| - | Share buttons on blog posts | Gemini review | Low click-through. Technical readers copy URLs. |
| - | Footer alignment rework | Gemini review | Subjective preference, not a real problem. |

---

## COMPLETED

| # | Task | Completed | Notes |
|---|------|-----------|-------|
| ✅ | Search bar in nav | Session 3 | Client-side search, filters by title and description |
| ✅ | Sticky table of contents on posts | Session 3 | Desktop only, highlights current section |
| ✅ | Section anchor links on headings | Session 3 | Hover to reveal link icon |
| ✅ | Card thumbnails from chart images | Session 3 | All 15 posts have chart thumbnails |
| ✅ | Footer icon contrast | Session 3 | White 60%, teal on hover |
| ✅ | Hero-to-content transition | Session 3 | Reverted gradient, clean hard edge restored |
| ✅ | Author byline on posts | Session 2 | "By Pius Oyedepo" under title |
| ✅ | Author card at bottom of posts | Session 2 | PO avatar, bio, LinkedIn link |
| ✅ | About page bio rewrite | Session 2 | Removed corporate fluff, added real background |
| ✅ | Module renaming (A-E to descriptive names) | Session 2 | Foundations, Statistical Tests, ML Models, etc. |
| ✅ | Learning paths section on homepage | Session 2 | 3 cards: Foundation, Testing, ML |
| ✅ | "What you'll find here" section | Session 2 | 3 value cards below hero |
| ✅ | "Our Approach" section | Session 2 | 6-step structure with numbered list |
| ✅ | Newsletter section + Buttondown connection | Session 2 | Working, connected to buttondown.com/statbitall |
| ✅ | Social links (LinkedIn, Twitter, GitHub, RSS) | Session 2 | All linked to real accounts |
| ✅ | KaTeX math rendering | Session 1 | Display and inline math working |
| ✅ | Syntax-highlighted code blocks | Session 1 | Shiki with dark theme |
| ✅ | Dark mode toggle | Session 1 | Class-based, persists in localStorage |
| ✅ | Mobile responsive + hamburger nav | Session 1 | All breakpoints working |
| ✅ | RSS feed + sitemap + OG tags | Session 1 | All configured |
| ✅ | CLAUDE.md MDX rules file | Session 4 | Prevents curly brace build errors |

---

## DNS Switch Checklist

When ready to point statbitall.com from WordPress to Vercel:

- [ ] Go to Namecheap → Domain List → Manage → Advanced DNS
- [ ] Delete existing A records pointing to WordPress host
- [ ] Add A Record: Host `@` → Value `76.76.21.21`
- [ ] Add CNAME: Host `www` → Value `cname.vercel-dns.com`
- [ ] In Vercel: Settings → Domains → Add `statbitall.com`
- [ ] Wait 5-30 minutes for propagation
- [ ] Verify SSL certificate issued automatically
- [ ] Update Buttondown site URL from statbitallblog.vercel.app to statbitall.com
- [ ] Update Twitter/X and LinkedIn bio links
- [ ] Update GitHub repo description link

**Status: READY** (15 posts published, all features working)
