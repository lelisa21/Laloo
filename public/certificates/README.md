# Certificate proofs

All proof images are named after what they actually show and listed in
`src/data/content.js` under `CREDENTIALS`. Each entry has a `group` field:

- `"certificate"` — official certificates shown first on `/cert-blogs`.
- `"other"` — events, scans and project presentations shown in the gallery below.

`CERTIFICATE_PROOFS` and `OTHER_PROOFS` are derived from that field, so the page
keeps the two collections separate.

| File | Group | What it shows |
| --- | --- | --- |
| `alx-professional-frontend.jpg` | certificate | ALX Professional Front-End Development |
| `alx-frontend-web-development.jpg` | certificate | ALX Front-End Web Development |
| `alx-freelance-academy.jpg` | certificate | ALX Freelancer Academy |
| `gdg-node-express-track.jpg` | certificate | GDG AASTU Node/Express track |
| `accessibility-hackathon-2026.jpg` | certificate | Accessibility Hackathon 2026 participation |
| `swenetix-internship.jpg` | certificate | SWENETIX internship |
| `gdg-hackathon-first-place.jpg` | certificate | GDG AASTU hackathon, 1st place |
| `gdg-tech-fest.jpg` | other | GDG AASTU Tech Fest |
| `gdg-community.jpg` | other | GDG chapter activity |
| `credential-scan-01.jpg` | other | Additional proof scan |
| `credential-scan-02.jpg` | other | Additional proof scan |
| `note-good-afternoon.jpg` | other | Additional saved screenshot |

## Adding or changing a proof

1. Put the image in this folder with a descriptive name.
2. Add or edit its entry in `CREDENTIALS` in `src/data/content.js`:

```js
{
  group: "certificate", // or "other"
  issuer: "ALX",
  title: "Front-End Web Development",
  caption: "4-month programme · 21 Jan 2026",
  src: "/certificates/alx-frontend-web-development.jpg",
  alt: "ALX Front-End Web Development certificate",
}
```

Images are lazy-loaded and open full-size on click. If a file goes missing, that card
shows a "proof unavailable" placeholder instead of a broken image.
