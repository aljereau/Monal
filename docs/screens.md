# Mōnal UI Screen Specifications
**Device Target:** iPhone 16 (393 × 852 pt)

---

## Feature 1: Cycle Tracker

### Screen 1.1: Onboarding – Welcome
**State:** Initial launch (empty state)

#### Layout Structure
```
┌─────────────────────────────────────┐
│  Status Bar                    9:41 │
├─────────────────────────────────────┤
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│     ┌─────────────────────┐        │
│     │   Illustration      │        │
│     │   (Couple holding   │        │
│     │    hands, Nano      │        │
│     │   Banana style)     │        │
│     │   160x160px         │        │
│     └─────────────────────┘        │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│    ╔═══════════════════════╗       │
│    ║      Mōnal            ║       │
│    ║   displayLarge, 34pt  ║       │
│    ║   Gunmetal            ║       │
│    ╚═══════════════════════╝       │
│                                     │
│         [spacingSM: 8px]           │
│                                     │
│    ┌───────────────────────┐       │
│    │ Understand her cycle, │       │
│    │  show up as a better  │       │
│    │       partner         │       │
│    │  bodyLarge, 17pt      │       │
│    │  Gunmetal, centered   │       │
│    │  opacity: 0.8         │       │
│    └───────────────────────┘       │
│                                     │
│         [spacing2XL: 48px]         │
│                                     │
│    ┌───────────────────────┐       │
│    │  ╔═══════════════╗    │       │
│    │  ║  Get Started  ║    │       │
│    │  ╚═══════════════╝    │       │
│    │   Primary Button      │       │
│    │   Full width - 40px   │       │
│    │   16px radius         │       │
│    └───────────────────────┘       │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │ Privacy focused. Your │       │
│    │  data stays on your   │       │
│    │      device.          │       │
│    │  labelRegular, 13pt   │       │
│    │  Gunmetal, opacity:0.6│       │
│    └───────────────────────┘       │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Illustration:** 160×160px, Nano Banana style, warm filter
- **Title:** displayLarge (34pt SF Pro Display Semibold), Gunmetal
- **Subtitle:** bodyLarge (17pt), Gunmetal at 80% opacity, max-width 300px
- **CTA Button:** Primary button style, Ecru gradient, 56px height
- **Privacy Note:** labelRegular (13pt), 60% opacity

#### Interactions
- **Get Started tap:** Haptic medium → slide to Screen 1.2
- **No back navigation** (first screen)

---

### Screen 1.2: Cycle Setup – Date Input
**State:** Data entry (empty → partial)

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ← Back          Step 1 of 2         │
├─────────────────────────────────────┤
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │ When did her last     │       │
│    │   period start?       │       │
│    │   title1, 22pt        │       │
│    │   Gunmetal            │       │
│    └───────────────────────┘       │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│    ╔═══════════════════════╗       │
│    ║                       ║       │
│    ║  ┌─────────────────┐ ║       │
│    ║  │  📅  Calendar   │ ║       │
│    ║  │   Date Picker   │ ║       │
│    ║  │   iOS Native    │ ║       │
│    ║  │   280px height  │ ║       │
│    ║  └─────────────────┘ ║       │
│    ║                       ║       │
│    ║  Glass Card           ║       │
│    ║  24px padding         ║       │
│    ╚═══════════════════════╝       │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │  💡 Tip: Check with   │       │
│    │  her or estimate if   │       │
│    │  you're not sure      │       │
│    │  bodySmall, 13pt      │       │
│    │  Ecru background      │       │
│    │  12px padding         │       │
│    │  12px radius          │       │
│    └───────────────────────┘       │
│                                     │
│         [Flexible Space]           │
│                                     │
│    ┌───────────────────────┐       │
│    │  ╔═══════════════╗    │       │
│    │  ║    Continue   ║    │       │
│    │  ╚═══════════════╝    │       │
│    │   Primary Button      │       │
│    │   Enabled when date   │       │
│    │   selected            │       │
│    └───────────────────────┘       │
│                                     │
│         [spacingLG: 24px]          │
│         [Safe Area Bottom]         │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Header:** title1 (22pt), centered, Gunmetal
- **Date Picker Card:** Glass card style, 20px border-radius, 24px padding
- **iOS Date Picker:** Wheel style, Dutch White background
- **Tip Callout:** bodySmall (13pt), rgba(183,168,92,0.15) background
- **Continue Button:** Disabled (opacity 0.4) until date selected

#### Interactions
- **Back tap:** Slide right to Screen 1.1
- **Date selection:** Enable Continue button with 0.3s fade
- **Continue tap:** Haptic medium → slide to Screen 1.3

#### State Variations
**Empty:** Button disabled, no date shown
**Partial:** Date selected, button enabled with pulse animation
**Error:** Invalid date (future) shows red border + shake animation

---

### Screen 1.3: Cycle Setup – Length Input
**State:** Data entry (empty → complete)

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ← Back          Step 2 of 2         │
├─────────────────────────────────────┤
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │ How long is her       │       │
│    │   average cycle?      │       │
│    │   title1, 22pt        │       │
│    │   Gunmetal            │       │
│    └───────────────────────┘       │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│    ╔═══════════════════════╗       │
│    ║                       ║       │
│    ║     ┌───┐             ║       │
│    ║  ─  │28 │  +          ║       │
│    ║     └───┘             ║       │
│    ║                       ║       │
│    ║     days              ║       │
│    ║                       ║       │
│    ║  displayMedium, 28pt  ║       │
│    ║  Centered             ║       │
│    ║  Glass Card           ║       │
│    ║  120px height         ║       │
│    ╚═══════════════════════╝       │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │  Common ranges:       │       │
│    │                       │       │
│    │  ┌──────┐ ┌──────┐   │       │
│    │  │ 26-28│ │ 28-30│   │       │
│    │  └──────┘ └──────┘   │       │
│    │                       │       │
│    │  ┌──────┐ ┌──────┐   │       │
│    │  │ 30-32│ │ 32-35│   │       │
│    │  └──────┘ └──────┘   │       │
│    │                       │       │
│    │  Secondary buttons    │       │
│    │  Ghost style          │       │
│    └───────────────────────┘       │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │  💡 Most cycles are   │       │
│    │  26-32 days. You can  │       │
│    │  adjust this later.   │       │
│    └───────────────────────┘       │
│                                     │
│         [Flexible Space]           │
│                                     │
│    ┌───────────────────────┐       │
│    │  ╔═══════════════╗    │       │
│    │  ║  Start Using  ║    │       │
│    │  ╚═══════════════╝    │       │
│    └───────────────────────┘       │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Counter Card:** Glass card, 120px height, centered content
- **Number Display:** displayMedium (28pt), Gunmetal
- **+/- Buttons:** Icon buttons (44×44px), Ecru tint on tap
- **Quick Select Chips:** Secondary ghost buttons, 2×2 grid, 12px gap
- **Valid Range:** 21-40 days (outside shows warning)

#### Interactions
- **Back tap:** Return to Screen 1.2 with data preserved
- **Minus button:** Decrement by 1, haptic light, min 21
- **Plus button:** Increment by 1, haptic light, max 40
- **Quick select tap:** Set value, haptic medium, highlight button
- **Start Using tap:** Haptic success → crossfade to Screen 2.1 (Dashboard)

#### State Variations
**Default:** 28 days pre-selected
**Out of range:** Warning callout appears below counter
**Loading:** Button shows spinner after tap (AI setup: 0.5-1s)

---

### Screen 1.4: Cycle Tracker – Update (Accessed from Settings)
**State:** Editing existing cycle

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ✕ Close       Cycle Data     Save  │
├─────────────────────────────────────┤
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│    ╔═══════════════════════╗       │
│    ║  Last Period Start    ║       │
│    ║                       ║       │
│    ║  Dec 3, 2024          ║       │
│    ║  [Tap to change]      ║       │
│    ║                       ║       │
│    ║  Glass Card           ║       │
│    ║  title3 + bodyRegular ║       │
│    ╚═══════════════════════╝       │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│    ╔═══════════════════════╗       │
│    ║  Average Cycle Length ║       │
│    ║                       ║       │
│    ║      28 days          ║       │
│    ║   ─   [28]   +        ║       │
│    ║                       ║       │
│    ║  Glass Card           ║       │
│    ╚═══════════════════════╝       │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│    ╔═══════════════════════╗       │
│    ║  Cycle History        ║       │
│    ║                       ║       │
│    ║  Dec 3 → Dec 30       ║       │
│    ║  Nov 6 → Dec 2        ║       │
│    ║  Oct 9 → Nov 5        ║       │
│    ║                       ║       │
│    ║  labelRegular, list   ║       │
│    ║  Scroll if >3 entries ║       │
│    ╚═══════════════════════╝       │
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│    ┌───────────────────────┐       │
│    │  ╔═══════════════╗    │       │
│    │  ║ Mark New Start║    │       │
│    │  ╚═══════════════╝    │       │
│    │   Secondary Button    │       │
│    └───────────────────────┘       │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Modal Sheet:** iOS native sheet, 90% screen height
- **Date Card:** Tappable glass card, chevron.right icon
- **Length Card:** Embedded counter with +/- controls
- **History List:** Scrollable, 56px row height per entry
- **Save Button:** Top-right navigation, Ecru color, enabled when changed

#### Interactions
- **Close tap:** Dismiss sheet with confirm dialog if unsaved changes
- **Date card tap:** Expand iOS date picker inline (280px)
- **+/- buttons:** Adjust cycle length with haptic feedback
- **Mark New Start tap:** Opens date picker for new period start
- **Save tap:** Haptic success → update dashboard → dismiss

---

## Feature 2: Phase Dashboard (Bento-Box Layout)

### Screen 2.1: Dashboard – Menstrual Phase (Full State)
**State:** Active cycle, all cards populated

#### Layout Structure
```
┌─────────────────────────────────────┐
│  9:41          Mōnal           ⚙️   │
├─────────────────────────────────────┤
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🌙  Menstrual Phase          ║ │
│  ║                               ║ │
│  ║  Day 2 of 5                   ║ │
│  ║  ▓▓▓▓▓▓▓▓░░░░░░░ 40%          ║ │
│  ║                               ║ │
│  ║  Energy: Restful 💤           ║ │
│  ║                               ║ │
│  ║  Glass Card (2x2 span)        ║ │
│  ║  Menstrual gradient           ║ │
│  ║  180px height                 ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 12px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  How to Show Up Today         ║ │
│  ║                               ║ │
│  ║  She needs comfort over       ║ │
│  ║  excitement. Soft touch,      ║ │
│  ║  cozy vibes, no pressure.     ║ │
│  ║                               ║ │
│  ║  Glass Card (2x1 span)        ║ │
│  ║  140px height                 ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 12px]          │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 🛋️ Date  ║  ║ 💕 Vibe   ║     │
│  ║  Idea    ║  ║           ║     │
│  ║          ║  ║ Soft &    ║     │
│  ║ Movie    ║  ║ Gentle    ║     │
│  ║ night at ║  ║           ║     │
│  ║ home     ║  ║ Intimacy: ║     │
│  ║          ║  ║ Tender    ║     │
│  ║ 1x1 span ║  ║ 1x1 span  ║     │
│  ║ 160px h  ║  ║ 160px h   ║     │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
│         [spacingMD: 12px]          │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 💬 Say    ║  ║ ⚠️ Avoid  ║     │
│  ║           ║  ║           ║     │
│  ║ "I'm here ║  ║ Intense   ║     │
│  ║ for you"  ║  ║ plans or  ║     │
│  ║           ║  ║ pressure  ║     │
│  ║ 1x1 span  ║  ║ 1x1 span  ║     │
│  ║ 160px h   ║  ║ 160px h   ║     │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
│         [spacingLG: 24px]          │
│         [Safe Area Bottom]         │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs

