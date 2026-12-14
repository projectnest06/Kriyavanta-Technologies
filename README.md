# Kriyavanta Technologies

Business website for an independent software development studio in Tumakuru, Karnataka. The site uses Next.js App Router, React, TypeScript and Tailwind CSS. Manrope and Inter are served locally.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run these checks before a release.

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

## Update content

- Edit the studio and founder details, contact links and development process in [business.ts](src/data/business.ts).
- Edit services and enquiry options in [services.ts](src/data/services.ts).
- Edit case studies and capture details in [projects.ts](src/data/projects.ts). Put public screenshots in the matching folder under `public/projects/` and update their paths, dimensions, captions and alt text. The preview component uses a labeled placeholder when a screenshot is missing.
- Update the wordmark in [brand.tsx](src/components/ui/brand.tsx) and the site icon in [icon.svg](src/app/icon.svg) when supplying final logo artwork.
- Review the [privacy page](src/app/privacy/page.tsx) when the enquiry flow, hosting or data handling changes.

The PTJ Travels screenshot shows the genuine empty booking import form with application data requests disabled during capture. The ProjectNest screenshot shows its public catalog. The dashboard screenshot shows the sign-in screen rendered from the public repository with the form fields cleared. Review replacement images for customer, driver and financial information before adding them.

The enquiry form validates input in the browser. It opens a WhatsApp draft for the visitor to review and send. The site has no enquiry storage or mail backend.

## Deploy

Use a commercial Node.js hosting plan or a self-managed Node.js server that can run the Next.js production server. Typical commands are `npm ci`, `npm run build` and `npm start`. On a self-managed server, put an HTTPS reverse proxy in front of Next.js. [Next.js self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting).

Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin before building. See [.env.example](.env.example) for the variable name. The build uses it for canonical and Open Graph URLs, the organization identity, and sitemap entries. Builds without this setting disallow indexing and return an empty sitemap. After deployment, verify the canonical tags, `/robots.txt`, `/sitemap.xml`, contact details, and the WhatsApp handoff on the production domain.
