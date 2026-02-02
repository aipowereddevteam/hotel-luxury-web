
# Creating a comprehensive plan document for Casa Angelina website analysis

plan_content = """
# CASA ANGELINA WEBSITE - COMPLETE DEVELOPMENT PLAN
## For High-Ticket Client Implementation

---

## EXECUTIVE SUMMARY

Casa Angelina is a luxury hotel website featuring sophisticated minimalism, elegant typography, immersive full-screen imagery, and smooth scroll-based animations. The website embodies "understated chic luxury" with a white-washed aesthetic that accentuates the azure Mediterranean setting.

---

## PHASE 1: FOUNDATION & STRUCTURE

### 1.1 Tech Stack Recommendations
```
Framework: Next.js 14+ (App Router) / React 18+
Styling: Tailwind CSS + Custom CSS Variables
Animation: GSAP + ScrollTrigger
3D Effects: Three.js (optional for advanced effects)
Typography: Custom Fonts (Script + Serif + Sans)
Images: Next.js Image Optimization
CMS: Sanity/Strapi (for content management)
```

### 1.2 Color Palette
```css
:root {
  --color-primary: #FFFFFF;
  --color-secondary: #F5F5F0; /* Warm off-white */
  --color-accent: #D4C4B0; /* Taupe/beige */
  --color-text-primary: #4A4A4A; /* Dark gray */
  --color-text-secondary: #8B8B8B; /* Medium gray */
  --color-dark-overlay: rgba(0, 0, 0, 0.4);
  --color-footer-bg: #6B655D; /* Warm brown-gray */
}
```

### 1.3 Typography System
```
- Script/Calligraphy Font: "Great Vibes" or "Allura" or custom
- Serif Font: "Cormorant Garamond" or "Playfair Display"
- Sans-Serif Font: "Montserrat" or "Lato" (light weights)
- Display Font: Thin uppercase tracking for headers
```

---

## PHASE 2: COMPONENT ARCHITECTURE

### 2.1 Global Components

#### Navigation Header (Fixed)
- Hamburger menu (left) - 3-line icon
- Language switcher (center) - English | Italiano
- Social icons (right) - Facebook, Instagram, Pinterest
- "Book Now" CTA button (pill-shaped, white outline)

#### Full-Screen Navigation Menu
- Overlay with semi-transparent beige background
- Left sidebar: Logo + secondary links (Press, Policies, FAQ, etc.)
- Main content: Organized sections with elegant typography
- Hover effects with arrow indicators
- Smooth open/close animation

#### AI Concierge Chat Widget
- Floating button (bottom-right)
- Expandable chat interface
- Glass-morphism design
- Pre-configured AI responses

#### Cookie Consent Banner
- Bottom-left positioned
- Beige/taupe background
- Elegant script "Cookies" title
- Accept + Customize buttons

---

## PHASE 3: SECTION-BY-SECTION BREAKDOWN

### SECTION 1: HERO (Full-Screen Video/Image)

#### Visual Elements:
- Full-viewport background video/image (Amalfi Coast road with Ape car)
- Centered calligraphy logo: "Casa Angelina"
- Bottom center: Scroll indicator with animated arrow
- Text: "SCROLL DOWN TO START THE EXPERIENCE"

#### Animations:
```
- Background: Slow zoom effect (scale 1.0 → 1.1 over 20s)
- Logo: Fade in + slight upward movement on load
- Scroll indicator: Bouncing arrow animation (infinite)
- Parallax: Background moves slower than content on scroll
```

#### AI Prompt:
"Create a full-screen hero section with a background video of the Amalfi Coast coastal road. Center an elegant script font logo 'Casa Angelina' with a subtle glow effect. Add a bouncing scroll indicator at the bottom with the text 'SCROLL DOWN TO START THE EXPERIENCE'. Implement slow zoom animation on the background and parallax scroll effect."

---

### SECTION 2: TYPOGRAPHY SHOWCASE ("LOOK BEYOND LIMITS")

#### Visual Elements:
- Large vertical stacked letters: L-O-O-K (each letter on new line)
- Horizontal text: "BEYOND LIMITS."
- Second set: "FIND TRUE PERFECTION."
- Clean white background

#### Animations:
```
- Letters reveal on scroll (staggered animation)
- Each letter fades in + slides up sequentially
- Text color transitions from light gray to dark
```

#### AI Prompt:
"Create a typography section with large vertical stacked letters spelling 'LOOK' where each letter appears on its own line, followed by 'BEYOND LIMITS.' in horizontal layout. On scroll, animate each letter with staggered fade-in and slide-up effect. Use elegant serif typography with generous spacing."

---

### SECTION 3: INTRODUCTION + AERIAL IMAGE

#### Visual Elements:
- Left: Large aerial photograph of hotel (partial width)
- Right: Text content
- Heading: "Tastemakers of Understated Chic Luxury" (serif italic)
- Body text: Description paragraph

#### Animations:
```
- Image: Parallax scroll effect (moves slower)
- Text: Fade in + slide from right on scroll
- Heading: Letter-by-letter or word-by-word reveal
```

#### AI Prompt:
"Design a two-column section with a large aerial photograph of a white hotel on the left and elegant serif text content on the right. Implement parallax scrolling on the image where it moves at a different speed than the text. Add fade-in animation for text content with a slight slide from the right."

---

### SECTION 4: AWARDS BAR

#### Visual Elements:
- Horizontal row of award badges/logos
- LHW, Forbes Travel Guide, Virtuoso, Michelin 2025, etc.
- Grayscale or muted color treatment

#### Animations:
```
- Logos fade in sequentially on scroll
- Subtle hover effect (slight scale or color change)
```

#### AI Prompt:
"Create an awards section with a horizontal row of luxury hotel award badges. Implement sequential fade-in animation as the section enters viewport. Add subtle hover effect that slightly scales each badge."

---

### SECTION 5: ETHOS SECTION

#### Visual Elements:
- Left: Image placeholder (beige block)
- Right: Vertical text "ethos" + description
- Link to Michelin guide

#### Animations:
```
- Vertical text: Character-by-character reveal
- Content: Fade in from right
- Image: Scale up on scroll
```

#### AI Prompt:
"Design a section with vertical typography spelling 'ethos' on the right side with descriptive text below. Include a placeholder image area on the left. Animate the vertical text with character-by-character reveal on scroll, and fade in the description text."

---

### SECTION 6: SUITES SHOWCASE

#### Visual Elements:
- Heading: "Suites" + "private retreats"
- Large featured image of suite terrace with sea view
- Full-width immersive photography

#### Animations:
```
- Image: Ken Burns effect (slow pan + zoom)
- Text: Fade in with upward movement
- Parallax: Multi-layer depth effect
```

#### AI Prompt:
"Create a luxury suites showcase section with a full-width image of a white terrace overlooking the Mediterranean Sea. Add elegant typography 'Suites' and 'private retreats' with fade-in animation. Implement Ken Burns slow zoom/pan effect on the image and parallax scrolling."

---

### SECTION 7: GUEST SERVICES ("THE EXTRAS THAT COUNT")

#### Visual Elements:
- Background: White hydrangea flowers (full-bleed)
- Overlay text: "guest services" + "THE EXTRAS THAT COUNT"
- Service cards below (Wellbeing, Pool, Beach, etc.)

#### Animations:
```
- Background: Subtle parallax movement
- Text: Fade in with scale effect
- Cards: Staggered reveal on scroll
```

#### AI Prompt:
"Design a guest services section with a full-bleed background of white hydrangea flowers. Overlay elegant typography reading 'guest services' and 'THE EXTRAS THAT COUNT'. Add service cards below with images for Wellbeing, Pool, and Beach. Implement parallax on background and staggered card reveal animation."

---

### SECTION 8: SERVICE CARDS

#### Visual Elements:
- Grid of service cards with images
- Wellbeing (spa/pool image)
- Pool (infinity pool image)
- Beach (beach club image)
- Each with hover overlay and title

#### Animations:
```
- Cards: Scale up on hover
- Images: Zoom effect on hover
- Titles: Fade in on hover
- Cursor: Custom cursor effect
```

#### AI Prompt:
"Create a grid of service cards featuring luxury hotel amenities. Each card should have an image with a dark overlay that reveals the service name on hover. Implement image zoom effect on hover and smooth transitions. Use a 3-column layout with equal-height cards."

---

### SECTION 9: DINING SECTION

#### Visual Elements:
- Dark brown/taupe background
- Vertical text: "taste" (stacked letters)
- Main heading: "Dining experience gourmet"
- Restaurant cards with food photography

#### Animations:
```
- Background: Color transition on scroll
- Vertical text: Letter-by-letter reveal
- Cards: Slide in from bottom with stagger
```

#### AI Prompt:
"Design a dining section with a dark taupe background and vertical stacked typography spelling 'taste'. Add heading 'Dining experience gourmet' and restaurant cards featuring fine dining images. Animate vertical text with letter reveal and cards with staggered slide-up animation."

---

### SECTION 10: RESTAURANT CARDS

#### Visual Elements:
- Large food photography
- Restaurant name + description
- "Un Piano Nel Cielo" - Fine dining
- "Seascape" - Casual dining
- "Wine Cellar" - Award-winning selection

#### Animations:
```
- Images: Parallax within card
- Text: Fade in on scroll
- Hover: Image scale + text underline
```

#### AI Prompt:
"Create elegant restaurant showcase cards with large food photography and serif typography for restaurant names. Implement parallax effect on images within cards and fade-in animation for text content. Add hover effect that scales the image and underlines the title."

---

### SECTION 11: EXPERIENCES SECTION

#### Visual Elements:
- Beige/taupe background
- Featured experience: "Chef on Board" with large image
- Accordion list of other experiences
- "Fine Driving", "Romance Retreat", "Body & Soul"

#### Animations:
```
- Featured image: Slide in from right
- Accordion: Smooth expand/collapse
- List items: Staggered reveal
```

#### AI Prompt:
"Design an experiences section with a featured 'Chef on Board' experience showing a large image of dining on a boat. Include an accordion list of other experiences below. Animate the featured image sliding in from the right and implement smooth accordion expand/collapse animations."

---

### SECTION 12: LOCATION TICKER

#### Visual Elements:
- Horizontal scrolling text
- Cities: New York, London, Sydney, Praiano, Toronto, San Paolo, Hong Kong
- Clean sans-serif typography

#### Animations:
```
- Infinite horizontal scroll (marquee effect)
- Smooth continuous movement
- Pause on hover
```

#### AI Prompt:
"Create an infinite horizontal scrolling ticker displaying city names in elegant sans-serif typography. Implement smooth continuous marquee animation that pauses on hover. Use generous letter spacing and medium gray color."

---

### SECTION 13: FOOTER

#### Visual Elements:
- Full-width background image (hotel at sunset)
- Calligraphy logo: "Casa Angelina"
- Contact information (address, phone, fax)
- Copyright text

#### Animations:
```
- Background: Subtle parallax
- Logo: Fade in on scroll
- Text: Sequential reveal
```

#### AI Prompt:
"Design a footer section with a full-width background image of a white hotel building at sunset on the Amalfi Coast. Overlay the calligraphy logo 'Casa Angelina' and contact information in elegant white typography. Implement subtle parallax on the background image."

---

## PHASE 4: ANIMATION SPECIFICATIONS

### 4.1 Scroll-Triggered Animations (GSAP ScrollTrigger)

```javascript
// Fade In Up
const fadeInUp = {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power3.out"
};

// Staggered Children
const staggerReveal = {
  opacity: 0,
  y: 30,
  stagger: 0.1,
  duration: 0.8
};

// Parallax
const parallax = {
  yPercent: -20,
  ease: "none"
};

// Scale Reveal
const scaleReveal = {
  scale: 0.9,
  opacity: 0,
  duration: 1.2
};

// Letter Stagger (for vertical text)
const letterStagger = {
  opacity: 0,
  y: 20,
  stagger: 0.05,
  duration: 0.5
};
```

### 4.2 Continuous Animations

```javascript
// Scroll Indicator Bounce
gsap.to(".scroll-arrow", {
  y: 10,
  repeat: -1,
  yoyo: true,
  duration: 1.5,
  ease: "power1.inOut"
});

// Background Ken Burns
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
```

### 4.3 Hover Effects

```css
/* Card Hover */
.service-card:hover .card-image {
  transform: scale(1.05);
  transition: transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

/* Button Hover */
.book-now-btn:hover {
  background: white;
  color: black;
  transition: all 0.3s ease;
}

/* Link Hover */
.nav-link:hover::after {
  width: 100%;
  transition: width 0.3s ease;
}
```

---

## PHASE 5: ADVANCED EFFECTS

### 5.1 Parallax Layers
```
Layer 1 (Background): speed 0.3
Layer 2 (Images): speed 0.5
Layer 3 (Text): speed 0.8
Layer 4 (Foreground): speed 1.0
```

### 5.2 Smooth Scroll
```javascript
// Lenis or GSAP ScrollSmoother
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smooth: true
});
```

### 5.3 Custom Cursor (Optional)
```javascript
// Custom cursor that changes on hover
const cursor = {
  default: 'circle',
  hover: 'expand',
  text: 'line'
};
```

---

## PHASE 6: RESPONSIVE BREAKPOINTS

```
Desktop: 1440px+ (full experience)
Laptop: 1024px - 1439px (reduced parallax)
Tablet: 768px - 1023px (simplified animations)
Mobile: < 768px (essential animations only)
```

### Mobile Optimizations:
- Disable heavy parallax
- Simplify scroll animations
- Stack layouts vertically
- Reduce image sizes
- Touch-friendly interactions

---

## PHASE 7: PERFORMANCE OPTIMIZATION

### 7.1 Image Optimization
- WebP format with fallbacks
- Lazy loading for below-fold images
- Responsive image sizes
- Blur placeholder technique

### 7.2 Animation Performance
- Use `transform` and `opacity` only
- Add `will-change` for animated elements
- Use CSS animations where possible
- Throttle scroll events

### 7.3 Loading Strategy
- Preload critical fonts
- Defer non-critical JavaScript
- Use Intersection Observer for animations
- Implement skeleton screens

---

## PHASE 8: AI PROMPTS BY PHASE

### Phase 1 Prompt (Setup):
"Create a Next.js 14 project with TypeScript, Tailwind CSS, and GSAP. Set up the folder structure with components, sections, hooks, and styles directories. Configure custom fonts (script, serif, sans-serif) and create a global CSS file with the Casa Angelina color palette variables."

### Phase 2 Prompt (Hero):
"Build a full-screen hero section with a video background of the Amalfi Coast. Add a centered calligraphy logo 'Casa Angelina' with fade-in animation. Include a bouncing scroll indicator at the bottom. Implement GSAP ScrollTrigger for parallax effects and slow zoom on the background video."

### Phase 3 Prompt (Typography Sections):
"Create typography-focused sections with vertical stacked letters that reveal on scroll. Use GSAP to animate each letter with staggered timing. Implement scroll-triggered text reveals with fade-in and slide-up effects."

### Phase 4 Prompt (Image Sections):
"Build image showcase sections with parallax scrolling effects. Create components for the aerial hotel view, suite terrace, and service cards. Implement hover effects with image zoom and overlay text reveals."

### Phase 5 Prompt (Dining & Experiences):
"Create the dining section with dark taupe background and vertical 'taste' typography. Build restaurant cards with parallax images. Implement an experiences accordion with smooth expand/collapse animations."

### Phase 6 Prompt (Footer & Navigation):
"Build the full-screen navigation menu with elegant typography and smooth open/close animations. Create the footer with sunset background image, calligraphy logo, and contact information. Add the AI concierge chat widget."

### Phase 7 Prompt (Polish):
"Add smooth scroll behavior with Lenis, custom cursor effects, and fine-tune all animations. Implement performance optimizations including lazy loading and will-change properties. Add responsive breakpoints and mobile optimizations."

---

## ESTIMATED TIMELINE

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| Phase 1 | 2-3 days | Project setup, fonts, colors |
| Phase 2 | 3-4 days | Hero, Navigation |
| Phase 3 | 2-3 days | Typography sections |
| Phase 4 | 4-5 days | Image sections, cards |
| Phase 5 | 3-4 days | Dining, Experiences |
| Phase 6 | 2-3 days | Footer, Navigation menu |
| Phase 7 | 3-4 days | Animations, polish |
| Phase 8 | 2-3 days | Testing, optimization |
| **Total** | **21-29 days** | Full website |

---

## BUDGET CONSIDERATIONS

### For High-Ticket Client:
- Premium stock photography/video licensing
- Custom font licensing
- GSAP Club GreenSock (for premium plugins)
- Performance optimization
- Accessibility compliance (WCAG 2.1 AA)
- Cross-browser testing
- Mobile optimization
- SEO optimization
- CMS integration

---

## KEY DIFFERENTIATORS

1. **Typography Mastery**: Vertical text, calligraphy, elegant spacing
2. **Scroll Experience**: Smooth, purposeful animations
3. **Imagery**: Full-bleed, immersive photography
4. **Minimalism**: Clean, uncluttered design
5. **Luxury Feel**: Subtle animations, premium interactions
6. **Performance**: Fast loading despite rich content

---

*This plan provides a complete roadmap for building a Casa Angelina-style luxury hotel website suitable for high-ticket clients.*
"""

