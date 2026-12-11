# Si-Go Lanka website

Plain HTML, CSS and JavaScript. No build step, so it's ready for Vercel.

## Before going live
1. **WhatsApp / phone number:** already set to +94 70 798 1050. To change it later, find and replace `94707981050` (links and form) and `+94 70 798 1050` (displayed text) in all files.
2. **Email:** already set to sigolankaa@gmail.com. To change it later, find and replace it in all files.
3. **Photos:** the photos in `images/` are free placeholders from Wikimedia Commons (credits are in `images/IMAGE-CREDITS.txt`). To swap a photo, save your own image under the same file name (for example `images/hero-beach.jpg`). Landscape images about 1600px wide work best.

## Files
- `index.html`, `services.html`, `hotels.html`, `about.html`, `contact.html`: the pages
- `css/style.css`: all styling. Brand colours are at the top (`--yellow`, `--amber`, `--charcoal`)
- `js/main.js`: mobile menu, animations, and the booking form that sends to WhatsApp
- `images/`: logo, favicon and photos

## Deploy on Vercel
Push this folder to a GitHub repo and import it in Vercel (framework preset: "Other"), or run `npx vercel` in this folder.
