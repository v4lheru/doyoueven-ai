# DoYouEven.AI Website Design Specification

## Project Overview
A modern, professional automation consulting website for Uros Pesic, showcasing expertise in workflow automation, AI implementation, and n8n specialization. The website features a dark, tech-focused design with animated elements and shadcn/ui components.

## Tech Stack
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Card, Button, Badge)
- **Icons**: lucide-react
- **Backend**: Supabase (for future functionality)

## Color Palette
- **Primary Cyan**: #00D9FF
- **Primary Blue**: #3B82F6
- **Primary Purple**: #8B5CF6
- **Success Green**: #10B981
- **Warning Orange**: #F59E0B
- **Accent Pink**: #EC4899
- **Dark Background**: #0A0E27
- **Secondary Dark**: #1E3A8A
- **Text Gray**: #94A3B8

## Design Principles
- Dark, tech-focused aesthetic with glowing elements
- Gradient effects throughout (cyan to blue to purple)
- Animated SVG elements and transitions
- Glassmorphism with backdrop blur effects
- Hover states with scale, shadow, and color transitions
- Neural network/tech-inspired patterns

---

## Component Specifications

### 1. Navigation Component
**Location**: Fixed top navigation bar

**Features**:
- Fixed position with backdrop blur when scrolled
- Logo: "DoYouEven.AI" with gradient on ".AI"
- Logo icon: Sparkles icon in cyan gradient box
- Desktop menu items: Services, Tech Stack, About
- CTA button: "Book 30 Min" with gradient background
- Mobile hamburger menu with slide-down panel
- Smooth scroll to sections on click
- Animated underline on hover for menu items

**Styling**:
- Background: Transparent initially, becomes #0A0E27/95 with backdrop blur on scroll
- Border: Bottom border with cyan glow when scrolled
- Height: 80px (h-20)

---

### 2. Hero Section
**Layout**: Two-column grid (text left, visual right)

**Left Column Content**:
- **Badge**: "Automation Architect • Prompt Engineer • n8n Specialist" with Zap icon
- **Heading**: "Do You Even Automate?" (Automate in gradient)
- **Subheading**: "End-to-end workflow architecture that connects your entire business ecosystem. AI-powered, bulletproof, and built for scale."
- **CTA Buttons**: 
  - Primary: "Book 30 Min With Me" (gradient background)
  - Secondary: "Explore Stack" (outline style)
- **Stats Cards** (3 cards in grid):
  - "500+" - Workflows Built
  - "20+" - Platforms
  - Network icon - AI-Powered

**Right Column Visual**:
Animated network diagram in a glassmorphic container showing platform integrations.

**Container Styling**:
- Size: 550px height
- Background: Gradient from #1E3A8A/70 via #0A0E27/90 to #1E3A8A/70
- Border: 2px cyan border with glow
- Backdrop blur: 2xl
- Rounded: 3xl
- Shadow: 2xl with cyan glow
- Hover effects: Increased shadow and border brightness

**Network Diagram Elements**:
1. **Center Hub**:
   - Animated rotating dashed ring (20s rotation)
   - Radial gradient glow
   - TrendingUp icon in center
   - Pulsing animation

2. **Connected Nodes** (7 platforms):
   - **n8n** (top): Logo: https://upload.wikimedia.org/wikipedia/commons/d/d9/N8n_logo.png, Color: #00D9FF
   - **Slack** (top-right): Logo: https://cdn-icons-png.flaticon.com/512/5968/5968872.png, Color: #3B82F6
   - **Monday.com** (right): Logo: https://images.seeklogo.com/logo-png/39/2/monday-logo-png_seeklogo-394605.png, Color: #3B82F6
   - **Supabase** (bottom-right): Logo: https://logo.svgcdn.com/logos/supabase-icon.png, Color: #10B981
   - **ClickUp** (bottom-left): Logo: https://images.seeklogo.com/logo-png/38/2/clickup-symbol-logo-png_seeklogo-389754.png, Color: #F59E0B
   - **Salesforce** (left): Logo: https://logo.svgcdn.com/logos/salesforce.png, Color: #8B5CF6
   - **Zapier** (top-left): Logo: https://logo.svgcdn.com/logos/zapier-icon.png, Color: #EC4899

3. **Node Styling**:
   - Size: 42-45px radius
   - Background: #1E3A8A with 60% opacity (lighter for visibility)
   - Border: 3px colored border matching brand
   - Glow: Strong SVG filter glow effect
   - Logo: 36px (w-9 h-9), brightness(1.2) filter, drop-shadow

4. **Connection Lines**:
   - Gradient stroke (cyan to blue to purple)
   - Animated dashed lines (moving animation)
   - Width: 2.5px
   - Opacity: 0.6

