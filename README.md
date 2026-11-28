<<<<<<< HEAD
# Izevbizua Erhun Foundation website

A static 5-page website (no build step). Open `index.html` in a browser, or upload the whole folder to any web host (Netlify, Vercel, cPanel, GitHub Pages).

| Page | File |
| --- | --- |
| Home (with News & Events) | `index.html` |
| About Us (with Partnership) | `about.html` |
| Programmes (children's programmes, outreach, 13 development initiatives) | `programmes.html` |
| Get Involved & Donate | `get-involved.html` |
| Contact Us | `contact.html` |

## Adding real photos

Every photo slot shows a coloured placeholder until a real image exists. Save photos into `assets/img/` with these names (JPG, about 1600px wide, compressed):

- Home: `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg`, `welcome.jpg`, `welcome-2.jpg`
- About: `about.jpg`, `about-2.jpg`, `partnership.jpg`
- Programmes gallery: `gallery-1.jpg` to `gallery-6.jpg`
- Get Involved: `volunteer.jpg`

Use only photos the Foundation took or has permission to use, with consent for any children shown.

## Automatic features

- **Next outreach date and countdown** are calculated automatically (third Saturday of each month, 10:00 AM Nigeria time).
- **Upcoming events** on the Home page list the next three outreach dates automatically.
- **Contact form** opens WhatsApp (+43 664 815743) with the visitor's message filled in. To receive messages by email instead, connect a form service such as Formspree.
- **Copy button** on the bank account number.

## Adding news / outreach reports

`index.html` has a commented-out card template in the News & Events section. Copy it, then change the photo, date, description and highlights.

## Local preview

```bash
python -m http.server 5510
```
Then open http://localhost:5510
=======