print(plan_content)




# CASA ANGELINA WEBSITE - COMPLETE DEVELOPMENT PLAN
## For High-Ticket Client Implementation

---

## EXECUTIVE SUMMARY

Casa Angelina is a luxury hotel website featuring sophisticated minimalism, elegant typography, immersive full-screen imagery, and smooth scroll-based animations. The website embodies "understated chic luxury" with a white-washed aesthetic that accentuates the azure Mediterranean setting.

---

## PHASE 1: FOUNDATION & STRUCTURE

### 1.1 Tech Stack Recommendations
```
Framework: Next.js 14+ (App Router) / React 18+
Styling: Tailwind CSS + Custom CSS Variables
Animation: GSAP + ScrollTrigger
3D Effects: Three.js (optional for advanced effects)
Typography: Custom Fonts (Script + Serif + Sans)
Images: Next.js Image Optimization
CMS: Sanity/Strapi (for content management)
```

### 1.2 Color Palette
```css
:root {
  --color-primary: #FFFFFF;
  --color-secondary: #F5F5F0; /* Warm off-white */
  --color-accent: #D4C4B0; /* Taupe/beige */
  --color-text-primary: #4A4A4A; /* Dark gray */
  --color-text-secondary: #8B8B8B; /* Medium gray */
  --color-dark-overlay: rgba(0, 0, 0, 0.4);
  --color-footer-bg: #6B655D; /* Warm brown-gray */
}
```