**Phase Indicator Card (2×2 span):**
- Height: 180px
- Background: Menstrual gradient (see style guide)
- Icon: moon.fill (24×24px), menstrualPrimary
- Title: title1 (22pt), Gunmetal
- Progress Bar: 
  - Width: 100%, height: 8px, radius: 4px
  - Fill: menstrualPrimary
  - Background: rgba(139,111,111,0.2)
- Day Counter: bodyRegular (15pt), opacity 0.8
- Energy Label: labelLarge (15pt Medium), with emoji

**Show Up Today Card (2×1 span):**
- Height: 140px
- Background: Glass card standard
- Title: title3 (18pt Semibold), Gunmetal
- Body: scriptRegular (16pt SF Pro Rounded), line-height 1.4
- Padding: 20px

**Date Idea Card (1×1 span):**
- Height: 160px
- Icon: 🛋️ (32px emoji) or SF Symbol (sofa.fill)
- Title: labelLarge (15pt Medium), "Date Idea"
- Content: bodyRegular (15pt), centered
- Background: Glass card with subtle menstrual tint

**Intimacy Vibe Card (1×1 span):**
- Height: 160px
- Icon: 💕 (32px emoji) or heart.fill
- Title: labelLarge (15pt Medium), "Vibe"
- Primary text: title3 (18pt), phase-appropriate descriptor
- Subtitle: labelRegular (13pt), intimacy level
- Background: Glass card with phase gradient overlay (10% opacity)

