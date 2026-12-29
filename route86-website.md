# Route86 website implementation

The project has four React routes: Home, Menu, Our Story, and Contact. The site uses Tailwind CSS for layout and components, with a small global stylesheet for theme tokens, video layering, internal scrollbars, focus outlines, and restrained motion. The supplied venue media lives under `src/assets/media/`; unused legacy static CSS and JS were removed.

The logo links Home. Desktop navigation uses three columns; mobile navigation is compact. The language switcher supports English, Macedonian, and Serbian. The Home video fills the viewport, and a branded intro plays on each refresh except when reduced motion is requested. The Menu uses two synchronized sliders: a category track and a matching drink-list panel, with carousel controls, keyboard arrows, touch swipes, pagination, and internal item scrolling.

Accessibility includes semantic landmarks, a skip link, labelled controls, visible keyboard focus, Escape dismissal, language button state, and reduced-motion handling.

Verification: production build, editor diagnostics, and desktop/mobile viewport overflow checks.