### 1.3 Typography System
```
- Script/Calligraphy Font: "Great Vibes" or "Allura" or custom
- Serif Font: "Cormorant Garamond" or "Playfair Display"
- Sans-Serif Font: "Montserrat" or "Lato" (light weights)
- Display Font: Thin uppercase tracking for headers
```

---

## PHASE 2: COMPONENT ARCHITECTURE

### 2.1 Global Components

#### Navigation Header (Fixed)
- Hamburger menu (left) - 3-line icon
- Language switcher (center) - English | Italiano
- Social icons (right) - Facebook, Instagram, Pinterest
- "Book Now" CTA button (pill-shaped, white outline)

#### Full-Screen Navigation Menu
- Overlay with semi-transparent beige background
- Left sidebar: Logo + secondary links (Press, Policies, FAQ, etc.)
- Main content: Organized sections with elegant typography
- Hover effects with arrow indicators
- Smooth open/close animation

#### AI Concierge Chat Widget
- Floating button (bottom-right)
- Expandable chat interface
- Glass-morphism design
- Pre-configured AI responses

#### Cookie Consent Banner
- Bottom-left positioned
- Beige/taupe background
- Elegant script "Cookies" title
- Accept + Customize buttons

---

## PHASE 3: SECTION-BY-SECTION BREAKDOWN