**What to Say Card (1×1 span):**
- Height: 160px
- Icon: 💬 (28px emoji) or quote.bubble.fill
- Quote text: scriptRegular (16pt), italic style
- Background: Glass card standard

**What to Avoid Card (1×1 span):**
- Height: 160px
- Icon: ⚠️ (28px emoji) with warning color (menstrualPrimary)
- Content: bodyRegular (15pt), warning style
- Background: Glass card with subtle red tint (5% opacity)

#### Grid Layout
```
Grid Template:
Column 1 (178.5px) | Gap (12px) | Column 2 (178.5px)
Total width: 369px (screen 393px - 24px margins)

Row 1: Phase Indicator (spans both columns)
Row 2: Show Up Today (spans both columns)
Row 3: Date Idea | Intimacy Vibe
Row 4: What to Say | What to Avoid
```

#### Interactions
- **Settings icon tap:** Slide to Settings modal sheet
- **Phase card tap:** Expand to Phase Detail screen (Screen 3.1)
- **Any bento card tap:** 
  - Scale to 1.02 with 0.15s ease
  - Haptic light
  - Expand to detailed guide (Screen 3.2-3.5)
- **Card press & hold (future):** Quick actions menu
- **Pull to refresh:** Regenerate AI content with loading skeleton

#### State Variations

**Loading (Initial):**
- Skeleton shimmer on all cards
- Phase indicator shows but content animates in
- Duration: 0.5-1s for AI generation