5. **Animations**:
   - Nodes: Pulse animation with staggered delays
   - Lines: Stroke-dashoffset animation (2s)
   - Center ring: Rotation animation (20s)
   - Center node: Radius and opacity pulse (2s)

**Background Effects**:
- AI automation platforms image: https://cdn.prod.website-files.com/67af3db5bb3b892e61258bd4/689cf29735bc1a651c3d7d4e_155-ai-automation-platforms.png
- Opacity: 20%, blur-sm
- Neural network dot pattern overlay (opacity 10%)
- Three glowing orbs (cyan, blue, purple) with pulse animations

---

### 3. Services Section
**Layout**: 2x2 grid of service cards + bottom banner

**Service Cards** (4 cards):
1. **End-to-End Workflow Automation**
   - Icon: Workflow (cyan)
   - Badges: n8n, Salesforce, ClickUp, HubSpot, Slack
   - Border: Cyan

2. **AI Implementation & Prompt Engineering**
   - Icon: Brain (purple)
   - Badges: OpenAI, Local LLMs, CustomGPT, Prompt Design
   - Border: Purple

3. **Database Architecture & Integration**
   - Icon: Database (green)
   - Badges: Supabase, PostgreSQL, API Design
   - Border: Green

4. **Business System Integration**
   - Icon: Link (orange)
   - Badges: Monday.com, Jira, HubSpot, Apify
   - Border: Orange

**Card Styling**:
- Background: Gradient with glassmorphism
- Border: 2px colored border
- Hover: -translate-y-3, increased shadow and border brightness
- Animation: slideInUp with staggered delays
- Inner glow effect on hover

**Bottom Banner**:
- Title: "Proven Results & Enterprise Scale"
- Icon: TrendingUp in gradient circle
- Badges: Enterprise-Grade, Production-Ready, AI-Powered
- Background: Gradient with backdrop blur

**Background**:
- Gradient from #0A0E27 via #1E3A8A to #0A0E27
- Background image with low opacity
- Three glowing orbs (cyan, blue, purple)

---

### 4. About Section
**Layout**: Two-column grid (image left, content right)

**Left Column**:
- **Profile Image**: /AixMarketing25-Speaker_story_Uros_Pesic.png
- Size: 500-550px (w-[550px] h-[550px])
- Rounded: 3xl
- Border: 2px cyan border
- Glow: Animated gradient glow (cyan to blue to purple)
- Floating badge: Award icon in gradient circle (bottom-right corner)

**Right Column Content**:
- **Heading**: "I'm Uros Pesic, COO at Synapticlabs.ai"
- **Three paragraphs** describing:
  1. AI Workflow Architect role at Semrush
  2. Leadership at Synapticlabs.ai
  3. Specialization in platform integration

**Highlight Cards** (3 cards in row):
- Enterprise Scale
- Practical AI
- Integration Expert

**Stats Cards** (4 cards in 2x2 grid):
- COO at Synapticlabs.ai (Briefcase icon, cyan)
- AI Workflow Architect at Semrush (Workflow icon, blue)
- 500+ Workflows Deployed (TrendingUp icon, green)
- n8n Specialist (Award icon, orange)

**Background**:
- Dark #0A0E27
- Grid pattern overlay (opacity 5%)
- Two glowing orbs (cyan and purple)

---

### 5. Tech Stack Section
**Layout**: 4-column grid (8 category cards)

**Categories**:
1. **Automation & Workflows** (Cyan)
   - Platforms: n8n, Zapier, Make, Apify

2. **Databases & Backend** (Blue)
   - Platforms: Supabase, PostgreSQL, Airtable

3. **CRM & Sales** (Green)
   - Platforms: Salesforce, HubSpot, Zuora

4. **Project Management** (Orange)
   - Platforms: ClickUp, Monday.com, Jira, Asana

5. **Communication** (Pink)
   - Platforms: Slack, Microsoft Teams

6. **AI & Intelligence** (Purple)
   - Platforms: OpenAI, Anthropic Claude, Local LLMs

7. **Cloud & Infrastructure** (Cyan-light)
   - Platforms: Google Cloud, AWS

8. **Payments & Finance** (Teal)
   - Platforms: Stripe, PayPal

**Card Styling**:
- Icon in colored gradient box (12x12)
- Title with hover color change to cyan
- Description text
- Platform list with colored dots
- Hover: -translate-y-3, shadow, border brightness
- Animation: fadeInUp with staggered delays
- Bottom accent line with gradient

**Bottom CTA Card**:
- Title: "20+ Platforms. Infinite Possibilities."
- Workflow icon in gradient circle
- Background: Gradient with backdrop blur

**Background**:
- Gradient from #1E3A8A to #0A0E27
- Tech grid pattern overlay
- Background image with low opacity
- Two glowing orbs

