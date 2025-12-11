# Mōnal – Product Requirements Document

## 1. Executive Summary
Mōnal is an iOS application designed to bridge the emotional and biological gap between partners. By translating a girlfriend's menstrual cycle data into actionable, emotionally intelligent advice, Mōnal empowers boyfriends to show up as better partners. The app moves beyond clinical tracking to provide "vibe-based" guidance—cultivating closeness through timing, tone, and understanding.

## 2. Target Users
- **Primary**: Boyfriends/Partners who want to be more attuned to their partner's needs but lack the biological intuition or knowledge about cycle phases.
- **Secondary**: The girlfriend, who benefits from a more understanding partner and may contribute data.

## 3. Problem Statement
Partners often struggle to navigate the shifting emotional, physical, and intimate landscape of the menstrual cycle. Misalignments in energy and desire can lead to friction, rejection, or feelings of disconnect. Existing tools are either purely clinical (period trackers) or generic (relationship advice), lacking the real-time, biology-based context needed to harmonize a relationship.

## 4. Core Features (MVP)

### 4.1 Cycle Context Engine
- **Input**: Tracks period start dates and cycle length.
- **Output**: Determines current phase (Menstrual, Follicular, Ovulation, Luteal) in real-time.

### 4.2 Bento-Box Dashboard
- **Layout**: A modern, grid-based "Bento" interface.
- **Visuals**: Glassmorphic cards with soft blurring and subtle gradients.
- **Content**:
    - **Current Phase Card**: Visual indicator of the cycle day and phase.
    - **Vibe Check**: Immediate "read" on her likely energy (e.g., "Introspective & Quiet" vs "Radiant & Social").
    - **Action Item**: One focused, high-impact suggestion for the day.

### 4.3 AI-Powered Guidance (The "Mōnal Mind")
Generates phase-specific content across four key dimensions:
- **Romance**: Date ideas and gestures (e.g., "Cook comfort food" vs "Go out dancing").
- **Emotional Support**: How to hold space (e.g., "Listen without fixing" vs "Cheer her on").
- **Communication**: Scripts and "What to say" / "What to avoid".
- **Intimacy & Sex**: Non-explicit, energy-based suggestions categorized by vibe:
    - *Soft* (Comfort, holding, safety)
    - *Playful* (Flirty, lighthearted, fun)
    - *Magnetic* (Deep connection, sensual)
    - *Intense* (High energy, passionate)

## 5. User Stories

### Cycle Tracking
- "As a partner, I want to easily input the last period date so the app is synced immediately."
- "As a user, I want to see a simple visual of where we are in the cycle without reading a chart."

### Understanding Needs
- "As a boyfriend, I want to know if tonight is better for a 'Netflix & Chill' or a 'Surprise Date' so I don't misread the room."
- "As a partner, I want specific phrases to say that will make her feel seen during her luteal phase."

### Intimacy
- "As a user, I want intimacy advice that feels natural and 'sexy'—not like a medical manual."
- "As a user, I want to know when her energy is 'Magnetic' so I can match that intensity."

## 6. UX Principles

### 6.1 Aesthetic: Warm Minimalism
- **Palette**:
    - **Dutch White** (`#F7E5C1`): Primary background/warmth.
    - **Ecru** (`#B7A85C`): Accents, active states, highlights.
    - **Gunmetal** (`#1C393F`): Text, deep contrast, active icons.
- **Style**: Modern, clean, sophisticated. Not "pink/feminine" but "human/organic."

### 6.2 Interface: Glassmorphism
- UI elements should feel like they are floating.
- Use of backdrop-blur, translucent whites, and soft shadows to create depth.
- **Bento-Box**: Information is compartmentalized into digestible, bite-sized rectangles (cards).

### 6.3 Tone: The "Wise Friend"
- Guidance is confident, colloquial, and encouraging.
- Avoids clinical jargon (e.g., instead of "Progesterone is high," say "She might value stability and comfort right now").

## 7. Feature Interactions
- **Phase -> Dashboard**: Changing the cycle dates updates the entire color mood and card content of the dashboard.
- **Card -> Detail**: Tapping a Bento card expands it (like a sheet) to reveal the full "What to say/Avoid" lists.

## 8. Non-Functional Requirements
- **Privacy First**: Cycle data is sensitive. Data should be stored locally (MVP).
- **Offline Capable**: Core guidance should work without an internet connection.
- **Performance**: App load to "Dashboard" must be instantaneous (<1s).

## 9. Success Criteria
- **User Feel**: The user feels "let in on the secret" of the cycle.
- **Clarity**: A user can identify the "Action of the Day" within 5 seconds of opening the app.
- **Visuals**: The glassmorphic effect renders smoothly on all target iPhone devices (iOS 15+).