### SECTION 1: HERO (Full-Screen Video/Image)

#### Visual Elements:
- Full-viewport background video/image (Amalfi Coast road with Ape car)
- Centered calligraphy logo: "Casa Angelina"
- Bottom center: Scroll indicator with animated arrow
- Text: "SCROLL DOWN TO START THE EXPERIENCE"

#### Animations:
```
- Background: Slow zoom effect (scale 1.0 → 1.1 over 20s)
- Logo: Fade in + slight upward movement on load
- Scroll indicator: Bouncing arrow animation (infinite)
- Parallax: Background moves slower than content on scroll
```

#### AI Prompt:
"Create a full-screen hero section with a background video of the Amalfi Coast coastal road. Center an elegant script font logo 'Casa Angelina' with a subtle glow effect. Add a bouncing scroll indicator at the bottom with the text 'SCROLL DOWN TO START THE EXPERIENCE'. Implement slow zoom animation on the background and parallax scroll effect."

---

### SECTION 2: TYPOGRAPHY SHOWCASE ("LOOK BEYOND LIMITS")

#### Visual Elements:
- Large vertical stacked letters: L-O-O-K (each letter on new line)
- Horizontal text: "BEYOND LIMITS."
- Second set: "FIND TRUE PERFECTION."
- Clean white background

