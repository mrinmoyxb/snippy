# Snippy frontend

Snippy is a Next.js App Router frontend. Start it with `npm install` followed by `npm run dev`.

The URL form currently validates the address in the browser and adds a local preview row. In `app/page.jsx`, replace the local `setLinks` block in `shorten()` with a request to your backend, and use the API response to populate the row. The copy action currently previews `https://snippy.link/{alias}`; point that at the domain your backend issues.

The browser only accepts HTTP and HTTPS URL schemes and does not fetch submitted destinations. Keep canonical URL validation, alias uniqueness, abuse controls, redirect safety, and authorization on the backend. The Content Security Policy currently permits same-origin connections; add your API origin to `connect-src` if the backend is hosted separately. The development policy allows `unsafe-eval` for the Next.js development server; production does not.