**Empty (Theoretical - shouldn't occur after onboarding):**
- Shows setup prompt card in place of bento grid
- "Get Started" CTA

**Error (AI Unavailable):**
- Cards show fallback template content
- Banner: "Using offline guidance" with info icon
- Retry button in settings

---

### Screen 2.2: Dashboard – Follicular Phase (Full State)
**State:** Active cycle, follicular phase

#### Layout Structure
```
┌─────────────────────────────────────┐
│  9:41          Mōnal           ⚙️   │
├─────────────────────────────────────┤
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  ✨ Follicular Phase          ║ │
│  ║                               ║ │
│  ║  Day 8 of 10                  ║ │
│  ║  ▓▓▓▓▓▓▓▓▓▓▓▓░░░ 80%          ║ │
│  ║                               ║ │
│  ║  Energy: Rising ⚡            ║ │
│  ║                               ║ │
│  ║  Glass Card (2x2 span)        ║ │
│  ║  Follicular gradient          ║ │
│  ║  180px height                 ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  How to Show Up Today         ║ │
│  ║                               ║ │
│  ║  She's energized and open     ║ │
│  ║  to new experiences. Match    ║ │
│  ║  her enthusiasm!              ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 🚴 Date  ║  ║ 🔥 Vibe   ║     │
│  ║  Idea    ║  ║           ║     │
│  ║          ║  ║ Playful & ║     │
│  ║ Outdoor  ║  ║ Fun       ║     │
│  ║ adventure║  ║           ║     │
│  ║ or new   ║  ║ Intimacy: ║     │
│  ║ activity ║  ║ Explorative║    │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 💬 Say    ║  ║ ⚠️ Avoid  ║     │
│  ║           ║  ║           ║     │
│  ║ "Let's try║  ║ Being too ║     │
│  ║ something ║  ║ passive or║     │
│  ║ new!"     ║  ║ routine   ║     │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
└─────────────────────────────────────┘
```

#### Visual Differences from Menstrual
- **Color Scheme:** Follicular gradient (sage green)
- **Icon:** ✨ sparkles or sprout
- **Energy Indicator:** "Rising ⚡" with upward arrow visual
- **Card Backgrounds:** Subtle mint tint (follicularBg at 10%)
- **Tone:** More vibrant, higher contrast shadows

#### Phase-Specific Content
- **Date Ideas:** Active, social, new experiences
- **Intimacy Vibe:** Playful, explorative, creative
- **What to Say:** Encouraging, enthusiastic language
- **What to Avoid:** Routine, predictability, low-energy plans

---

### Screen 2.3: Dashboard – Ovulation Phase (Full State)
**State:** Active cycle, ovulation phase

#### Layout Structure
```
┌─────────────────────────────────────┐
│  9:41          Mōnal           ⚙️   │
├─────────────────────────────────────┤
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🔥 Ovulation Phase           ║ │
│  ║                               ║ │
│  ║  Day 13 of 14                 ║ │
│  ║  ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ 93%          ║ │
│  ║                               ║ │
│  ║  Energy: Peak 💫              ║ │
│  ║                               ║ │
│  ║  Glass Card (2x2 span)        ║ │
│  ║  Ovulation gradient           ║ │
│  ║  180px height                 ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  How to Show Up Today         ║ │
│  ║                               ║ │
│  ║  She's magnetic. Bring        ║ │
│  ║  presence, confidence, and    ║ │
│  ║  connection.                  ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 🌆 Date  ║  ║ ⚡ Vibe   ║     │
│  ║  Idea    ║  ║           ║     │
│  ║          ║  ║ Electric &║     │
│  ║ Romantic ║  ║ Confident ║     │
│  ║ dinner & ║  ║           ║     │
│  ║ dressed  ║  ║ Intimacy: ║     │
│  ║ up date  ║  ║ Passionate ║    │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 💬 Say    ║  ║ ⚠️ Avoid  ║     │
│  ║           ║  ║           ║     │
│  ║ "You look ║  ║ Being     ║     │
│  ║ amazing"  ║  ║ distant or║     │
│  ║           ║  ║ timid     ║     │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
└─────────────────────────────────────┘
```

#### Visual Differences
- **Color Scheme:** Ovulation gradient (warm terracotta)
- **Icon:** 🔥 flame or ⭐ star
- **Energy Indicator:** "Peak 💫" with glow effect
- **Card Backgrounds:** Peachy tint (ovulationBg at 10%)
- **Tone:** Boldest shadows, warm glows, highest confidence

#### Phase-Specific Content
- **Date Ideas:** Romantic, dressed-up, special occasions
- **Intimacy Vibe:** Passionate, confident, magnetic
- **What to Say:** Compliments, direct appreciation
- **What to Avoid:** Low-effort plans, distraction

---

### Screen 2.4: Dashboard – Luteal Phase (Full State)
**State:** Active cycle, luteal phase

#### Layout Structure
```
┌─────────────────────────────────────┐
│  9:41          Mōnal           ⚙️   │
├─────────────────────────────────────┤
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🌊 Luteal Phase              ║ │
│  ║                               ║ │
│  ║  Day 22 of 28                 ║ │
│  ║  ▓▓▓▓▓▓▓▓▓▓▓▓░░░ 79%          ║ │
│  ║                               ║ │
│  ║  Energy: Winding Down 🌙      ║ │
│  ║                               ║ │
│  ║  Glass Card (2x2 span)        ║ │
│  ║  Luteal gradient              ║ │
│  ║  180px height                 ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  How to Show Up Today         ║ │
│  ║                               ║ │
│  ║  She needs grounding. Be      ║ │
│  ║  patient, present, and        ║ │
│  ║  understanding.               ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 🏡 Date  ║  ║ 🤍 Vibe   ║     │
│  ║  Idea    ║  ║           ║     │
│  ║          ║  ║ Calm &    ║     │
│  ║ Quiet    ║  ║ Connected ║     │
│  ║ evening, ║  ║           ║     │
│  ║ low-key  ║  ║ Intimacy: ║     │
│  ║ comfort  ║  ║ Reassuring║     │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
│  ╔═══════════╗  ╔═══════════╗     │
│  ║ 💬 Say    ║  ║ ⚠️ Avoid  ║     │
│  ║           ║  ║           ║     │
│  ║ "I've got ║  ║ Demanding ║     │
│  ║ you"      ║  ║ plans or  ║     │
│  ║           ║  ║ criticism ║     │
│  ╚═══════════╝  ╚═══════════╝     │
│                                     │
└─────────────────────────────────────┘
```

#### Visual Differences
- **Color Scheme:** Luteal gradient (soft blue-grey)
- **Icon:** 🌊 wave or ☁️ cloud
- **Energy Indicator:** "Winding Down 🌙" with descending curve
- **Card Backgrounds:** Powder blue tint (lutealBg at 10%)
- **Tone:** Gentle shadows, cool calming tones

#### Phase-Specific Content
- **Date Ideas:** Low-key, comfortable, familiar settings
- **Intimacy Vibe:** Reassuring, emotionally close, patient
- **What to Say:** Supportive, understanding language
- **What to Avoid:** High-pressure situations, criticism

---

## Feature 3: AI-Powered Phase Guides

### Screen 3.1: Phase Detail – Overview
**State:** Expanded phase information

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ← Dashboard    Menstrual     ︙     │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │  🌙                         │   │
│  │  Menstrual Phase            │   │
│  │  Day 2 of 5 · 40% Complete │   │
│  │                             │   │
│  │  Phase Hero Card            │   │
│  │  120px height               │   │
│  │  Menstrual gradient bg      │   │
│  └─────────────────────────────┘   │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Phase Overview               ║ │
│  ║                               ║ │
│  ║  This is her body's reset     ║ │
│  ║  period. Energy is low,       ║ │
│  ║  comfort is high priority.    ║ │
│  ║  Think: soft, warm, cozy.     ║ │
│  ║                               ║ │
│  ║  Glass Card                   ║ │
│  ║  scriptRegular, 16pt          ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  📊 What's Happening          ║ │
│  ║                               ║ │
│  ║  • Hormones at lowest         ║ │
│  ║  • Body is shedding           ║ │
│  ║  • Energy conserved           ║ │
│  ║  • Emotions more sensitive    ║ │
│  ║                               ║ │
│  ║  Glass Card                   ║ │
│  ║  bodyRegular list             ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🎯 Your Role                 ║ │
│  ║                               ║ │
│  ║  Be the soft place to land.   ║ │
│  ║  Anticipate needs. Lower      ║ │
│  ║  demands. Offer warmth        ║ │
│  ║  without expectation.         ║ │
│  ║                               ║ │
│  ║  Glass Card                   ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔════════════════╗ ╔═════════════╗│
│  ║  💡 Tips      ║ ║ 🚫 Don't    ║│
│  ║               ║ ║             ║│
│  ║  • Heating pad║ ║ • Plan big  ║│
│  ║  • Her faves  ║ ║   outings   ║│
│  ║  • Stay in    ║ ║ • Expect    ║│
│  ║               ║ ║   energy    ║│
│  ║  1x1 cards    ║ ║ • Push      ║│
│  ╚════════════════╝ ╚═════════════╝│
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  View Detailed Guides →       │ │
│  │  Secondary Button             │ │
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Phase Hero:** 120px height, gradient bg, centered icon + text
- **Overview Card:** scriptRegular text, warm conversational tone
- **What's Happening:** Bulleted list, bodyRegular, clinical facts simplified
- **Your Role Card:** Emphasized, slightly larger padding (24px)
- **Tips Grid:** 2×1 split cards, compact content

#### Interactions
- **Back arrow:** Return to dashboard
- **Menu (︙):** Share phase info, adjust settings
- **View Detailed Guides tap:** Scroll to section tabs or separate screens
- **Any card tap:** Expand to full-screen modal with more context

---

### Screen 3.2: Date Ideas (Expanded)
**State:** Detailed date suggestions for current phase

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ✕ Close       Date Ideas            │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │  🛋️  Menstrual Phase        │   │
│  │  Comfort-focused dates      │   │
│  │  Phase tag, small           │   │
│  └─────────────────────────────┘   │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🎬 Movie Night at Home       ║ │
│  ║                               ║ │
│  ║  [Image: Cozy couch setup]    ║ │
│  ║  180px height, 16px radius    ║ │
│  ║                               ║ │
│  ║  Set up her favorite spot     ║ │
│  ║  with blankets. Let her pick  ║ │
│  ║  the movie. Order her         ║ │
│  ║  comfort food. No plans       ║ │
│  ║  after—just presence.         ║ │
│  ║                               ║ │
│  ║  💡 Bonus: Prep snacks before ║ │
│  ║  she asks                     ║ │
│  ║                               ║ │
│  ║  Glass Card, elevated         ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  ☕ Quiet Café Morning        ║ │
│  ║                               ║ │
│  ║  [Image: Minimal café scene]  ║ │
│  ║  180px height                 ║ │
│  ║                               ║ │
│  ║  Low-key breakfast without    ║ │
│  ║  rush. Bring a book, let her  ║ │
│  ║  zone out. No agenda.         ║ │
│  ║                               ║ │
│  ║  💡 Bonus: Choose a spot with ║ │
│  ║  comfy seating                ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🛁 At-Home Spa Evening       ║ │
│  ║                               ║ │
│  ║  Draw her a bath. Candles,    ║ │
│  ║  music, zero distractions.    ║ │
│  ║  Offer a massage after.       ║ │
│  ║                               ║ │
│  ║  💡 Bonus: Warm towels ready  ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [Scroll for more]          │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Modal Sheet:** Full height, iOS native sheet drag indicator
- **Phase Tag:** Small chip at top, phase color, 8px radius
- **Date Card:** 
  - Image: 16:9 ratio, 180px height, subtle overlay gradient
  - Title: title2 (20pt Semibold), icon + text
  - Description: bodyRegular (15pt), scriptRegular for intimate details
  - Bonus Tip: labelRegular (13pt), 💡 emoji, lighter background
  - Padding: 20px
- **Scroll Container:** Vertical scroll, 3-5 date ideas per phase

#### Interactions
- **Close tap:** Dismiss sheet back to dashboard
- **Date card tap:** No action (informational only)
- **Swipe down:** Dismiss sheet (iOS standard)
- **Share button (future):** Export date idea as text

#### Phase Variations
Each phase gets 3-5 contextually appropriate date ideas:
- **Menstrual:** Home-based, comfort-focused, minimal effort
- **Follicular:** Active, new experiences, social energy
- **Ovulation:** Romantic, special, dressed-up occasions
- **Luteal:** Familiar, low-key, emotionally grounding

---

### Screen 3.3: Intimacy Guidance (Expanded)
**State:** Detailed intimacy insights for current phase

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ✕ Close      Intimacy Vibe          │
├─────────────────────────────────────┤
│                                     │
│  🔒 Private Mode Active             │
│  [Face ID blur when inactive]       │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  💕 Menstrual Phase         │   │
│  │  Soft & Gentle              │   │
│  └─────────────────────────────┘   │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  The Vibe                     ║ │
│  ║                               ║ │
│  ║  Her body is tender. Physical ║ │
│  ║  intimacy isn't off the table ║ │
│  ║  but it needs a different     ║ │
│  ║  energy—slower, softer, more  ║ │
│  ║  about connection than        ║ │
│  ║  passion.                     ║ │
│  ║                               ║ │
│  ║  scriptRegular, 16pt          ║ │
│  ║  Glass Card                   ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🌡️ Energy Level               ║ │
│  ║                               ║ │
│  ║  ░░░░▓▓░░░░ Low to Medium     ║ │
│  ║                               ║ │
│  ║  She might want closeness but ║ │
│  ║  not intensity. Read the room ║ │
│  ║  more than usual.             ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  💡 How to Approach           ║ │
│  ║                               ║ │
│  ║  • Let her initiate or give   ║ │
│  ║    clear signals              ║ │
│  ║  • Focus on touch that        ║ │
│  ║    comforts, not excites      ║ │
│  ║  • Warmth and presence > pace ║ │
│  ║  • If she's not feeling it,   ║ │
│  ║    there's zero pressure      ║ │
│  ║                               ║ │
│  ║  Bulleted list, bodyRegular   ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🚫 What to Avoid             ║ │
│  ║                               ║ │
│  ║  • Making assumptions about   ║ │
│  ║    what she wants             ║ │
│  ║  • Rushed or intense energy   ║ │
│  ║  • Expectation or pressure    ║ │
│  ║                               ║ │
│  ║  Warning card style           ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Privacy Header:** Sticky at top, 🔒 icon, labelRegular text
- **Phase Tag:** Matches intimacy vibe descriptor
- **Energy Meter:** Visual slider showing phase-appropriate intensity
  - Bar: 160px width, 12px height, rounded
  - Fill color: Phase accent
  - Descriptor: labelLarge (15pt Medium)
- **Guidance Cards:** scriptRegular for tone-focused content
- **Avoid Card:** Subtle warning tint, ⚠️ icon

#### Interactions
- **Close tap:** Dismiss and clear from recent apps preview
- **Face ID requirement (optional setting):** Blur content when app backgrounded
- **Screenshot prevention:** Notify user screenshots are blocked for this screen
- **Scroll:** Smooth scroll, longer content for each phase

#### Privacy Features
- Content blurred when Face ID inactive (setting toggle)
- No thumbnails in app switcher for this screen
- Screenshot blocked with notification: "Screenshots disabled for privacy"
- Auto-lock after 2 minutes of inactivity

#### Phase Variations
- **Menstrual:** Soft, gentle, tender, low-pressure
- **Follicular:** Playful, explorative, fun, spontaneous
- **Ovulation:** Passionate, confident, magnetic, intense
- **Luteal:** Reassuring, emotionally close, patient, comforting

---

### Screen 3.4: What to Say (Expanded)
**State:** Communication examples for current phase

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ✕ Close      What to Say            │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │  💬 Menstrual Phase         │   │
│  │  Her emotional language     │   │
│  └─────────────────────────────┘   │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  The Tone                     ║ │
│  ║                               ║ │
│  ║  She needs reassurance and    ║ │
│  ║  presence. Your words should  ║ │
│  ║  feel like a warm blanket—    ║ │
│  ║  comforting, not demanding.   ║ │
│  ║                               ║ │
│  ║  scriptRegular, 16pt          ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  💬 Example Phrases           ║ │
│  ║                               ║ │
│  ║  ┌─────────────────────────┐ ║ │
│  ║  │ "I'm here for you"      │ ║ │
│  ║  │  When: She seems tired  │ ║ │
│  ║  │  or withdrawn           │ ║ │
│  ║  └─────────────────────────┘ ║ │
│  ║                               ║ │
│  ║  ┌─────────────────────────┐ ║ │
│  ║  │ "What do you need       │ ║ │
│  ║  │  right now?"            │ ║ │
│  ║  │  When: You sense she's  │ ║ │
│  ║  │  uncomfortable          │ ║ │
│  ║  └─────────────────────────┘ ║ │
│  ║                               ║ │
│  ║  ┌─────────────────────────┐ ║ │
│  ║  │ "Let's just stay in"    │ ║ │
│  ║  │  When: Making plans     │ ║ │
│  ║  └─────────────────────────┘ ║ │
│  ║                               ║ │
│  ║  ┌─────────────────────────┐ ║ │
│  ║  │ "No pressure, just      │ ║ │
│  ║  │  rest if you need to"   │ ║ │
│  ║  │  When: She feels guilty │ ║ │
│  ║  │  for low energy         │ ║ │
│  ║  └─────────────────────────┘ ║ │
│  ║                               ║ │
│  ║  Nested cards, quote style    ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  🚫 Skip These                ║ │
│  ║                               ║ │
│  ║  • "Are you okay?" (repeated) ║ │
│  ║  • "You seem off..."          ║ │
│  ║  • "When will you feel better"║ │
│  ║  • Anything that feels like   ║ │
│  ║    pressure or criticism      ║ │
│  ║                               ║ │
│  ║  Warning card style           ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Tone Card:** Introductory context, scriptRegular
- **Example Phrase Cards:** 
  - Nested within container card
  - Quote: scriptRegular (16pt), italic, quote.bubble icon
  - Context: labelRegular (13pt), "When:" prefix, lighter text
  - Background: Subtle Dutch White tint
  - Border: 1px solid Ecru at 10% opacity
  - Padding: 16px
  - Spacing: 12px between cards
- **Skip These Card:** Warning style, bulleted list

#### Interactions
- **Phrase card tap:** Copy to clipboard with haptic + toast confirmation
- **Long press on phrase:** Share via iOS sheet
- **Swipe phrase card left:** Bookmark for quick access (future)

#### Phase Variations
- **Menstrual:** Comforting, reassuring, "I'm here"
- **Follicular:** Encouraging, enthusiastic, "Let's do this"
- **Ovulation:** Direct compliments, appreciation, "You're amazing"
- **Luteal:** Patient, understanding, "I've got you"

---

### Screen 3.5: Activity Suggestions (Expanded)
**State:** Physical activity recommendations

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ✕ Close      Activities              │
├─────────────────────────────────────┤
│                                     │
│  ┌─────────────────────────────┐   │
│  │  🏃 Menstrual Phase         │   │
│  │  Physical comfort first     │   │
│  └─────────────────────────────┘   │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Energy Considerations        ║ │
│  ║                               ║ │
│  ║  Her body is working hard     ║ │
│  ║  right now. Activities should ║ │
│  ║  be restorative, not draining ║ │
│  ║                               ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔════════════════════╗             │
│  ║  ✅ Good Options   ║             │
│  ║                    ║             │
│  ║  🧘 Gentle yoga    ║             │
│  ║  Easy stretching,  ║             │
│  ║  no intensity      ║             │
│  ║                    ║             │
│  ║  🚶 Short walks    ║             │
│  ║  Fresh air, her    ║             │
│  ║  pace, can stop    ║             │
│  ║                    ║             │
│  ║  📚 Reading/shows  ║             │
│  ║  Zero physical     ║             │
│  ║  demand            ║             │
│  ║                    ║             │
│  ║  🛀 Bath/spa       ║             │
│  ║  Heat therapy,     ║             │
│  ║  relaxation        ║             │
│  ╚════════════════════╝             │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔════════════════════╗             │
│  ║  ❌ Skip These     ║             │
│  ║                    ║             │
│  ║  • Intense workouts║             │
│  ║  • Long hikes      ║             │
│  ║  • Anything        ║             │
│  ║    high-impact     ║             │
│  ║  • Activities with ║             │
│  ║    time pressure   ║             │
│  ╚════════════════════╝             │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Good Options Card:** 
  - Icon + title + description format
  - Green success tint (follicularSoft at 10%)
  - Checkmark icon (checkmark.circle.fill)
- **Skip These Card:**
  - Warning tint (menstrualSoft at 10%)
  - X icon (xmark.circle.fill)
- **Activity Rows:** 56px height, 12px padding, divider lines

#### Phase Variations
- **Menstrual:** Gentle, restorative, minimal effort
- **Follicular:** Active, trying new things, building energy
- **Ovulation:** Intense workouts, peak performance, challenging
- **Luteal:** Moderate, familiar routines, stress-reducing

---

## Feature 4: Daily Notification

### Screen 4.1: Notification – Lock Screen
**State:** Daily morning insight delivered

#### Layout Structure
```
┌─────────────────────────────────────┐
│                                     │
│         [Lock Screen]               │
│                                     │
│  ┌─────────────────────────────┐   │
│  │  🌙 Mōnal          now      │   │
│  │                             │   │
│  │  Menstrual Phase · Day 2    │   │
│  │                             │   │
│  │  She needs comfort today.   │   │
│  │  Soft energy, no pressure.  │   │
│  │                             │   │
│  │  [Tap to open]              │   │
│  └─────────────────────────────┘   │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **iOS Notification Format:** Standard system notification
- **App Icon:** Mōnal icon with phase color badge
- **Title:** Phase name + current day
- **Body:** 2-sentence key insight (40-60 characters)
- **Action:** Tap opens directly to dashboard

#### Notification Variations by Phase
```
Menstrual:
"She needs comfort today. Soft energy, no pressure."

Follicular:
"She's energized! Match her enthusiasm with something new."

Ovulation:
"Peak energy today. Confidence, connection, presence."

Luteal:
"She's winding down. Patience and grounding matter most."
```

---

### Screen 4.2: Notification Settings
**State:** Customization options

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ← Back      Notifications            │
├─────────────────────────────────────┤
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Daily Insights               ║ │
│  ║                               ║ │
│  ║  ┌────────────────────────┐  ║ │
│  ║  │  [Toggle Switch: ON]   │  ║ │
│  ║  └────────────────────────┘  ║ │
│  ║                               ║ │
│  ║  Get a morning reminder about ║ │
│  ║  how to show up today         ║ │
│  ║                               ║ │
│  ║  Glass Card                   ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Delivery Time                ║ │
│  ║                               ║ │
│  ║  ┌────────────────────────┐  ║ │
│  ║  │   8:00 AM  [Change]    │  ║ │
│  ║  └────────────────────────┘  ║ │
│  ║                               ║ │
│  ║  Disabled if toggle off       ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Notification Style           ║ │
│  ║                               ║ │
│  ║  ┌────────────────────────┐  ║ │
│  ║  │ ⦿ Warm & Supportive    │  ║ │
│  ║  │ ○ Direct & Concise     │  ║ │
│  ║  │ ○ Playful & Light      │  ║ │
│  ║  └────────────────────────┘  ║ │
│  ║                               ║ │
│  ║  Radio button group           ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingMD: 16px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Preview                      ║ │
│  ║                               ║ │
│  ║  ┌─────────────────────────┐ ║ │
│  ║  │ 🌙 Mōnal        8:00 AM │ ║ │
│  ║  │                         │ ║ │
│  ║  │ She needs comfort today │ ║ │
│  ║  │ Soft energy, no pressure│ ║ │
│  ║  └─────────────────────────┘ ║ │
│  ║                               ║ │
│  ║  Live preview of notification ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
└─────────────────────────────────────┘
```

#### Component Specs
- **Toggle Switch:** iOS native, Ecru accent color when ON
- **Time Picker:** iOS native time wheel, appears on "Change" tap
- **Radio Buttons:** Custom styled, phase accent color when selected
- **Preview Card:** Exact replica of lock screen notification

#### Interactions
- **Toggle switch:** Enable/disable with haptic, update preview
- **Change time tap:** Expand inline time picker (iOS style)
- **Style radio tap:** Update preview immediately with new tone
- **Back:** Auto-save all changes

#### Style Examples
**Warm & Supportive:**
"She needs comfort today. Soft energy, no pressure. 💕"

**Direct & Concise:**
"Menstrual Day 2: Low energy. Comfort > plans."

**Playful & Light:**
"Cozy mode activated 🌙 Be her soft place today."

---

## Additional Screens

### Screen 5.1: Settings
**State:** App configuration hub

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ✕ Close         Settings             │
├─────────────────────────────────────┤
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Cycle Data                   ║ │
│  ║  Dec 3, 2024 · 28 days  →    ║ │
│  ║                               ║ │
│  ║  Chevron navigates to 1.4     ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Notifications              → ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Privacy & Security         → ║ │
│  ║  Face ID, Screenshot block    ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Relationship Context       → ║ │
│  ║  Help AI personalize guidance ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingSM: 8px]           │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  About Mōnal                  │ │
│  │  Help & Support               │ │
│  │  Privacy Policy               │ │
│  │  Terms of Service             │ │
│  │                               │ │
│  │  labelRegular, links          │ │
│  └───────────────────────────────┘ │
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  Version 1.0.0                │ │
│  │  labelSmall, centered, 60%    │ │
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

