# Stavroula & Manolis — Syros Wedding / Σταυρούλα & Μανώλης

Sunday, 5 September 2027, 17:00 Greek time (UTC+03:00).

## Run locally

From the project directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Or use VS Code Live Server.

## Languages

Greek is the default on a first visit. The Greek / UK flag controls in the sticky header change the text in place and save the visitor's choice in localStorage. All three island guide categories, accessible labels, the browser title and countdown are localized. No external translation service or dependencies.

To edit the text, edit the Greek content and its corresponding `data-en` attribute in `index.html`. Elements containing multiple direct text nodes use `data-en-parts`, an array of `[index, English text]` pairs. `data-en-label` holds English accessibility labels. Keep names and English hotel names as appropriate. For the dress-code description, search for `add description` and update both the Greek and English strings. The dress code is Summer Chic.

## Photographs

This version is intentionally photo-free. The landing page uses only CSS gradients; no picture files or placeholders are required. The empty assets/images directory is retained for future use.

## Deployment

Copy the updated files into your existing repository (do not delete .git or personal assets). Test locally, then git add, commit, and push to the GitHub Pages publishing branch. RSVP, church/reception venue names and story are placeholders. Do not commit any private guest lists or credentials.

## Background and flags

The landing page uses a full-width Aegean-blue / stone-white gradient. Stone white (#F1EEE7) replaces the original ivory throughout the theme, while the story chapter uses light limestone (#EAE5DC). The blue section backgrounds remain unchanged. The flags have no visible border or background; the active flag is fully opaque and the inactive one is dimmed. Keyboard focus remains visible.


## Single-column layout (V7)

Ceremony, reception and dress code are stacked vertically on all screen sizes. The island guide cards are also stacked within each of the existing three tabs. Content cards share a maximum width of 700px. Navigation, language controls and countdown retain their existing layouts.

## Dress code (V8)

Removed colour swatches and their explanatory note. Summer Chic and the bilingual description placeholder remain.
