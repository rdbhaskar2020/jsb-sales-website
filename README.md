# JSB Sales Corporation website – first draft

A responsive static website starter for JSB Sales Corporation.

## Files
- `index.html` – page content and sections
- `styles.css` – responsive industrial-style design
- `script.js` – mobile navigation, product enquiry selection and email enquiry form

## Preview locally
Open `index.html` in a modern browser.

## Deployment
This is a static site and can be deployed on Cloudflare Pages. Connect the GitHub repository and use the following build settings:
- Framework preset: None
- Build command: leave blank
- Build output directory: `/` (or `.` if requested)

The enquiry form opens the visitor's email application with a prepared message addressed to `support@jsbsales.in`; it does not silently send email. A server-backed form can be added later if required.

## Important before launch
- Confirm company address, phone/WhatsApp number, logo and brand portfolio.
- Replace the typographic JSB placeholder mark with the approved company logo.
- Add genuine product images and verified product descriptions / technical documents.
- Configure CMS authentication and test it before enabling self-service product editing.
- Preserve existing GoDaddy email DNS records when connecting the domain.