#### Navigation Map
- **Cycle Data →** Screen 1.4 (Cycle Tracker Update)
- **Notifications →** Screen 4.2 (Notification Settings)
- **Privacy & Security →** Privacy settings modal
- **Relationship Context →** AI personalization questionnaire

---

### Screen 5.2: Privacy Settings
**State:** Security configuration

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ← Settings    Privacy & Security     │
├─────────────────────────────────────┤
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Require Face ID              ║ │
│  ║  [Toggle: OFF]                ║ │
│  ║                               ║ │
│  ║  Lock app when backgrounded   ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Block Screenshots            ║ │
│  ║  [Toggle: ON]                 ║ │
│  ║                               ║ │
│  ║  Prevents screenshots of      ║ │
│  ║  intimate guidance screens    ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Hide in App Switcher         ║ │
│  ║  [Toggle: ON]                 ║ │
│  ║                               ║ │
│  ║  Blur content in task manager ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  iCloud Sync                  ║ │
│  ║  [Toggle: OFF]                ║ │
│  ║                               ║ │
│  ║  Encrypted backup of cycle    ║ │
│  ║  data across devices          ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [spacingXL: 32px]          │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  🔒 Your data never leaves    │ │
│  │  your device unless you       │ │
│  │  enable iCloud sync           │ │
│  │                               │ │
│  │  Info callout                 │ │
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

