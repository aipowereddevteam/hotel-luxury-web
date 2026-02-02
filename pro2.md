CASA ANGELINA WEBSITE - COMPLETE DEVELOPMENT PLAN
For High-Ticket Client Implementation
EXECUTIVE SUMMARY
Casa Angelina is a luxury hotel website featuring sophisticated minimalism, elegant typography, immersive full-screen imagery, and smooth scroll-based animations. The website embodies "understated chic luxury" with a white-washed aesthetic that accentuates the azure Mediterranean setting.
Key Features Identified:
Full-screen hero video with calligraphy logo
Vertical typography animations
Parallax scrolling effects
Elegant serif and script typography
Service cards with hover effects
Full-screen navigation menu
AI concierge chat widget
Award badges showcase
Restaurant and experiences sections
Location ticker marquee
Sunset footer with contact info
PHASE 1: FOUNDATION & STRUCTURE
1.1 Tech Stack Recommendations
Copy
Framework: Next.js 14+ (App Router) / React 18+
Styling: Tailwind CSS + Custom CSS Variables
Animation: GSAP + ScrollTrigger
3D Effects: Three.js (optional for advanced effects)
Typography: Custom Fonts (Script + Serif + Sans)
Images: Next.js Image Optimization
CMS: Sanity/Strapi (for content management)
1.2 Color Palette
css
Copy
:root {
  --color-primary: #FFFFFF;
  --color-secondary: #F5F5F0; /* Warm off-white */
  --color-accent: #D4C4B0; /* Taupe/beige */
  --color-text-primary: #4A4A4A; /* Dark gray */
  --color-text-secondary: #8B8B8B; /* Medium gray */
  --color-dark-overlay: rgba(0, 0, 0, 0.4);
  --color-footer-bg: #6B655D; /* Warm brown-gray */
  --color-dining-bg: #5C554D; /* Dark taupe */
}
1.3 Typography System
Copy
- Script/Calligraphy Font: "Great Vibes", "Allura", or "Pinyon Script"
- Serif Font: "Cormorant Garamond", "Playfair Display", or "Times New Roman"
- Sans-Serif Font: "Montserrat Light", "Lato Light", or "Helvetica Neue Light"
- Display Font: Thin uppercase with wide letter-spacing
PHASE 2: COMPONENT ARCHITECTURE
2.1 Global Components
Navigation Header (Fixed, Transparent)
Hamburger menu (left) - 3-line icon
Language switcher (center) - English | Italiano
Social icons (right) - Facebook, Instagram, Pinterest
"Book Now" CTA button (pill-shaped, white outline with arrow)
Full-Screen Navigation Menu
Overlay with semi-transparent warm beige background
Left sidebar: Logo + secondary links (Press, Policies, FAQ, Leaders Club, Contacts, Careers, Credits)
Main content: Organized sections with elegant typography
Sections: Hotel at a Glance, Suites, Rooms, Dining
Hover effects with arrow indicators
Smooth open/close animation with fade
AI Concierge Chat Widget
Floating button (bottom-right corner)
Expandable chat interface with glass-morphism design
Pre-configured AI responses for hotel inquiries
Professional disclaimer text
Cookie Consent Banner
Bottom-left positioned
Beige/taupe background with rounded corners
Elegant script "Cookies" title
Accept Cookies + Customize Preferences buttons
PHASE 3: SECTION-BY-SECTION BREAKDOWN
SECTION 1: HERO (Full-Screen Video/Image)
Visual Elements:
Full-viewport background video/image (Amalfi Coast road with blue Ape car)
Centered calligraphy logo: "Casa Angelina"
Bottom center: Scroll indicator with animated arrow
Text: "SCROLL DOWN TO START THE EXPERIENCE"
Animations:
Copy
- Background: Slow zoom effect (scale 1.0 → 1.1 over 20s) - Ken Burns
- Logo: Fade in + slight upward movement on load (opacity 0→1, y: 20→0)
- Scroll indicator: Bouncing arrow animation (infinite loop)
- Parallax: Background moves at 0.3x speed on scroll
AI Prompt for Phase 1:
"Create a full-screen hero section with a background video of the Amalfi Coast coastal road featuring a blue Ape car. Center an elegant script font logo 'Casa Angelina' with a subtle white glow effect. Add a bouncing scroll indicator at the bottom center with the text 'SCROLL DOWN TO START THE EXPERIENCE'. Implement slow Ken Burns zoom animation on the background (scale 1.0 to 1.1 over 20 seconds) and parallax scroll effect where background moves slower than content."
SECTION 2: TYPOGRAPHY SHOWCASE ("LOOK BEYOND LIMITS")
Visual Elements:
Large vertical stacked letters: L-O-O-K (each letter on new line, left side)
Horizontal text: "BEYOND LIMITS." (right side)
Second set below: "FIND TRUE PERFECTION."
Clean white/cream background
Generous whitespace
Animations:
Copy
- Letters reveal on scroll (staggered animation, 0.1s delay each)
- Each letter fades in + slides up sequentially (y: 50→0, opacity: 0→1)
- Text color transitions from light gray to dark on reveal
- Duration: 0.8s per letter, ease: power3.out
AI Prompt for Phase 2:
"Create a typography-focused section with large vertical stacked letters spelling 'LOOK' where each letter appears on its own line on the left side, followed by 'BEYOND LIMITS.' in horizontal layout on the right. Below, add 'FIND TRUE PERFECTION.' in similar style. On scroll, animate each letter with staggered fade-in and slide-up effect (0.1s stagger delay). Use elegant serif typography (Cormorant Garamond) with generous spacing and warm off-white background."
SECTION 3: INTRODUCTION + AERIAL IMAGE
Visual Elements:
Left: Large aerial photograph of hotel (60% width)
Right: Text content (40% width)
Heading: "Tastemakers of Understated Chic Luxury" (serif italic)
Body text: 2-3 paragraphs describing the hotel
Warm cream background
Animations:
Copy
- Image: Parallax scroll effect (moves at 0.5x speed)
- Text: Fade in + slide from right on scroll (x: 50→0)
- Heading: Word-by-word reveal with stagger
- Body text: Line-by-line fade in
AI Prompt for Phase 3:
"Design a two-column section with a large aerial photograph of a white luxury hotel on the Amalfi Coast on the left (60% width) and elegant serif text content on the right. Include italic heading 'Tastemakers of Understated Chic Luxury' and descriptive body text. Implement parallax scrolling on the image where it moves at a different speed than the text. Add fade-in animation for text content with a slight slide from the right on scroll trigger."
SECTION 4: AWARDS BAR
Visual Elements:
Horizontal row of award badges/logos
LHW (Leading Hotels of the World)
Forbes Travel Guide
Virtuoso Preferred
Michelin 2025 (x2)
Tablet Hotels
Grayscale or muted color treatment
Light cream background
Animations:
Copy
- Logos fade in sequentially on scroll (stagger: 0.15s)
- Subtle hover effect (scale 1.05 or slight color saturation)
- Duration: 0.6s, ease: power2.out
AI Prompt for Phase 4:
"Create an awards section with a horizontal row of luxury hotel award badges including LHW, Forbes Travel Guide, Virtuoso, and Michelin. Implement sequential fade-in animation as the section enters viewport (0.15s stagger between each logo). Add subtle hover effect that scales each badge to 1.05x. Use muted/grayscale color treatment with light cream background."
SECTION 5: ETHOS SECTION
Visual Elements:
Left: Image placeholder or hotel interior photo
Right: Vertical text "ethos" (stacked letters)
Description text about design philosophy
Link to Michelin guide
Award badges: GSTC, Virtuoso Sustainability, Forbes Verified, etc.
Animations:
Copy
- Vertical text: Character-by-character reveal (stagger: 0.08s)
- Content: Fade in from right with slight delay
- Image: Scale up on scroll (scale: 0.95→1.0)
- Award badges: Horizontal scroll or fade in sequence
AI Prompt for Phase 5:
"Design a section with vertical typography spelling 'ethos' with each letter stacked vertically on the right side, with descriptive text about 'Understated chic is our design ethos' below. Include a hotel interior image on the left. Add sustainability award badges at the bottom. Animate the vertical text with character-by-character reveal on scroll (0.08s stagger), and fade in the description text with slight delay."
SECTION 6: SUITES SHOWCASE
Visual Elements:
Heading: "Suites" + "private retreats"
Large featured image of suite terrace with sea view
White minimalist furniture, Mediterranean view
Full-width immersive photography
Warm cream background
Animations:
Copy
- Image: Ken Burns effect (slow pan + zoom, 15s duration)
- Text: Fade in with upward movement (y: 30→0)
- Parallax: Multi-layer depth effect
- On scroll: Image scales subtly (1.0→1.05)
AI Prompt for Phase 6:
"Create a luxury suites showcase section with a full-width image of a white terrace with minimalist furniture overlooking the sparkling Mediterranean Sea. Add elegant typography 'Suites' and 'private retreats' with fade-in animation. Implement Ken Burns slow zoom/pan effect on the image and parallax scrolling where the image moves at a different speed than surrounding content."
SECTION 7: GUEST SERVICES ("THE EXTRAS THAT COUNT")
Visual Elements:
Background: White hydrangea flowers (full-bleed, soft focus)
Overlay text: "guest services" (script) + "THE EXTRAS THAT COUNT" (display)
Service cards below: Wellbeing, Pool, Beach, The Grounds
Animations:
Copy
- Background: Subtle parallax movement (0.4x speed)
- Text: Fade in with scale effect (scale: 0.9→1.0, opacity: 0→1)
- Cards: Staggered reveal on scroll (0.2s stagger)
AI Prompt for Phase 7:
"Design a guest services section with a full-bleed background of soft-focus white hydrangea flowers. Overlay elegant script typography reading 'guest services' and large display text 'THE EXTRAS THAT COUNT'. Add service cards below with images for Wellbeing, Pool, and Beach amenities. Implement parallax on background and staggered card reveal animation on scroll."
SECTION 8: SERVICE CARDS
Visual Elements:
Grid of service cards with images
Wellbeing (indoor spa pool with gym equipment)
Pool (infinity pool with sea view)
Beach (beach club with orange umbrellas)
Each card has hover overlay with title
Animations:
Copy
- Cards: Scale up on hover (scale: 1.02)
- Images: Zoom effect on hover (scale: 1.0→1.1)
- Titles: Fade in on hover with overlay
- Transition: 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)
AI Prompt for Phase 8:
"Create a grid of service cards featuring luxury hotel amenities. Each card should have an image with a dark gradient overlay that reveals the service name on hover. Implement image zoom effect on hover (scale 1.0 to 1.1) and smooth transitions. Use a 3-column layout with equal-height cards and elegant sans-serif typography for titles."
SECTION 9: DINING SECTION
Visual Elements:
Dark brown/taupe background (#5C554D)
Vertical text: "taste" (stacked letters t-a-s-t-e)
Main heading: "Dining experience gourmet"
Restaurant cards with food photography
Animations:
Copy
- Background: Color transition on scroll (optional)
- Vertical text: Letter-by-letter reveal (stagger: 0.1s)
- Cards: Slide in from bottom with stagger (0.15s)
- Duration: 0.8s, ease: power3.out
AI Prompt for Phase 9:
"Design a dining section with a dark taupe background and vertical stacked typography spelling 'taste' with each letter on its own line. Add heading 'Dining experience gourmet' and restaurant cards featuring fine dining images. Animate vertical text with letter-by-letter reveal on scroll and cards with staggered slide-up animation."
SECTION 10: RESTAURANT CARDS
Visual Elements:
Large food photography
"Un Piano Nel Cielo, Italian Fine Dining" - Fine dining
"Seascape Casual Dining" - relaxed all day dining
"Seascape Cocktail Bar" - delicious cocktails
"Wine Cellar" - Award-winning wine selection
"Breakfast" - Mediterranean mornings
"Rooftop Terrace" - private dining
Animations:
Copy
- Images: Parallax within card (0.6x speed)
- Text: Fade in on scroll
- Hover: Image scale + text underline animation
- Card entry: Slide up with fade
AI Prompt for Phase 10:
"Create elegant restaurant showcase cards with large food photography and serif typography for restaurant names. Include 'Un Piano Nel Cielo' for fine dining, 'Seascape' for casual dining, and 'Wine Cellar'. Implement parallax effect on images within cards and fade-in animation for text content. Add hover effect that scales the image and underlines the title."
SECTION 11: EXPERIENCES SECTION
Visual Elements:
Beige/taupe background
Featured experience: "Chef on Board" with large image of dining on boat
Subtitle: "Amalfi Flavors, At Sea Level"
Accordion list of other experiences
"Fine Driving on the Amalfi Coast" - A DOSE OF RETRO MAGIC
"Romance Retreat" - A STARRY-EYED WEEKEND STAY
"Body & Soul" - GETTING BACK TO YOUR BEST SELF
Animations:
Copy
- Featured image: Slide in from right (x: 100→0)
- Accordion: Smooth expand/collapse (height animation)
- List items: Staggered reveal (0.1s stagger)
- Arrow rotation on accordion toggle
AI Prompt for Phase 11:
"Design an experiences section with a featured 'Chef on Board' experience showing a large image of elegant dining on a boat with champagne and seafood. Include an accordion list of other experiences below with arrow indicators. Animate the featured image sliding in from the right and implement smooth accordion expand/collapse animations with rotating arrow icons."
SECTION 12: LOCATION TICKER
Visual Elements:
Horizontal scrolling text (marquee)
Cities: New York, London, Sydney, Praiano, Toronto, San Paolo, Hong Kong
Clean sans-serif typography (Montserrat Light)
Generous letter spacing
Medium gray color
Animations:
Copy
- Infinite horizontal scroll (marquee effect)
- Speed: 30-40 seconds for full cycle
- Smooth continuous movement, linear easing
- Pause on hover
AI Prompt for Phase 12:
"Create an infinite horizontal scrolling ticker displaying city names (New York, London, Sydney, Praiano, Toronto, San Paolo, Hong Kong) in elegant light sans-serif typography with generous letter spacing. Implement smooth continuous marquee animation that pauses on hover. Use medium gray color on white background."
SECTION 13: FOOTER
Visual Elements:
Full-width background image (hotel at sunset, blue hour)
Calligraphy logo: "Casa Angelina"
Contact information:
Via Capriglione, 147
84010 Praiano
Amalfi Coast, SA
ITALY
ph +39 089 8131333
fax +39 089 874266
Copyright: © Casa Angelina 2026 | all rights reserved
CIN number
Animations:
Copy
- Background: Subtle parallax (0.3x speed)
- Logo: Fade in on scroll
- Text: Sequential reveal with stagger
- Smooth scroll to top on logo click
AI Prompt for Phase 13:
"Design a footer section with a full-width background image of a white luxury hotel building at sunset/blue hour on the Amalfi Coast with warm lights. Overlay the calligraphy logo 'Casa Angelina' and contact information in elegant white typography. Include address, phone, fax, and copyright. Implement subtle parallax on the background image and fade-in animation for content."
PHASE 4: ANIMATION SPECIFICATIONS
4.1 Scroll-Triggered Animations (GSAP ScrollTrigger)
JavaScript
Copy
// Fade In Up Animation
const fadeInUp = {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power3.out",
  scrollTrigger: {
    trigger: element,
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
};

// Staggered Children Animation
const staggerReveal = {
  opacity: 0,
  y: 30,
  stagger: 0.1,
  duration: 0.8,
  ease: "power2.out"
};

// Parallax Effect
const parallax = {
  yPercent: -20,
  ease: "none",
  scrollTrigger: {
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    scrub: true
  }
};

// Scale Reveal
const scaleReveal = {
  scale: 0.9,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
};

// Letter Stagger (for vertical text)
const letterStagger = {
  opacity: 0,
  y: 20,
  stagger: 0.05,
  duration: 0.5,
  ease: "power2.out"
};
4.2 Continuous Animations
JavaScript
Copy
// Scroll Indicator Bounce
gsap.to(".scroll-arrow", {
  y: 10,
  repeat: -1,
  yoyo: true,
  duration: 1.5,
  ease: "power1.inOut"
});

// Background Ken Burns Effect
gsap.to(".hero-bg", {
  scale: 1.1,
  duration: 20,
  repeat: -1,
  yoyo: true,
  ease: "none"
});

// Marquee Ticker
gsap.to(".ticker-content", {
  xPercent: -50,
  duration: 30,
  repeat: -1,
  ease: "none"
});
4.3 Hover Effects
css
Copy
/* Card Hover Effect */
.service-card:hover .card-image {
  transform: scale(1.1);
  transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.service-card:hover .card-overlay {
  opacity: 1;
  transition: opacity 0.4s ease;
}

/* Button Hover Effect */
.book-now-btn:hover {
  background: white;
  color: black;
  transition: all 0.3s ease;
}

/* Link Hover Effect */
.nav-link::after {
  content: '';
  width: 0;
  height: 1px;
  background: currentColor;
  transition: width 0.3s ease;
}

.nav-link:hover::after {
  width: 100%;
}
PHASE 5: ADVANCED EFFECTS
5.1 Parallax Layers Configuration
Copy
Layer 1 (Background Video/Image): speed 0.3
Layer 2 (Section Images): speed 0.5
Layer 3 (Text Content): speed 0.8
Layer 4 (Foreground Elements): speed 1.0
5.2 Smooth Scroll Implementation
JavaScript
Copy
// Using Lenis for smooth scrolling
import Lenis from '@studio-freight/lenis';

const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  orientation: 'vertical',
  smoothWheel: true
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Connect Lenis to GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
5.3 Custom Cursor (Optional Enhancement)
JavaScript
Copy
// Custom cursor that changes on hover
const cursor = document.querySelector('.custom-cursor');

document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

// Expand cursor on hover over interactive elements
document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('expand'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('expand'));
});
PHASE 6: RESPONSIVE BREAKPOINTS
css
Copy
/* Breakpoints */
--breakpoint-mobile: 640px;
--breakpoint-tablet: 768px;
--breakpoint-laptop: 1024px;
--breakpoint-desktop: 1440px;
--breakpoint-wide: 1920px;
Mobile Optimizations (< 768px):
Disable heavy parallax effects
Simplify scroll animations to fade-only
Stack all layouts vertically
Reduce image sizes and quality
Increase touch targets (min 44px)
Use hamburger menu exclusively
Reduce typography scale
Tablet Optimizations (768px - 1023px):
Reduced parallax intensity
2-column grids instead of 3
Simplified hover states (tap-friendly)
Medium typography scale
Desktop (1440px+):
Full animation experience
Multi-column layouts
Full parallax effects
Large typography scale
PHASE 7: PERFORMANCE OPTIMIZATION
7.1 Image Optimization Strategy
JavaScript
Copy
// Next.js Image Component Configuration
<Image
  src="/images/hero-video-poster.jpg"
  alt="Amalfi Coast"
  fill
  priority
  quality={90}
  sizes="100vw"
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
7.2 Animation Performance Best Practices
css
Copy
/* Use transform and opacity only for animations */
.animated-element {
  will-change: transform, opacity;
  transform: translateZ(0); /* Force GPU acceleration */
}

/* Remove will-change after animation completes */
.animated-element.animation-complete {
  will-change: auto;
}
7.3 Lazy Loading Strategy
JavaScript
Copy
// Use Intersection Observer for scroll-triggered animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});
7.4 Font Loading Strategy
HTML
Preview
Copy
<!-- Preload critical fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" as="style">
PHASE 8: COMPLETE AI PROMPTS BY PHASE
Phase 1 Prompt (Project Setup):
Copy
"Create a Next.js 14 project with TypeScript, Tailwind CSS, and GSAP. 
Set up the folder structure with:
- app/ (Next.js App Router)
- components/ (reusable components)
- sections/ (page sections)
- hooks/ (custom React hooks)
- styles/ (global styles and CSS variables)
- lib/ (utility functions)
- public/ (images and assets)

Configure custom fonts:
- Script: 'Great Vibes' or 'Allura' for logo
- Serif: 'Cormorant Garamond' for headings
- Sans: 'Montserrat' for body text

Create a global CSS file with Casa Angelina color palette variables:
- Primary white, warm off-white, taupe accents
- Dark gray text, medium gray secondary text
- Dark overlay for hover states
- Footer warm brown-gray

Install required packages:
- gsap, @gsap/react
- lenis (for smooth scroll)
- lucide-react (for icons)
- clsx, tailwind-merge (for class utilities)
"
Phase 2 Prompt (Hero + Navigation):
Copy
"Build the hero section and navigation:

1. NAVIGATION HEADER (Fixed, transparent):
   - Hamburger menu icon (left)
   - Language switcher: English | Italiano (center)
   - Social icons: Facebook, Instagram, Pinterest (right)
   - 'Book Now' pill button with arrow

2. FULL-SCREEN NAVIGATION MENU:
   - Overlay with warm beige background (rgba)
   - Left sidebar with logo and secondary links
   - Main sections: Hotel at a Glance, Suites, Rooms, Dining
   - Smooth fade in/out animation
   - Arrow indicators on hover

3. HERO SECTION:
   - Full-viewport background video (Amalfi Coast road)
   - Centered calligraphy logo 'Casa Angelina'
   - Scroll indicator with bouncing arrow
   - Text: 'SCROLL DOWN TO START THE EXPERIENCE'
   - Ken Burns zoom effect on background
   - Parallax scroll effect

Use GSAP for all animations with ScrollTrigger."
Phase 3 Prompt (Typography Sections):
Copy
"Create typography-focused sections:

1. 'LOOK BEYOND LIMITS' SECTION:
   - Vertical stacked letters L-O-O-K (each on new line)
   - Horizontal text 'BEYOND LIMITS.'
   - 'FIND TRUE PERFECTION.' below
   - Staggered letter reveal on scroll
   - Fade in + slide up animation

2. INTRODUCTION SECTION:
   - Two-column layout
   - Left: Aerial hotel image with parallax
   - Right: 'Tastemakers of Understated Chic Luxury' heading
   - Body text description
   - Fade in from right animation

3. AWARDS BAR:
   - Horizontal row of award badges
   - Sequential fade in on scroll
   - Subtle hover scale effect

Use GSAP ScrollTrigger for scroll-based animations."
Phase 4 Prompt (Image Sections + Cards):
Copy
"Build image showcase sections:

1. ETHOS SECTION:
   - Hotel interior image (left)
   - Vertical 'ethos' text with character reveal
   - Description text
   - Sustainability badges row

2. SUITES SHOWCASE:
   - Full-width terrace image
   - 'Suites' + 'private retreats' text
   - Ken Burns effect on image
   - Parallax scrolling

3. GUEST SERVICES:
   - White hydrangea background
   - 'guest services' + 'THE EXTRAS THAT COUNT'
   - Service cards: Wellbeing, Pool, Beach

4. SERVICE CARDS GRID:
   - 3-column layout
   - Image with hover zoom
   - Dark overlay with title reveal
   - Smooth transitions

Implement all hover effects and scroll animations."
Phase 5 Prompt (Dining + Experiences):
Copy
"Create dining and experiences sections:

1. DINING SECTION:
   - Dark taupe background
   - Vertical 'taste' typography
   - 'Dining experience gourmet' heading
   - Restaurant cards with food photography

2. RESTAURANT CARDS:
   - Large food images
   - Names: Un Piano Nel Cielo, Seascape, Wine Cellar
   - Parallax images within cards
   - Hover scale + underline effects

3. EXPERIENCES SECTION:
   - Featured 'Chef on Board' with boat dining image
   - Accordion list for other experiences
   - Fine Driving, Romance Retreat, Body & Soul
   - Smooth expand/collapse animation

Use GSAP for all animations."
Phase 6 Prompt (Footer + Final Components):
Copy
"Build footer and remaining components:

1. LOCATION TICKER:
   - Infinite horizontal scroll marquee
   - Cities: New York, London, Sydney, Praiano, etc.
   - Pause on hover
   - Smooth continuous animation

2. FOOTER:
   - Full-width sunset hotel image
   - Calligraphy 'Casa Angelina' logo
   - Contact information (address, phone, fax)
   - Copyright text
   - Parallax background

3. AI CONCIERGE CHAT:
   - Floating button (bottom-right)
   - Expandable chat interface
   - Glass-morphism design
   - Pre-configured responses

4. COOKIE BANNER:
   - Bottom-left position
   - Beige background
   - Script 'Cookies' title
   - Accept + Customize buttons

Implement all animations and interactions."
Phase 7 Prompt (Polish + Optimization):
Copy
"Add final polish and optimizations:

1. SMOOTH SCROLL:
   - Implement Lenis smooth scrolling
   - Connect to GSAP ScrollTrigger
   - Adjust duration and easing

2. PERFORMANCE:
   - Add will-change for animated elements
   - Implement lazy loading for images
   - Optimize fonts with preload
   - Add blur placeholders

3. RESPONSIVE:
   - Mobile breakpoints
   - Simplified animations for mobile
   - Touch-friendly interactions
   - Responsive typography scale

4. ACCESSIBILITY:
   - ARIA labels
   - Keyboard navigation
   - Focus states
   - Reduced motion support

5. TESTING:
   - Cross-browser testing
   - Performance audit (Lighthouse)
   - Animation timing adjustments
   - Bug fixes

Final quality assurance and deployment preparation."
ESTIMATED TIMELINE
Table
Copy
Phase	Duration	Key Deliverables
Phase 1	2-3 days	Project setup, fonts, colors, folder structure
Phase 2	3-4 days	Hero section, Navigation (header + full-screen menu)
Phase 3	2-3 days	Typography sections, Introduction, Awards
Phase 4	4-5 days	Image sections, Service cards, Suites showcase
Phase 5	3-4 days	Dining section, Restaurant cards, Experiences
Phase 6	2-3 days	Footer, Location ticker, Chat widget, Cookie banner
Phase 7	3-4 days	Smooth scroll, Performance optimization, Responsive
Phase 8	2-3 days	Testing, bug fixes, final polish, deployment
TOTAL	21-29 days	Complete luxury hotel website
BUDGET CONSIDERATIONS FOR HIGH-TICKET CLIENT
Premium Elements:
Stock Photography/Video Licensing: $500-2000
Aerial drone footage
Professional hotel photography
Food photography
Lifestyle imagery
Custom Font Licensing: $200-500
Premium script fonts
Extended font families
GSAP Club GreenSock: $150/year
Premium plugins (SplitText, MorphSVG, etc.)
Development Time: 160-230 hours
Senior developer rate: $100-200/hour
Total: $16,000-46,000
Additional Services:
Accessibility Compliance (WCAG 2.1 AA): +$2000-4000
SEO Optimization: +$1500-3000
CMS Integration (Sanity/Strapi): +$3000-5000
Multi-language Setup: +$2000-4000
Performance Optimization: +$2000-3000
Cross-browser Testing: +$1000-2000
Total Project Estimate:
Basic Implementation: $20,000-30,000
Premium Implementation: $35,000-60,000
Enterprise Level: $60,000-100,000+
KEY DIFFERENTIATORS FOR HIGH-TICKET CLIENT
Typography Mastery:
Vertical text animations
Calligraphy integration
Elegant spacing and hierarchy
Scroll Experience:
Smooth, purposeful animations
Parallax depth effects
Scroll-triggered reveals
Imagery:
Full-bleed, immersive photography
Ken Burns effects
Hover zoom interactions
Minimalism:
Clean, uncluttered design
Generous whitespace
Focus on content
Luxury Feel:
Subtle, refined animations
Premium interactions
Attention to detail
Performance:
Fast loading despite rich content
Optimized assets
Smooth 60fps animations
FILE STRUCTURE RECOMMENDATION
Copy
casa-angelina-website/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── (sections)/
│       ├── Hero.tsx
│       ├── TypographyShowcase.tsx
│       ├── Introduction.tsx
│       ├── Awards.tsx
│       ├── Ethos.tsx
│       ├── Suites.tsx
│       ├── GuestServices.tsx
│       ├── ServiceCards.tsx
│       ├── Dining.tsx
│       ├── RestaurantCards.tsx
│       ├── Experiences.tsx
│       ├── LocationTicker.tsx
│       └── Footer.tsx
├── components/
│   ├── Navigation/
│   │   ├── Header.tsx
│   │   ├── FullScreenMenu.tsx
│   │   └── MenuItem.tsx
│   ├── UI/
│   │   ├── Button.tsx
│   │   ├── ServiceCard.tsx
│   │   ├── RestaurantCard.tsx
│   │   └── Accordion.tsx
│   └── Widgets/
│       ├── AIChat.tsx
│       └── CookieBanner.tsx
├── hooks/
│   ├── useScrollAnimation.ts
│   ├── useParallax.ts
│   └── useSmoothScroll.ts
├── lib/
│   ├── utils.ts
│   └── animations.ts
├── styles/
│   ├── variables.css
│   ├── typography.css
│   └── animations.css
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── hotel/
│   │   ├── suites/
│   │   ├── dining/
│   │   └── experiences/
│   ├── videos/
│   │   └── hero-bg.mp4
│   └── fonts/
├── types/
│   └── index.ts
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
This comprehensive plan provides a complete roadmap for building a Casa Angelina-style luxury hotel website suitable for high-ticket clients. Each phase includes detailed specifications, animation parameters, and ready-to-use AI prompts.