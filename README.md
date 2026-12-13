# Riyara Boutique website

A static website (HTML, CSS, JavaScript). It needs no build step, database or server code, so any web host can serve it.

## Files

```
index.html            the homepage
404.html              "page not found" page
css/styles.css        all styling (colours are the variables at the top)
js/data.js            products, prices, categories, photos, WhatsApp number, address, Instagram  <- edit this
js/app.js             hero slideshow, shop filters, rails, quick view, bag, forms
images/logo.svg       logo (Riyara arch mark + wordmark, gold on wine)
images/products/      put product photos here (see README.txt inside)
favicon.svg, site.webmanifest, robots.txt, sitemap.xml
```

## Before going live

1. **WhatsApp and contact details.** Open `js/data.js` and replace the sample `whatsapp`, `phone` and `email` values in `SITE`. Also update the phone in the `<script type="application/ld+json">` block in `index.html`.
2. **Products.** Edit the `PRODUCTS` list in `js/data.js`: name, category, fabric, price and tag (`New`, `Bestseller`, `Bridal`).
3. **Photos.** The sample photos load from the Unsplash image CDN (Unsplash licence): in `js/data.js` they are written as `u:<photo-id>`, and in `index.html` as full `images.unsplash.com` links. Replace them with your own photography before launch: put your photos in `images/products/` and change the `img:` value on each product in `js/data.js` to e.g. `images/products/rose-lehenga.jpg`; hero and section photos are the `<img src>` links in `index.html`. Use JPEGs about 1000 px wide and under 300 KB. If a photo is missing, a branded placeholder is shown.
4. **Domain.** Replace `www.riyaraboutique.in` in `robots.txt` and `sitemap.xml` with your real domain.
5. **Newsletter (optional).** Create a form at Formspree, Mailchimp or similar and paste its URL into `SITE.newsletterAction`. Until then the form only shows a thank-you message.

## How ordering works

Customers add items to the bag (saved in their browser), then tap **Order on WhatsApp**. WhatsApp opens with the item list and total ready to send to your number. The custom design form works the same way. You need no payment gateway to start. You can add Razorpay or move to Shopify later.

## Hosting options

- **Netlify (free):** sign in at netlify.com, open "Add new site", choose "Deploy manually" and drag the whole `riyara-boutique` folder in. Connect your domain under Domain settings.
- **GitHub Pages (free):** create a repository, upload the folder contents, then enable Pages under Settings → Pages.
- **cPanel / shared hosting (Hostinger, GoDaddy, BigRock…):** open File Manager, go to `public_html`, upload the zip and extract it there so that `index.html` sits directly inside `public_html`.

To preview on your computer, double-click `index.html`, or run `npx serve .` in this folder.
