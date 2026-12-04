# Le Sitara – Heritage Courtyard Homestay

Vanilla HTML/CSS/JS + Supabase. No build step: open `index.html` or serve the folder (`npx serve`).

## Status
- Phases 1–3 done (design system, homepage, About, Rooms, Room details, Explore, Blog, Booking, Contact).
- Remaining: Supabase schema + RLS, admin dashboard, sitemap/robots, testing. Room prices, distances and blog text are placeholders until admin exists.

## Assets to add (hero)
Images (WebP, 1920×1080): `assets/images/hero/exterior.webp`, `room.webp`, `fountain.webp`, `courtyard-poster.webp`, `nature-poster.webp`; `assets/images/gallery/courtyard.webp`.
Videos (MP4, ≤720p, under ~4 MB, muted): `assets/videos/courtyard.mp4`, `nature.mp4`. Missing media falls back to a green gradient.

## Open items
- Set the Instagram URL in `js/main.js` (`SITARA.instagram`).
- Room inventory discrepancy: listed counts (6+6+3+4+4) = 23 before Tiny Rooms, but 22 are advertised. Rooms will be admin-editable and the dashboard will flag any mismatch; confirm the true counts.
- Distances to tourist places are not filled in; they will be admin-editable.
- Supabase keys go in `js/supabase.js` (anon key only, never the service-role key).
