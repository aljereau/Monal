# Mōnal – Features, User Stories & UX Considerations

## Feature 1: Cycle Tracker

**Description:**  
Simple input system capturing cycle start dates and length to calculate current phase.

**User Stories:**
- **US-1.1:** As a boyfriend, I want to input my girlfriend's cycle start date and average length so the app knows which phase she's in today.
- **US-1.2:** As a user, I want the app to remember previous cycles so tracking becomes automatic after the first few entries.
- **US-1.3:** As a girlfriend, I want to share my cycle data from my own tracking app so my boyfriend's app stays accurate without me manually updating it.

**UX Considerations:**
- Onboarding completable in <3 minutes
- Zero learning curve for navigation
- Invalid/missing data triggers clear onboarding flow
- Progressive disclosure: don't overwhelm with all options at once

---

## Feature 2: Phase Dashboard (Bento-Box Layout)

**Description:**  
Visual home screen showing current phase with key information cards: current phase indicator, today's energy level, "show up today" quick guide, date idea card, intimacy vibe card.

**User Stories:**
- **US-2.1:** As a boyfriend, I want to open the app and immediately see which phase she's in without navigating menus.
- **US-2.2:** As a user, I want visual indicators (color, icons, energy bars) that quickly communicate her current state at a glance.
- **US-2.3:** As a boyfriend, I want the most actionable insight ("show up today" card) prominently displayed so I know what matters most right now.
- **US-2.4:** As a user, I want to tap any card to expand it for deeper context without losing my place on the dashboard.

**UX Considerations:**
- Glanceable hierarchy: communicate phase + priority action within 3 seconds
- Dashboard shows essentials; detailed guides live one tap away
- Warm minimalism: Dutch White/Ecru palette with soft shadows, rounded corners, gentle animations
- Every screen answers: "What should I do with this information right now?"
- Actionable > informational content focus

---

## Feature 3: AI-Powered Phase Guides

**Description:**  
Dynamic content for each cycle phase covering: emotional needs and communication style, physical comfort considerations, date/activity suggestions, intimacy guidance (tone-based, not explicit), "what to say" examples, "what to avoid" warnings.

**User Stories:**
- **US-3.1:** As a boyfriend, I want date ideas that match her current energy level so I don't suggest a hike when she needs couch time.
- **US-3.2:** As a user, I want intimacy guidance written in suggestive, emotionally intelligent language rather than clinical instructions.
- **US-3.3:** As a boyfriend, I want "what to say" examples that help me communicate in her emotional language for each phase.
- **US-3.4:** As a user, I want "what to avoid" warnings that prevent me from making phase-inappropriate mistakes.
- **US-3.5:** As a boyfriend, I want activity suggestions that consider physical comfort (e.g., avoiding intense exercise during menstrual phase).
- **US-3.6:** As a user, I want AI to learn from my relationship context over time (optional profile inputs like shared interests, relationship length).

**UX Considerations:**
- Emotional intelligence over clinical accuracy: advice from a wise friend, not a textbook
- Use metaphors for complex concepts (e.g., "energy is like a dimmer switch, not an on/off button")
- Privacy-first: no screenshots of intimate guidance, consider Face ID privacy mode
- Progressive disclosure: detailed guides accessible via tap from dashboard cards
- Tapping cards opens detailed AI-generated guides; dashboard shows AI-summarized highlights

---

## Feature 4: Daily Notification

**Description:**  
Single morning notification with day's key insight (optional, customizable).

**User Stories:**
- **US-4.1:** As a boyfriend, I want a morning notification with today's most important insight so I'm mentally prepared.
- **US-4.2:** As a user, I want to customize notification timing and tone (playful vs. straightforward) to match my style.
- **US-4.3:** As a user, I want to disable notifications entirely while keeping dashboard access.

**UX Considerations:**
- Notifications deep-link to relevant dashboard card
- Notification content dynamically generated from current phase + AI context
- Customizable timing and tone options
- Full disable option without losing core app functionality