#### Animations:
```
- Letters reveal on scroll (staggered animation)
- Each letter fades in + slides up sequentially
- Text color transitions from light gray to dark
```

#### AI Prompt:
"Create a typography section with large vertical stacked letters spelling 'LOOK' where each letter appears on its own line, followed by 'BEYOND LIMITS.' in horizontal layout. On scroll, animate each letter with staggered fade-in and slide-up effect. Use elegant serif typography with generous spacing."

---

### SECTION 3: INTRODUCTION + AERIAL IMAGE

#### Visual Elements:
- Left: Large aerial photograph of hotel (partial width)
- Right: Text content
- Heading: "Tastemakers of Understated Chic Luxury" (serif italic)
- Body text: Description paragraph

#### Animations:
```
- Image: Parallax scroll effect (moves slower)
- Text: Fade in + slide from right on scroll
- Heading: Letter-by-letter or word-by-word reveal
```

#### AI Prompt:
"Design a two-column section with a large aerial photograph of a white hotel on the left and elegant serif text content on the right. Implement parallax scrolling on the image where it moves at a different speed than the text. Add fade-in animation for text content with a slight slide from the right."

---

### SECTION 4: AWARDS BAR

#### Visual Elements:
- Horizontal row of award badges/logos
- LHW, Forbes Travel Guide, Virtuoso, Michelin 2025, etc.
- Grayscale or muted color treatment

