# Route86 website implementation

The project has four React routes: Home, Menu, Our Story, and Contact. The site uses Tailwind CSS for layout and components, with a small global stylesheet for theme tokens, video layering, internal scrollbars, focus outlines, and restrained motion. The supplied venue media lives under `src/assets/media/`; unused legacy static CSS and JS were removed.

The logo links Home. Desktop navigation uses three columns; mobile navigation opens as a centered, full-screen panel with large uppercase links and no numbering. The language switcher sits beside the mobile navigation button and supports English, Macedonian, and Serbian. UI icons use Phosphor consistently. The Home video fills the viewport, and a branded intro plays on each refresh except when reduced motion is requested. On desktop, the Menu presents nine centered, rounded zig-zag cards aligned with the Story and Contact content width; each 4:5 illustration is a clean image without duplicate overlaid category text. Product lists begin at the top, and categories with eight or more products use two columns at large widths. On mobile, it uses a no-vertical-scroll booklet carousel: poster, then one or more top-aligned list slides per category, with swipe, arrow buttons, keyboard arrows, and a category dropdown. Mobile posters are prefetched after the initial image to make switching faster. Poster imagery stays separate from translated HTML headings and product lists. Story and Contact use alternating editorial image-and-text sections. The page shell and footer stay within the viewport while longer desktop pages scroll internally.

The separate `social/instagram-menu/` folder contains 13 Instagram-ready Macedonian menu posters at 1080 × 1350 px. They are generated from the same menu data with `npm run social:menu` and are not imported by the website.

Accessibility includes semantic landmarks, a skip link, labelled controls, visible keyboard focus, Escape dismissal, language button state, and reduced-motion handling.

Verification: production build, editor diagnostics, and desktop/mobile viewport overflow checks.