---

### Screen 5.3: Relationship Context (AI Personalization)
**State:** Optional profile for better AI guidance

#### Layout Structure
```
┌─────────────────────────────────────┐
│ ← Settings   Relationship Context    │
├─────────────────────────────────────┤
│                                     │
│  ┌───────────────────────────────┐ │
│  │ Help us personalize guidance  │ │
│  │ (Optional - skip anytime)     │ │
│  └───────────────────────────────┘ │
│                                     │
│         [spacingLG: 24px]          │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Relationship Length          ║ │
│  ║                               ║ │
│  ║  ┌──────┐ ┌──────┐ ┌──────┐  ║ │
│  ║  │ 0-6  │ │ 6-12 │ │ 1-2  │  ║ │
│  ║  │months│ │months│ │years │  ║ │
│  ║  └──────┘ └──────┘ └──────┘  ║ │
│  ║                               ║ │
│  ║  ┌──────┐ ┌──────┐            ║ │
│  ║  │ 2-5  │ │ 5+   │            ║ │
│  ║  │years │ │years │            ║ │
│  ║  └──────┘ └──────┘            ║ │
│  ║                               ║ │
│  ║  Chip group, multi-select off ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Shared Interests             ║ │
│  ║                               ║ │
│  ║  [Text Field]                 ║ │
│  ║  e.g., hiking, cooking, art   ║ │
│  ║                               ║ │
│  ║  Used for date idea generation║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  Communication Style          ║ │
│  ║                               ║ │
│  ║  ┌──────────────────────────┐║ │
│  ║  │ ○ Direct & straightforward║║ │
│  ║  │ ○ Warm & emotionally tuned║║ │
│  ║  │ ○ Playful & lighthearted  ║║ │
│  ║  └──────────────────────────┘║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│         [Flexible Space]           │
│                                     │
│  ┌───────────────────────────────┐ │
│  │  ╔═══════════════╗            │ │
│  │  ║     Save      ║            │ │
│  │  ╚═══════════════╝            │ │
│  └───────────────────────────────┘ │
│                                     │
└─────────────────────────────────────┘
```

