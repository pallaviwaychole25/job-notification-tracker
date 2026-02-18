# KodNest Premium Build System
## Design System Documentation

---

## Design Philosophy

**Calm. Intentional. Coherent. Confident.**

This is a serious B2C product company design system. Not flashy, not loud, not playful, not hackathon-style.

---

## Color System

```
Background:    #F7F6F3  (off-white)
Primary Text:  #111111  (near black)
Accent:        #8B0000  (deep red)
Success:       #2D5016  (muted green)
Warning:       #8B6914  (muted amber)
Border:        #D4D2CC  (subtle gray)
Surface:       #FFFFFF  (white)
```

**Maximum 4 colors across entire system.**

---

## Typography

**Headings:** Crimson Pro (serif), large, confident, generous spacing
**Body:** Inter (sans-serif), 16–18px, line-height 1.7
**Max width for text blocks:** 720px

**Sizes:**
- H1: 48px
- H2: 32px
- H3: 24px
- Body: 16px
- Body Large: 18px
- Small: 14px

---

## Spacing System

**Consistent scale only:**
- XS: 8px
- SM: 16px
- MD: 24px
- LG: 40px
- XL: 64px

**Never use random spacing like 13px, 27px, etc.**

---

## Global Layout Structure

Every page follows:

```
[Top Bar]
↓
[Context Header]
↓
[Primary Workspace (70%) + Secondary Panel (30%)]
↓
[Proof Footer]
```

### Top Bar
- Left: Project name
- Center: Progress indicator (Step X / Y)
- Right: Status badge (Not Started / In Progress / Shipped)

### Context Header
- Large serif headline
- 1-line subtext
- Clear purpose, no hype language

### Primary Workspace (70% width)
- Main product interaction
- Clean cards, predictable components, no crowding

### Secondary Panel (30% width)
- Step explanation (short)
- Copyable prompt box
- Buttons: Copy, Build in Lovable, It Worked, Error, Add Screenshot
- Calm styling

### Proof Footer (persistent bottom)
- Checklist style: □ UI Built □ Logic Working □ Test Passed □ Deployed
- Each checkbox requires user proof input

---

## Components

### Buttons
- Primary: Solid deep red (#8B0000)
- Secondary: Outlined
- Same hover effect everywhere
- Border radius: 4px

### Inputs
- Clean borders
- No heavy shadows
- Clear focus state (border changes to text color)

### Cards
- Subtle border
- No drop shadows
- Balanced padding (24px)

### Status Badges
- Not Started: Gray background
- In Progress: Amber background
- Shipped: Green background

---

## Interaction Rules

**Transitions:** 150ms ease-in-out
- No bounce
- No parallax
- No animation noise

---

## Error & Empty States

**Errors:**
- Explain what went wrong
- Provide how to fix
- Never blame user

**Empty States:**
- Provide next action
- Never feel dead

---

## Usage

Import the design system:

```jsx
import '../design-system/index.css';
import {
  TopBar,
  ContextHeader,
  MainContent,
  PrimaryWorkspace,
  SecondaryPanel,
  SecondaryPanelSection,
  ProofFooter,
  Button,
  Input,
  Card
} from '../design-system/components';
```

---

## Principle

**Everything must feel like one mind designed it. No visual drift.**
