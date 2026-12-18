# Ghnaim Fitness: Coaching Portfolio Website

## Overview

This is a one-page portfolio website for **Anas Ghnaim**, a fitness coach offering online and in-person coaching. Its job is to build trust and get visitors to apply for coaching.

- **Site title:** Gh fitness
- **Meta description:** "Your first website to know everything about fitness to change yourself and your life"
- **Main message:** Transform Your Body in 90 Days
- **Target audience:** busy professionals who want to get leaner, stronger and more confident
- **Language:** English
- **Status:** about 90% complete

## About the coach

- 3+ years of training experience
- Grew from hands-on coaching into leadership roles in PT-focused gyms
- Natural athlete who combines real-world experience with evidence-based training
- Creates fitness content with over 300K views, sharing practical, no-nonsense advice

| Stat | Value |
| --- | --- |
| Years of experience | 3+ |
| PT clients | 20+ |
| Coaching sessions | 50+ |
| Online clients | 35+ |

**Certifications**

- NASM Certified Personal Trainer
- Liverpool Certified Nutritionist

## Page structure (in order)

1. **Navbar** (fixed): logo and links to About, Plan, Transformations and Meet Your Coach. It darkens on scroll and becomes a slide-in sidebar below large screens.
2. **Hero:** full-screen background photo with a dark overlay.
   - Label: "Online Fitness Coaching"
   - Headline: "Transform Your Body in 90 Days"
   - Text: "Personalized training and nutrition programs designed to help busy professionals get leaner, stronger, and more confident."
   - Buttons: "Start Your Transformation" and "View Transformations"
3. **About Me:** biography, four stat cards and two certification cards.
4. **Why I am the chosen one?** (the "Plan" link), with three cards:
   - **No extreme diets:** a custom nutrition plan built around foods the client likes, with no starvation.
   - **Training with expert guidance:** workouts matched to the client's level and equipment, at home or in the gym, with a video tutorial by the coach for each exercise.
   - **Check-ins and full support:** weekly follow-up, adjustments and messaging at any time.
5. **Transformations:** auto-playing, looping carousel of client results. Subtitle: "Real transformations from real people who trusted the process".
6. **Meet Your Coach:** short intro video about the coaching philosophy.
7. **Start Your Transformation:** an "Apply for Coaching" button that opens a popup with these contact options:
   - Instagram: https://www.instagram.com/ghnaim_fitness/
   - WhatsApp: https://wa.me/962788640391
   - Email: ghnaimanas20@gmail.com

## Design

| Role | Color |
| --- | --- |
| Primary (section backgrounds) | Charcoal `#111111` |
| Accent (headings, buttons, borders) | Gold `#cc9a5a` |
| Body text on dark | Light grays |
| Headline text | White `#ffffff` |

- Premium, dark, gym-inspired look with gold accents
- Centered section headings with a short gold underline
- Rounded cards and pill-shaped buttons
- Subtle hover effects: scale up, glow and border highlight
- Responsive on mobile, tablet and desktop

## Tech stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4 (theme colors defined in `app/globals.css`)
- Embla Carousel with autoplay
- Framer Motion
- Lucide React icons

```
app/
  layout.tsx            Metadata and navbar
  page.tsx              Section order
  globals.css           Colors and theme
components/
  navbar.tsx
  hero.tsx
  aboutMe.tsx
  whyMe.tsx
  transformations.tsx
  meetYourCoach.tsx
  contact.tsx
  featuers.tsx          Animated "Premium Coaching Services" block (not on the page yet)
public/images/          Logo, hero and transformation photos
```

Run locally with `npm install` and then `npm run dev`, and open http://localhost:3000.

## What still needs work

- **Intro video:** the page expects `public/coach-intro.mp4`, which has not been added yet.
- **Transformation photos:** all four slides show the same image (`tran3.png`).
- **Client feedback section:** planned but not built.
- **Services block:** `featuers.tsx` (Personalized Training, Nutrition Plans, Online Coaching) is built but unused. If added, it needs its own `id`, because it shares `id="plan"` with the "Why" section.
- **Navbar:** the underline hover effect does not work (the link is missing the `group` class).
- **Colors:** `tailwind.config.js` defines a second gold (`#D4AF37`) that differs from the one in `globals.css`. Use `#cc9a5a`.
