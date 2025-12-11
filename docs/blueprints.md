# UI Blueprints

## 1. Onboarding Screen (The Entry)
**Layout Strategy**: Vertical Stack, Center Gravity.
**Goal**: Low friction input. Feel like a warm handshake.

### Structure
1.  **Header Area** (Top 25%):
    *   **Headline**: "Let's get in sync." (Large Title, Gunmetal).
    *   **Subhead**: "Enter her last cycle start date to begin." (Body, Opacity 80%).
    *   **Spacing**: Large top margin (60px) to separate from notch.

2.  **Input Card** (Middle 50%):
    *   *Container*: Glassmorphic Card (White 60%, Blur 40px), rounded corners (24px).
    *   **Row 1**: "Last Period Start" [Date Input]. Text aligns right.
    *   **Divider**: Soft hairline separator.
    *   **Row 2**: "Cycle Length" [Stepper Component]. Default '28'. Buttons (-) and (+) in Ecru.

3.  **Action Area** (Bottom 25%):
    *   **Button**: "Start Mōnal" (Pill 56px, Gunmetal Background, Dutch White Text).
    *   *Placement*: Fixed 40px from bottom home indicator.

**Interaction**:
*   Tap "Date" -> Opens Native iOS Date Picker modal.
*   Button Disabled state -> Opacity 50%, no shadow.
*   Button Active state -> Opacity 100%, Level 2 Shadow.

---

## 2. Dashboard (The Bento Hub)
**Layout Strategy**: Scrollable CSS Grid (2 Columns).
**Goal**: Info at a glance. Visual candy.

### Structure
1.  **Global Header**:
    *   **Left**: "Sun, Oct 24" (Caption 1, Uppercase, Ecru).
    *   **Left-Below**: "Good morning, Ryan." (Title 1, Gunmetal).
    *   **Right**: [Settings Icon] (Lucide `Menu`, Gunmetal).

2.  **Bento Grid**: (Gutter: 16px, Margin: 20px)

    *   **Slot A [1x1] - Phase Indicator**:
        *   *Visual*: Circular Progress Ring (Phase Color).
        *   *Content*: "Day 14" (Large), "Ovulation" (Label).
        *   *Background*: Phase Color (10% Opacity) + Blur.
    
    *   **Slot B [1x1] - Vibe Check**:
        *   *Content*: Icon (e.g., `Zap` for Energy).
        *   *Text*: "Magnetic" (Title 2).
        *   *Note*: Background uses subtle noise texture.

    *   **Slot C [2x1] - Daily Action (Hero)**:
        *   *Width*: Full Width.
        *   *Layout*: Horizontal. Left: Icon (40px). Right: "Plan a surprise date." (Title 2).
        *   *Tone*: Urgent but friendly. Focus here first.

    *   **Slot D [2x1] - Intimacy Hint**:
        *   *Width*: Full Width.
        *   *Visual*: Blurred text effect ("Privacy Mode") by default? Or soft suggestive text.
        *   *Text*: "Connection is high tonight..."

### Interaction
*   **Scroll**: Header title collapses to small inline title on scroll.
*   **Tap Card**: Card expands using Shared Element Transition to fill screen (Guide Detail).

---

## 3. Guide Detail (The Deep Dive)
**Layout Strategy**: Full Screen Sheet / Parallax Scroll.
**Goal**: Readability and immersion.

### Structure
1.  **Hero Header** (Top 35%):
    *   **Background**: "Nano Banana" Abstract Texture + Phase Gradient Overlay.
    *   **Nav**: [Close Button] (Top Right, Circle Glass).
    *   **Title**: "Luteal Phase" (Large Title, White/Contrast).
    *   **Subtitle**: "The Winding Down" (Body, White).

2.  **Content Scroll View** (Remaining 65%):
    *   *Container*: White/Dutch White Sheet with top-rounded corners, overlapping the Hero image.
    *   **Section 1: The Vibe**: Paragraph text.
    *   **Section 2: What to Say**:
        *   List of conversational cues.
        *   *Style*: Bullet points using custom Ecru dots.
    *   **Section 3: What to Avoid**:
        *   *Style*: Warning block (Soft Red background).

**Interaction**:
*   **Pull Down**: dismisses the sheet.
*   **Scroll**: Parallax effect on the Hero Header.

---

## 4. Settings View
**Layout Strategy**: Inset Grouped List.

### Structure
1.  **Navigation**: Title "Settings". Layout: Standard.
2.  **List Group 1: Cycle Data**:
    *   Row: "Edit Cycle Start" [Chevron].
    *   Row: "Average Length" [Value: 28 Days].
3.  **List Group 2: App Preferences**:
    *   Row: "Notifications" [Switch: On].
    *   Row: "Intimacy Privacy Blur" [Switch: Off].

**Tone**: Functional.