#### How It Affects AI
- **Relationship Length:** Adjusts guidance formality (new vs established)
- **Shared Interests:** Personalizes date ideas and activities
- **Communication Style:** Tailors "What to Say" examples

---

## Loading & Error States

### Loading Skeleton (All Screens)
```
Glass cards with animated shimmer:
- Background: rgba(247,229,193,0.2)
- Shimmer: rgba(183,168,92,0.3) gradient
- Animation: 1.5s infinite linear
- Content blocks: Rounded rectangles matching text/image positions
```

### Error State (Dashboard)
```
┌─────────────────────────────────────┐
│         [Dashboard Header]          │
├─────────────────────────────────────┤
│                                     │
│  ╔═══════════════════════════════╗ │
│  ║  ⚠️ Unable to Load Guidance   ║ │
│  ║                               ║ │
│  ║  We're showing offline content║ │
│  ║  until connection restores.   ║ │
│  ║                               ║ │
│  ║  ┌────────────────────────┐  ║ │
│  ║  │     Retry Now          │  ║ │
│  ║  └────────────────────────┘  ║ │
│  ║                               ║ │
│  ║  Warning card, centered       ║ │
│  ╚═══════════════════════════════╝ │
│                                     │
│  [Fallback bento grid with         │
│   templated phase content]         │
│                                     │
└─────────────────────────────────────┘
```

---

## Complete Screen Flow Map

```
1.1 Welcome
  ↓ Get Started
1.2 Date Input
  ↓ Continue
1.3 Length Input
  ↓ Start Using
2.1 Dashboard (Phase-specific)
  → Tap Phase Card → 3.1 Phase Detail
  → Tap Date Card → 3.2 Date Ideas
  → Tap Vibe Card → 3.3 Intimacy Guidance
  → Tap Say Card → 3.4 What to Say
  → Tap Activity → 3.5 Activities
  → Tap Settings → 5.1 Settings
    → Cycle Data → 1.4 Update Cycle
    → Notifications → 4.2 Notification Settings
    → Privacy → 5.2 Privacy Settings
    → Context → 5.3 Relationship Context

4.1 Lock Screen Notification
  → Tap → 2.1 Dashboard (specific card)
```

---

**All screens designed for iPhone 16 (393×852pt) with complete state coverage, interaction patterns, and component specifications following Mōnal design system.**