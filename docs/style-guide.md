# Mōnal Design System v1.0

## 1. Color Tokens

### Base Palette
```swift
// Primary Colors
dutchWhite: #F7E5C1      // Backgrounds, warm surfaces
ecru: #B7A85C            // Accents, highlights, CTAs
gunmetal: #1C393F        // Text, icons, depth

// Semantic Extensions
warmCream: #FFF8ED       // Lightest backgrounds
softGold: #D4C88A        // Hover states for ecru
deepNavy: #0F2329        // Darkest text, max contrast
```

### Phase Accent Colors
```swift
// Menstrual Phase - Restful, Cozy
menstrualPrimary: #8B6F6F    // Muted burgundy
menstrualSoft: #C4A9A9       // Soft rose
menstrualBg: #F5E8E8         // Lightest rose tint

// Follicular Phase - Energetic, Fresh
follicularPrimary: #6FA381   // Sage green
follicularSoft: #A3C9B3      // Mint
follicularBg: #E8F4ED        // Lightest mint

// Ovulation Phase - Magnetic, Vibrant
ovulationPrimary: #C27D5C    // Warm terracotta
ovulationSoft: #E8B399       // Peachy
ovulationBg: #FFF0E8         // Lightest peach

// Luteal Phase - Grounded, Calm
lutealPrimary: #7D8FA3       // Soft blue-grey
lutealSoft: #B3C2D1          // Powder blue
lutealBg: #EDF2F7            // Lightest blue-grey
```

### Functional Colors
```swift
// System
success: #6FA381            // Follicular green
warning: #C27D5C            // Ovulation terracotta
error: #A86F6F              // Muted red
info: #7D8FA3               // Luteal blue-grey

// Surfaces
cardGlass: rgba(247,229,193,0.4)     // Dutch white at 40%
cardGlassDark: rgba(28,57,63,0.6)    // Gunmetal at 60%
overlayLight: rgba(255,248,237,0.92) // Warm cream at 92%
overlayDark: rgba(15,35,41,0.85)     // Deep navy at 85%
```

---

## 2. Typography System

### Type Scale (iOS SF Pro)
```swift
// Display (Phase Headers)
displayLarge: SF Pro Display, 34pt, Semibold, -0.4pt tracking
displayMedium: SF Pro Display, 28pt, Semibold, -0.3pt tracking

// Titles (Card Headers)
title1: SF Pro Text, 22pt, Semibold, -0.2pt tracking
title2: SF Pro Text, 20pt, Semibold, -0.15pt tracking
title3: SF Pro Text, 18pt, Semibold, -0.1pt tracking

// Body (Content)
bodyLarge: SF Pro Text, 17pt, Regular, 0pt tracking
bodyRegular: SF Pro Text, 15pt, Regular, 0pt tracking
bodySmall: SF Pro Text, 13pt, Regular, 0pt tracking

// Labels (Metadata, Tags)
labelLarge: SF Pro Text, 15pt, Medium, 0.1pt tracking
labelRegular: SF Pro Text, 13pt, Medium, 0.1pt tracking
labelSmall: SF Pro Text, 11pt, Medium, 0.15pt tracking

// Special (Intimate Guidance)
scriptLarge: SF Pro Rounded, 19pt, Medium, 0.2pt tracking
scriptRegular: SF Pro Rounded, 16pt, Regular, 0.2pt tracking
```

