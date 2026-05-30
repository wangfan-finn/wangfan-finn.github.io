# Stitch Prompt — Personal Website Prototype

Use this prompt as-is (or paste the **Prompt block** below) in Stitch to generate a high-fidelity UI prototype.

---

## Prompt block (copy from here)

Design a **personal portfolio website prototype** in the style of **Apple Liquid Glass Sea Breeze** (frosted glass, soft depth, ocean-air calm, premium minimalism). Output a **clickable multi-section prototype** with **no photographic images**—no profile photos, avatars, stock photos, or hero photography. Use **abstract placeholders** only: initials in a glass circle, empty image frames with subtle gradient fills, icon glyphs, or labeled “Image placeholder” blocks.

### Product goal
- **Purpose:** Personal homepage + portfolio showcase.
- **Audience feel:** Calm, premium, natural, immersive—like standing by quiet sea air at dawn.

### Information architecture
Build **one scrolling landing page** with **four primary sections**, plus clear wayfinding:

| Section | ID anchor | Content focus (placeholder copy OK) |
|--------|-----------|-------------------------------------|
| **Home** | `#home` | Hero headline, one-line tagline, primary CTA (e.g. “View projects”), secondary CTA (e.g. “About me”). No photo—use a glass **avatar placeholder** (monogram or abstract shape). |
| **About Me** | `#about` | Short bio, values or focus areas (2–3 cards), optional timeline or “what I do” bullets. |
| **Projects** | `#projects` | 3–6 project cards: title, 1–2 line description, tech tags, links (“Live”, “GitHub”) as text buttons. Card thumbnails = **gradient placeholders**, not screenshots. |
| **Contact Me** | `#contact` | Email/social links, minimal contact form (name, email, message, send)—glass inputs. |

### Navigation
- **Placement:** Top bar; **primary nav links aligned to the top-right** (Home, About Me, Projects, Contact Me).
- **Brand/logo:** Top-left text mark or abstract mark (no logo image file).
- **Behavior:** Clicking a nav item **smooth-scrolls** to the section; show **active section** state on the current link.
- **Mobile:** Collapse to a hamburger or sheet menu; preserve glass styling.

### Visual style — Liquid Glass Sea Breeze
- **Overall:** Ultra-minimal layout, generous whitespace, soft rounded corners (16–24px on cards), thin hairline borders with low opacity.
- **Glass treatment:** Frosted panels (`backdrop-blur`), subtle inner highlight, soft outer glow, layered depth—cards float slightly above the gradient background.
- **Background:** Full-page **smooth vertical gradient**: `#FFFFFF` → `#EAF6FF` → `#DFF7F5`. Optional very subtle animated “sea haze” bands (describe in notes, keep static in frames if needed).
- **Color system (strict):**
  - **Primary — Ocean Blue:** `#5BA4E6` (buttons, key links, focus rings)
  - **Secondary — Seafoam Green:** `#8FD6C9` (chips, secondary buttons, dividers)
  - **Accent — Sunlight Gold:** `#F8D98A` (badges, highlights, sparing accents)
  - **Highlight — Aqua Glow:** `#7EE3D8` (hover glows, active nav, micro-accents)
  - **Text — Deep Navy:** `#183B56` (headings, body); muted body at ~70% opacity of same hue
- **Typography:** System-like sans (SF Pro / Inter style). Clear hierarchy: display hero, H2 section titles, body, captions. No decorative script fonts.

### Motion & interaction (annotate in prototype)
Prototype should **imply** these behaviors in interaction notes or variant states where Stitch supports it:

| Trigger | Effect (slow, continuous, organic, physics-inspired) |
|--------|--------------------------------------------------------|
| **Hover** | Highlight flows across glass edge; slight refraction/shift in border luminance; card lifts 2–4px with softer shadow. |
| **Mouse move** | Gentle “light ray” follows cursor on hero glass panel; faint parallax on background haze; optional subtle liquid shimmer on large glass surfaces. |
| **Scroll** | Sea-level horizon line shifts slowly; sea mist layers part; section content fades/slides up into view; light **parallax** between background gradient and foreground cards. |
| **Click / tap** | Soft water-ripple from click point on buttons; liquid-like radial expand on primary CTA; muted haptic-style visual feedback (brief scale 0.98→1). |
| **Loading** | Full-screen or inline loader: **liquid glass** morphing blob or filling glass bar—no spinners-only flat UI. |

Keep all motion **slow and restrained**—never bouncy or arcade-like.

### Layout guidance by section
1. **Home:** Center-left or split hero—headline + CTAs left, large glass placeholder panel right (abstract wave or monogram, not a person photo).
2. **About Me:** Two-column on desktop—narrative left, skill/focus glass cards right.
3. **Projects:** Responsive grid of equal-height glass cards; consistent tag row under each title.
4. **Contact:** Split—contact info + social icons left, form in a single glass card right.

### Components to include
- Glass **navbar** (sticky or fixed on scroll)
- Glass **footer** with copyright and repeat nav or social links
- Primary / secondary **buttons** (filled ocean blue vs outlined seafoam)
- **Project card**, **skill chip**, **form field**, **text link** states: default, hover, focus, disabled
- Optional: one **testimonial or quote** block with text only (no faces)

### Explicit constraints
- **Do not** use real photos, illustrations of people, Unsplash imagery, or device mockups with screenshots.
- **Do not** use dark mode unless a second variant is requested—default is light sea-breeze gradient.
- **Do not** clutter with heavy borders or sharp corporate blues outside the palette above.
- **Do** keep copy in **English** placeholder lorem or realistic portfolio labels.
- **Do** show desktop (1440px) and mobile (390px) key frames if Stitch allows multiple artboards.

### Deliverable expectation
A polished **UI prototype** ready for handoff to React implementation: clear section order, nav map, color tokens labeled on a small style panel or in notes, and interaction annotations for glass hover, scroll parallax, and ripple click—**Apple Liquid Glass Sea Breeze** aesthetic throughout.

---

## Short version (if character limit applies)

Personal portfolio prototype, **Apple Liquid Glass Sea Breeze**: frosted glass UI on gradient `#FFFFFF`→`EAF6FF`→`DFF7F5`. Colors: primary `#5BA4E6`, secondary `#8FD6C9`, accent `#F8D98A`, highlight `#7EE3D8`, text `#183B56`. Sections: Home, About Me, Projects, Contact. **Top-right nav**, smooth scroll. **No photos/avatars**—placeholders only. Minimal, calm, premium. Interactions: slow glass hover lift, scroll parallax & mist, cursor light on glass, click water ripples, liquid-glass loader. Desktop + mobile. English placeholder copy.