#### Animations:
```
- Logos fade in sequentially on scroll
- Subtle hover effect (slight scale or color change)
```

#### AI Prompt:
"Create an awards section with a horizontal row of luxury hotel award badges. Implement sequential fade-in animation as the section enters viewport. Add subtle hover effect that slightly scales each badge."

---

### SECTION 5: ETHOS SECTION

#### Visual Elements:
- Left: Image placeholder (beige block)
- Right: Vertical text "ethos" + description
- Link to Michelin guide

#### Animations:
```
- Vertical text: Character-by-character reveal
- Content: Fade in from right
- Image: Scale up on scroll
```

#### AI Prompt:
"Design a section with vertical typography spelling 'ethos' on the right side with descriptive text below. Include a placeholder image area on the left. Animate the vertical text with character-by-character reveal on scroll, and fade in the description text."

---

### SECTION 6: SUITES SHOWCASE

#### Visual Elements:
- Heading: "Suites" + "private retreats"
- Large featured image of suite terrace with sea view
- Full-width immersive photography

#### Animations:
```
- Image: Ken Burns effect (slow pan + zoom)
- Text: Fade in with upward movement
- Parallax: Multi-layer depth effect
```

#### AI Prompt:
"Create a luxury suites showcase section with a full-width image of a white terrace overlooking the Mediterranean Sea. Add elegant typography 'Suites' and 'private retreats' with fade-in animation. Implement Ken Burns slow zoom/pan effect on the image and parallax scrolling."