---

### 6. CTA/Contact Section
**Layout**: Two-column grid (content left, form right)

**Left Column**:
- Badge: "Let's Connect"
- Heading: "Let's Build Something Extraordinary"
- Subheading about automation challenges
- Large CTA button: "Book 30 Min With Me" (animated pulse)
- Checkmark: "Free consultation" text
- Contact info card with:
  - Email: hello@doyoueven.ai (with Mail icon)
  - LinkedIn: linkedin.com/in/pesicuros (with LinkedIn icon)

**Right Column - Contact Form**:
- Title: "Send a Message"
- Form fields:
  - Name (required)
  - Email (required)
  - Company (optional)
  - Message: "What are you trying to automate?" (required, textarea)
- Submit button with Send icon
- Success state with CheckCircle animation

**Form Styling**:
- Background: Glassmorphic card
- Inputs: Dark background with cyan border on focus
- Focus ring: Cyan glow
- Button: Gradient with hover effects

**Background**:
- Gradient from #0A0E27 via #1E3A8A to #0A0E27
- Three glowing orbs with pulse animations

---

### 7. Footer Component
**Layout**: 4-column grid + bottom bar

**Column 1 (Brand)**:
- Logo with Sparkles icon
- Description text
- Badge: "COO at Synapticlabs.ai"
- Social icons (LinkedIn, Github, Twitter) in colored boxes

**Column 2 (Quick Links)**:
- Services
- Tech Stack
- About
- Contact

**Column 3 (Connect)**:
- Book 30 Min Call (with Calendar icon)
- Email (with Mail icon)
- LinkedIn (with LinkedIn icon)
- CTA button: "Book Now"

**Bottom Bar**:
- Copyright: "© 2025 DoYouEven.AI | Uros Pesic"
- Links: Privacy, Terms

**Styling**:
- Background: #0A0E27
- Border top: Cyan glow
- Social icons: Hover scale and brightness
- Background glows (cyan and purple)

---

## Global Styles & Animations

### Typography
- **Headings**: font-black, tight leading
- **Body**: font-light to font-medium
- **Gradient text**: from-[#00D9FF] via-[#3B82F6] to-[#8B5CF6]

### Animations
```css
@keyframes slideInUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
```

### Hover Effects
- **Cards**: -translate-y-2 or -translate-y-3, shadow increase, border brightness
- **Buttons**: scale-105, shadow glow
- **Icons**: scale-110, rotate-6
- **Links**: color change to cyan, underline animation

### Glassmorphism Pattern
- Background: Semi-transparent dark color
- Backdrop blur: blur-xl or blur-2xl
- Border: Colored border with low opacity
- Shadow: Colored shadow with glow

### Glow Effects
- SVG filters for strong glows
- Box shadows with colored glow
- Animated glowing orbs in backgrounds
- Border glows on hover

---

## Responsive Design

### Breakpoints
- **Mobile**: < 768px (md)
- **Tablet**: 768px - 1024px (md to lg)
- **Desktop**: > 1024px (lg)

### Mobile Adaptations
- Navigation: Hamburger menu
- Hero: Single column, hide network diagram
- Services: Single column
- About: Single column, image on top
- Tech Stack: 2 columns
- CTA: Single column
- Footer: Single column

### Grid Adjustments
- Desktop: grid-cols-2, grid-cols-3, grid-cols-4
- Tablet: grid-cols-2
- Mobile: grid-cols-1

---

## Contact Information
- **Email**: hello@doyoueven.ai
- **Calendar**: https://calendar.app.google/QHYhkQFQPLpQ7USr8
- **LinkedIn**: https://www.linkedin.com/in/pesicuros/
- **GitHub**: https://github.com/UroPesic
- **Twitter**: https://twitter.com/UroPesic

---

## Assets Required
1. Profile image: AixMarketing25-Speaker_story_Uros_Pesic.png
2. Background image: AI automation platforms (from Webflow CDN)
3. Brand logos (7 platforms for network diagram)
4. Lucide-react icons library

---

## Key Features to Implement
1. Smooth scroll navigation
2. Animated SVG network diagram with rotating elements
3. Glassmorphic cards with backdrop blur
4. Gradient text and backgrounds
5. Hover animations and transitions
6. Responsive mobile menu
7. Form validation and success states
8. Glowing orb background effects
9. Neural network pattern overlays
10. Staggered animation delays for card grids

---

## Performance Considerations
- Lazy load images
- Optimize SVG animations
- Use CSS transforms for animations (GPU acceleration)
- Minimize backdrop blur usage on mobile
- Optimize logo image sizes
- Use Vite's code splitting

---

## Accessibility
- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states with visible outlines
- Alt text for all images
- Sufficient color contrast ratios
- Smooth scroll with reduced motion support