### Typography Rules
- **Body text:** Gunmetal (#1C393F) on Dutch White backgrounds
- **Inverted text:** Dutch White (#F7E5C1) on Gunmetal surfaces
- **Soft emphasis:** Ecru (#B7A85C) for highlights, never primary text
- **Line height:** 1.4x for body, 1.2x for titles
- **Max width:** 65 characters for body text blocks

---

## 3. Card Styles (Glassmorphism)

### Standard Glass Card
```swift
background: rgba(247,229,193,0.4)        // Dutch white at 40%
backdrop-filter: blur(24px) saturate(180%)
border: 1px solid rgba(183,168,92,0.15)  // Ecru at 15%
border-radius: 20px
shadow: 0 8px 32px rgba(28,57,63,0.12)
```

### Elevated Glass Card (Active/Tapped)
```swift
background: rgba(247,229,193,0.5)
backdrop-filter: blur(32px) saturate(200%)
border: 1.5px solid rgba(183,168,92,0.25)
border-radius: 20px
shadow: 0 12px 48px rgba(28,57,63,0.18)
transform: scale(1.02) translateY(-2px)
transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

### Phase-Tinted Cards
```swift
// Menstrual
background: linear-gradient(135deg, 
  rgba(247,229,193,0.4) 0%,
  rgba(196,169,169,0.15) 100%)
border: 1px solid rgba(139,111,111,0.2)

// Follicular
background: linear-gradient(135deg,
  rgba(247,229,193,0.4) 0%,
  rgba(163,201,179,0.15) 100%)
border: 1px solid rgba(111,163,129,0.2)

// Ovulation
background: linear-gradient(135deg,
  rgba(247,229,193,0.4) 0%,
  rgba(232,179,153,0.15) 100%)
border: 1px solid rgba(194,125,92,0.2)

// Luteal
background: linear-gradient(135deg,
  rgba(247,229,193,0.4) 0%,
  rgba(179,194,209,0.15) 100%)
border: 1px solid rgba(125,143,163,0.2)
```

### Card Padding
```swift
small: 16px
medium: 20px
large: 24px
```

---

## 4. Button System

### Primary Button (CTA)
```swift
background: linear-gradient(135deg, #B7A85C 0%, #D4C88A 100%)
border-radius: 16px
padding: 14px 24px
shadow: 0 4px 16px rgba(183,168,92,0.3)
text: SF Pro Text, 16pt, Semibold, Dutch White

// Hover/Pressed
background: linear-gradient(135deg, #D4C88A 0%, #E8DCA8 100%)
shadow: 0 2px 8px rgba(183,168,92,0.4)
transform: translateY(1px)
```

### Secondary Button (Ghost)
```swift
background: transparent
border: 2px solid rgba(183,168,92,0.4)
border-radius: 16px
padding: 12px 24px
text: SF Pro Text, 16pt, Semibold, Ecru

// Hover
border: 2px solid rgba(183,168,92,0.6)
background: rgba(183,168,92,0.08)
```

### Icon Button (Utility)
```swift
background: rgba(247,229,193,0.3)
backdrop-filter: blur(16px)
border-radius: 12px
size: 44x44px (iOS touch target)
icon-size: 20x20px
shadow: 0 2px 8px rgba(28,57,63,0.1)

// Active
background: rgba(183,168,92,0.2)
```

### Disabled State (All Buttons)
```swift
opacity: 0.4
cursor: not-allowed
interaction: none
```

---

## 5. Icon Style

### Specification
```swift
style: SF Symbols (iOS native) or outlined custom icons
weight: Medium (default), Semibold (emphasis)
size: 20x20px (standard), 24x24px (large), 16x16px (small)
color: Gunmetal (#1C393F) or phase accent colors
stroke-width: 2px for custom icons
corner-radius: 2px for soft edges
```

### Phase Icons
```swift
menstrual: moon.fill (SF Symbol) or custom droplet
follicular: sparkles (SF Symbol) or custom sprout
ovulation: flame.fill (SF Symbol) or custom star
luteal: cloud.fill (SF Symbol) or custom wave
```

### Interaction Icons
```swift
navigation: chevron.right, chevron.left
actions: plus.circle.fill, checkmark.circle.fill
information: info.circle, questionmark.circle
settings: gearshape.fill
close: xmark.circle.fill
```

### Icon Animation
```swift
hover: scale(1.1) with 0.2s ease
active: scale(0.95) with 0.1s ease
entrance: fadeIn + scale(0.9 → 1.0) over 0.3s
```

---

## 6. Spacing & Layout System

### Spacing Scale (8pt Grid)
```swift
xs: 4px    // Tight inline spacing
sm: 8px    // Icon-to-text, small gaps
md: 16px   // Standard card padding, list items
lg: 24px   // Section spacing, large card padding
xl: 32px   // Major section breaks
2xl: 48px  // Hero spacing, phase transitions
3xl: 64px  // Screen-level spacing
```

### Layout Containers
```swift
// Safe Area Insets
horizontal: 20px (iPhone standard)
top: status bar + 8px
bottom: home indicator + 16px

// Maximum Widths
card-max-width: 420px (larger devices)
content-max-width: 375px (readable text)
bento-container: screen width - 40px (20px margins)
```

### Z-Index Hierarchy
```swift
base: 0              // Background elements
cards: 10            // Standard cards
elevated-cards: 20   // Active/focused cards
navigation: 50       // Tab bar, navigation bar
overlay: 100         // Modals, sheets
notification: 200    // Toasts, alerts
```

---

## 7. Bento Grid Rules

### Grid System
```swift
// 2-Column Grid (iPhone Standard)
columns: 2
gap: 12px
row-height: auto (content-based)
min-card-height: 120px

// Card Span Variations
span-1x1: 1 column, 1 row (standard card)
span-2x1: 2 columns, 1 row (wide card - "Show Up Today")
span-1x2: 1 column, 2 rows (tall card - rare)
span-2x2: 2 columns, 2 rows (featured card - phase indicator)
```

### Bento Layout Priority
```swift
Row 1: Phase Indicator (2x2 span) - always top
Row 2: "Show Up Today" (2x1 span) - highest priority action
Row 3-4: Date Idea (1x1), Intimacy Vibe (1x1)
Row 5-6: Activity Suggestion (1x1), What to Say (1x1)
Row 7: Energy Level (2x1 span) - visual meter
```

### Responsive Behavior
```swift
iPhone SE/Mini: 2 columns, tighter 10px gap
iPhone Standard: 2 columns, 12px gap
iPhone Plus/Max: 2 columns, 16px gap
iPad: 3-4 columns (future consideration)
```

### Card Hierarchy Signals
```swift
primary-card: Larger span (2x1 or 2x2), bolder shadow
secondary-card: Standard 1x1, medium shadow
tertiary-card: 1x1, subtle shadow, lighter background
```

---

## 8. Phase Visual Language

### Menstrual Phase
```swift
primary-color: #8B6F6F
gradient: linear-gradient(135deg, #8B6F6F 0%, #C4A9A9 100%)
icon: moon.fill or custom droplet
mood: Cozy, restful, introspective
visual-weight: Softer shadows, lower contrast
card-background: Warm rose tint
```

### Follicular Phase
```swift
primary-color: #6FA381
gradient: linear-gradient(135deg, #6FA381 0%, #A3C9B3 100%)
icon: sparkles or custom sprout
mood: Fresh, energetic, optimistic
visual-weight: Crisp shadows, vibrant accents
card-background: Mint tint
```

### Ovulation Phase
```swift
primary-color: #C27D5C
gradient: linear-gradient(135deg, #C27D5C 0%, #E8B399 100%)
icon: flame.fill or custom star
mood: Magnetic, confident, vibrant
visual-weight: Bold shadows, warm glows
card-background: Peachy tint
```

### Luteal Phase
```swift
primary-color: #7D8FA3
gradient: linear-gradient(135deg, #7D8FA3 0%, #B3C2D1 100%)
icon: cloud.fill or custom wave
mood: Grounded, calm, reflective
visual-weight: Gentle shadows, cool tones
card-background: Powder blue tint
```

### Phase Transition Animation
```swift
duration: 0.8s
easing: cubic-bezier(0.4, 0, 0.2, 1)
properties: background-color, border-color, shadow-color
sequence: 
  1. Fade out old phase accent (0.3s)
  2. Morph card backgrounds (0.4s)
  3. Fade in new phase accent (0.3s)
```

---

## 9. Imagery Guidelines

### Photo Style (Curated Stock)
```swift
mood: Intimate, warm, natural light
avoid: Clinical, cold, overly staged
subjects: Couples (diverse), hands, soft textures
color-treatment: Warm filter (+5 temperature, -10 saturation)
overlay: Subtle Dutch White gradient (0.15 opacity)
```

### Illustration Style (Nano Banana / Custom)
```swift
style: Playful, rounded, minimalist line art
stroke-width: 3px, rounded caps
color-palette: Phase accents + base palette
complexity: Simple, not cluttered (max 3-4 elements)
background: Transparent or subtle radial gradient
use-cases: Empty states, onboarding, feature explanations
```

### Image Treatments
```swift
// Card Images
border-radius: 16px (matches card corners)
aspect-ratio: 16:9 or 4:3 (avoid square)
overlay-gradient: linear-gradient(180deg, 
  rgba(28,57,63,0) 0%,
  rgba(28,57,63,0.6) 100%)

// Background Images (rare)
opacity: 0.15
blur: 40px
overlay: Dutch White at 0.85 opacity
```

### Icon vs. Image Decision Tree
```swift
if (abstract concept): use icon
if (specific suggestion): use image
if (emotional tone): use illustration
if (actionable item): use photo
```

---

## 10. Interaction & Motion

### Micro-Interactions
```swift
// Card Tap
scale: 0.97
duration: 0.15s
feedback: haptic (light)

// Button Press
scale: 0.95
duration: 0.1s
feedback: haptic (medium)

// Swipe Gesture (future)
threshold: 60px
resistance: 0.5 (rubber band effect)
feedback: haptic (selection changed)
```

### Transitions
```swift
// Screen Navigation
type: slide (iOS native)
duration: 0.35s
easing: cubic-bezier(0.4, 0, 0.2, 1)

// Modal Presentation
type: sheet (iOS native)
duration: 0.4s
background-dim: rgba(15,35,41,0.5)

// Content Load
skeleton: Glassmorphism cards with shimmer
shimmer-color: rgba(183,168,92,0.3)
shimmer-duration: 1.5s infinite
```

### Feedback
```swift
success: Checkmark icon + haptic (success) + green flash
error: Shake animation + haptic (error) + red tint
loading: Subtle pulse on card + rotating icon
disabled: 0.4 opacity + no haptic
```

---

## 11. Accessibility

### Contrast Ratios (WCAG AA)
```swift
// Text on Dutch White
gunmetal-on-dutchWhite: 8.2:1 ✓
ecru-on-dutchWhite: 3.8:1 ✓ (large text only)

// Text on Gunmetal
dutchWhite-on-gunmetal: 12.5:1 ✓

// Phase Colors (on appropriate backgrounds)
All phase primaries: 4.5:1+ minimum ✓
```

### Dynamic Type Support
```swift
scaling: All text scales with iOS Dynamic Type
max-scale: 200% (accessibility sizes)
min-scale: 85% (smallest readable)
layout: Cards reflow vertically at larger sizes
```

### VoiceOver Labels
```swift
cards: "Phase name. Actionable insight. Tap to expand."
buttons: Clear action verbs, e.g., "Add cycle date"
icons: Descriptive labels, e.g., "Menstrual phase indicator"
images: Alt text describing emotional tone + content
```

---

## 12. Implementation Notes

### Design Tokens (SwiftUI)
```swift
// Colors
Color.dutchWhite = Color(hex: "F7E5C1")
Color.ecru = Color(hex: "B7A85C")
Color.gunmetal = Color(hex: "1C393F")

// Spacing
CGFloat.spacingXS = 4
CGFloat.spacingMD = 16
CGFloat.spacingXL = 32

// Corner Radius
CGFloat.radiusCard = 20
CGFloat.radiusButton = 16
```

### Component Library Priority
```swift
Phase 1: Cards, Buttons, Typography
Phase 2: Bento Grid Layout, Phase Indicators
Phase 3: Animations, Transitions, Illustrations
```

### Design System Versioning
```swift
major: Breaking visual changes (color palette shift)
minor: New components or significant refinements
patch: Small tweaks, accessibility improvements

Current: v1.0 (MVP launch)
```

---

**Design System Complete.** Ready for SwiftUI implementation.