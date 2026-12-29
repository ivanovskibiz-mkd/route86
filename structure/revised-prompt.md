# Route86 website revision prompt

Revise the existing four-page React website for Route86 Biker Bar and Cafe in Kumanovo, Macedonia. Preserve the exact routes (Home, Menu, Our Story, Contact), the content and menu prices from `plan.md`, the existing Route86 logo, the provided venue gallery images, and full Macedonian, English, and Serbian translations. Do not add a reservation feature or invented address.

## Visual direction

- Use a near-black cinematic background with Route86 red, aged gold, and warm cream.
- Use Inter for UI and body text; pair it with a more luxurious, non-italic editorial serif such as Bodoni Moda for headings. Use bold weight on major headings and important labels, not all body text.
- Keep the feel serious, local, editorial, and welcoming—not generic biker-bar styling.
- Use Tailwind CSS for responsive utility styling alongside a small amount of custom CSS for the design system and motion.

## Header and Home

- On desktop, build a three-column header: logo at left (links Home), Menu/Our Story/Contact centered, globe-icon language switcher at right.
- The globe opens a dropdown with Macedonian, English, and Serbian. On mobile, use a compact full navigation menu containing the links and languages.
- Make the supplied video cover the entire Home viewport, including behind the static header and footer. Use no hero image. Keep a subtle readability overlay so the video remains clearly visible.
- Center the eyebrow, heading, body copy, short “place for everybody” message, and View menu button in the hero area below the header.
- Preserve the supplied Home heading and call to action in every language.

## Entry motion

- Show a branded, approximately 750 ms Route86-logo intro on the first visit of each browser session, then reveal the site. Keep the motion restrained: a small logo reveal with simple rule accents. Do not replay it on internal navigation. Skip it when reduced motion is requested.

## Remaining pages and layout

- Preserve the viewport-contained, non-scrolling page layout; long menu categories may scroll inside their own panel.
- Keep the Menu category carousel/switcher with one category visible at a time, including touch swipe support.
- Preserve the original Our Story content and improve only visual presentation and gallery interaction.
- Keep Contact limited to Route86 Biker Bar and Cafe, Kumanovo, Macedonia, hours 09:00–24:00, Instagram @route86.kumanovo, and a map area. Do not imply a precise street location.
- Keep the footer at the bottom of the layout, never fixed over content.
- Check desktop and mobile sizes for clipping, overflow, legibility, and accessible controls. Run the production build.
