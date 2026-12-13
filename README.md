# Wedding website — Phase 1: Syros theme

Open this folder in VS Code. In the terminal, run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Stop the server with Ctrl+C.

Edit index.html to replace the placeholder names, date and text (location is now Syros, Greece). Edit the CSS variables at the top of style.css to customise the palette.

To add photos, put JPEGs named photo-1.jpg, photo-2.jpg and photo-3.jpg in assets/images. Refresh the browser. After replacing the placeholders, remove their figcaptions from index.html, and use meaningful accessible alt text (e.g. replace background photos with img elements if they convey important information).

The Story and RSVP sections are placeholders only; Wedding Details uses temporary venue names; there is no backend or submission functionality. No external resources or services are used. The wedding date is Sunday, 5 September 2027 at 17:00 Greek local time. The noindex tag is intentional during development; revisit it before public deployment.

## Discover Syros update

The new Discover Syros section has three tabs (areas, accommodation, activities), styled in the existing Aegean palette. Edit the cards in index.html to personalise them. guide.js handles tab switching and keyboard navigation. All recommendations remain visible if JavaScript is disabled. Maps and hotel links open external websites; no external resources load automatically. Hotel availability, prices and wedding arrangements are not verified; replace general suggestions with your own preferred properties when known.

To update an existing copy, back up your files first, then replace index.html and style.css and add guide.js in the same folder. Keep your existing assets/images folder. If you have personalised HTML or CSS already, merge those edits instead of overwriting them.

## Sticky navigation / ScrollSpy

The main menu stays at the top and the active link follows the current chapter. Native hash links still work and the page remains one continuous document. navigation.js updates aria-current and the active class, and measures the header to keep anchored headings visible on mobile and desktop. The Home chapter includes the welcome section until Details begins. Discover Syros retains its internal tabs.

For an existing personalised copy, append the sticky chapter navigation CSS block to your style.css, add navigation.js and its deferred script tag just before </body>, and move id="home" from main to the hero section. Keep your existing images and personalised content.


## Countdown, dress code and gifts

The countdown appears immediately below the hero, within the Home chapter. It reads the wedding date from the `time` element with id `wedding-date` in index.html. The confirmed wedding date is **Sunday, 5 September 2027**. The countdown targets the confirmed ceremony time of 17:00 in Greece (UTC+03:00). To change it, edit both the `datetime` value (include the correct Greece UTC offset for the date) and the human-readable text in the same element. Update the footer year too if needed. The timer stops at zero. No network service is required.

The dress-code section sits inside Wedding Details. Summer Elegance and the optional palette are illustrative suggestions, not a confirmed dress code. Edit the text or remove the swatches as desired.

Gifts is a new top-level chapter between Discover Syros and RSVP. The wording is intentionally optional and no bank or payment details are included. Sticky navigation highlights Gifts automatically. The island guide tabs remain unchanged.

To update a personalised local copy: back up your project; merge the changes in index.html and style.css, and add countdown.js and its deferred script tag. Keep your local images, names, date and any edits. If you have not personalised the previous version, replace index.html and style.css and add countdown.js; leave guide.js and navigation.js as they are.

## Wedding date and venues

X Church and Y Establishment are temporary venue labels. Replace with actual names, addresses, confirmed times and map links when available. Update index.html and style.css, preserving photos and personal edits.
