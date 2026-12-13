# Stavroula & Manolis — Syros Wedding / Σταυρούλα & Μανώλης

Sunday, 5 September 2027, 17:00 Greek time (UTC+03:00).

## Run locally

From the project directory:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Or use VS Code Live Server.

## Languages

Greek is the default on a first visit. The ΕΛ / EN controls in the sticky header change the text in place and save the visitor's choice in localStorage. All three island guide categories, accessible labels, the browser title and countdown are localized. No external translation service or dependencies.

To edit the text, edit the Greek content and its corresponding `data-en` attribute in `index.html`. Elements containing multiple direct text nodes use `data-en-parts`, an array of `[index, English text]` pairs. `data-en-label` holds English accessibility labels. Keep names and English hotel names as appropriate. For the dress-code description, search for `add description` and update both the Greek and English strings. The dress code is Summer Chic.

## Photographs

Place photos in assets/images/ as photo-1.jpg, photo-2.jpg, photo-3.jpg. The existing background placeholders remain until photos are added. Keep your own photos when copying this update.

## Deployment

Copy the updated files into your existing repository (do not delete .git or personal assets). Test locally, then git add, commit, and push to the GitHub Pages publishing branch. RSVP, church/reception venue names and story are placeholders. Do not commit any private guest lists or credentials.