---

### SECTION 7: GUEST SERVICES ("THE EXTRAS THAT COUNT")

#### Visual Elements:
- Background: White hydrangea flowers (full-bleed)
- Overlay text: "guest services" + "THE EXTRAS THAT COUNT"
- Service cards below (Wellbeing, Pool, Beach, etc.)

#### Animations:
```
- Background: Subtle parallax movement
- Text: Fade in with scale effect
- Cards: Staggered reveal on scroll
```

#### AI Prompt:
"Design a guest services section with a full-bleed background of white hydrangea flowers. Overlay elegant typography reading 'guest services' and 'THE EXTRAS THAT COUNT'. Add service cards below with images for Wellbeing, Pool, and Beach. Implement parallax on background and staggered card reveal animation."

---

### SECTION 8: SERVICE CARDS

#### Visual Elements:
- Grid of service cards with images
- Wellbeing (spa/pool image)
- Pool (infinity pool image)
- Beach (beach club image)
- Each with hover overlay and title

#### Animations:
```
- Cards: Scale up on hover
- Images: Zoom effect on hover
- Titles: Fade in on hover
- Cursor: Custom cursor effect
```

#### AI Prompt:
"Create a grid of service cards featuring luxury hotel amenities. Each card should have an image with a dark overlay that reveals the service name on hover. Implement image zoom effect on hover and smooth transitions. Use a 3-column layout with equal-height cards."

---

### SECTION 9: DINING SECTION

#### Visual Elements:
- Dark brown/taupe background
- Vertical text: "taste" (stacked letters)
- Main heading: "Dining experience gourmet"
- Restaurant cards with food photography

#### Animations:
```
- Background: Color transition on scroll
- Vertical text: Letter-by-letter reveal
- Cards: Slide in from bottom with stagger
```

#### AI Prompt:
"Design a dining section with a dark taupe background and vertical stacked typography spelling 'taste'. Add heading 'Dining experience gourmet' and restaurant cards featuring fine dining images. Animate vertical text with letter reveal and cards with staggered slide-up animation."

---

### SECTION 10: RESTAURANT CARDS

#### Visual Elements:
- Large food photography
- Restaurant name + description
- "Un Piano Nel Cielo" - Fine dining
- "Seascape" - Casual dining
- "Wine Cellar" - Award-winning selection

#### Animations:
```
- Images: Parallax within card
- Text: Fade in on scroll
- Hover: Image scale + text underline
```

#### AI Prompt:
"Create elegant restaurant showcase cards with large food photography and serif typography for restaurant names. Implement parallax effect on images within cards and fade-in animation for text content. Add hover effect that scales the image and underlines the title."

---

### SECTION 11: EXPERIENCES SECTION

#### Visual Elements:
- Beige/taupe background
- Featured experience: "Chef on Board" with large image
- Accordion list of other experiences
- "Fine Driving", "Romance Retreat", "Body & Soul"

#### Animations:
```
- Featured image: Slide in from right
- Accordion: Smooth expand/collapse
- List items: Staggered reveal
```

#### AI Prompt:
"Design an experiences section with a featured 'Chef on Board' experience showing a large image of dining on a boat. Include an accordion list of other experiences below. Animate the featured image sliding in from the right and implement smooth accordion expand/collapse animations."

---

### SECTION 12: LOCATION TICKER

#### Visual Elements:
- Horizontal scrolling text
- Cities: New York, London, Sydney, Praiano, Toronto, San Paolo, Hong Kong
- Clean sans-serif typography

#### Animations:
```
- In<response clipped><NOTE>Result is longer than **10000 characters**, will be **truncated**.</NOTE>