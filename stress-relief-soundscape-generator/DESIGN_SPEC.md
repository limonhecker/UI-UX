# 🎨 Serenity — Figma Design Specification

This document contains the complete design system for recreating the Serenity UI in Figma.

## 📐 Design System Tokens

### Colors
```
Background:
  - bg-base:     #0a0e1a (deep navy)
  - bg-2:        #0f1626
  - surface:     #141c33
  - surface-2:   #1a2440
  - border:      #243049

Text:
  - text:        #e6ecf5
  - text-muted:  #8a96b0

Accents:
  - accent-teal:    #7cc5c4
  - accent-violet:  #b794f4
  - accent-orange:  #f6ad8c
  - accent-rose:    #f472b6
```

### Gradients
```
Primary:      linear-gradient(135deg, #7cc5c4 0%, #b794f4 100%)
Hero:         linear-gradient(135deg, #7cc5c433, #b794f41a, #4f46e533)
Sleep:        linear-gradient(135deg, #4f46e533, #7c3aed33, #1e293b33)
```

### Typography
```
Font family:  Inter, system-ui, -apple-system
Scale:
  - Display:   4xl (36px) / semibold / -0.02em
  - H1:        3xl (30px) / semibold / -0.02em
  - H2:        2xl (24px) / semibold
  - Body:      base (16px) / regular
  - Small:     xs (12px) / medium
  - Caption:   10px / medium
```

### Spacing & Radius
```
Spacing:   4, 8, 12, 16, 24, 32, 48, 64 px
Radius:    8px (sm) · 12px (md) · 16px (lg) · 24px (xl) · 32px (2xl)
Shadows:   0 8px 32px rgba(124,197,196,0.15)
```

---

## 🖼️ Screens (10 Total)

### 1. Onboarding (4-step flow)
- Centered card with animated gradient icon
- Progress dots (4)
- Title + subtitle + description
- Primary CTA button "Continue" / "Begin Journey"
- Optional name input on final step
- Aurora gradient background (teal + violet blobs)

### 2. Home / Dashboard
- Greeting header ("Good evening, [Name]")
- Hero session card (large, gradient, with CTA buttons)
- Mood grid (8 emoji buttons in a row)
- 3-column stats row (Listen time, Sessions, Sleep)
- "Recommended for you" — 2×2 card grid
- "Popular right now" — 4 mini cards

### 3. Browse / Sound Library
- Search bar with icon
- Category filter chips (All, Nature, Ambient, Binaural, Music)
- 3-column grid of sound cards
  - Each: emoji icon, name, description, duration, play button
  - Hover: border brightens

### 4. Player
- Large central artwork (circular, pulsing ring animation)
- Sound name + description
- Elapsed timer (big tabular numbers)
- Playback controls: back / play-pause / forward
- Volume slider
- "Active layers" panel below with remove/fav buttons

### 5. Mixer
- Quick preset buttons (4-card row)
- Full mixer grid (3 columns)
  - Each row: emoji, name, toggle button, volume slider
  - Active items highlighted with teal border

### 6. Bio-Sync Dashboard
- Current state card with mood emoji + bio-sync score
- 4 vital metric cards (HR, HRV, Breath, Stress) with editable sliders
- Mood check-in grid
- "Bio-synced recommendations" cards (3)
- Breathing exercise circle (animated breathing)

### 7. Sleep Sanctuary
- Large timer display
- Duration presets (15, 30, 45, 90, ∞)
- Fade-out + Alarm toggles
- Sleep sound selection grid (multi-select)
- Sleep hygiene tip card

### 8. Favorites
- Grid of favorite sound cards (2-column)
- Each: emoji, name, tags, play + remove buttons
- Empty state if no favorites

### 9. Analytics / Insights
- 4 stat cards (stress, calm, sleep, listen time)
- Bar chart — stress vs calm (7 days)
- Horizontal bar chart — sleep duration
- Mood timeline (emoji row)
- Achievement card (streaks, badges)

### 10. Profile & Settings
- Profile card (avatar, name, badges)
- Settings sections: Audio, Notifications, Appearance, About
- Toggles and action rows
- Accent color picker (4 swatches)
- Sign-out button

---

## 🧭 Navigation Layout

### Sidebar (264px wide)
- Logo at top
- Vertical nav list (8 items)
- Active item: gradient background + teal border
- Current mood widget at bottom

### Now-playing bar (floating)
- Appears when any sound is playing
- Pill-shaped, centered at bottom
- Animated wave bars + sound count

---

## 🎬 Animations
```
breathe:   scale 1 → 1.12 over 6s ease-in-out
pulse-ring: scale 0.95 → 1.08 over 3.2s
wave-bar:  scaleY 0.4 → 1 over 1s
drift:     translate + scale for aurora blobs (18s)
fade-in:   opacity + translateY on screen change
```

---

## 🔊 Audio Generation (Technical Note)

Serenity uses the **Web Audio API** to procedurally generate ambient sounds in the browser — no audio files required. Each sound has parameters:
- Noise types: pink, brown, filtered white noise
- Binaural beats: two oscillators with small frequency difference
- Tones & chords: sine oscillators with detuning
- LFO modulation for ocean waves

To recreate the UI, focus on the visual representation of playback — animated wave bars, pulsing circles, and the gradient aesthetic are the signature visual language.

---

## 📱 Responsive Breakpoints
- Desktop: 1280px+ (full layout)
- Tablet: 768–1279px (2-column grids)
- Mobile: < 768px (single column, collapsed sidebar)

---

**Tip:** To get started in Figma, create a 1440×900 frame with `#0a0e1a` fill, then layer the sidebar + main content area. Use the gradient and color tokens above to maintain consistency across all 10 screens.
