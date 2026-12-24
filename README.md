# Anubhav Sharma: portfolio

React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Run it

Needs Node.js 20.19 or newer (22.12 or newer on version 22).

```bash
npm install
npm run dev       # local site with live reload
npm run build     # finished site in dist/
npm run preview   # look at the finished site locally
npm run lint      # check the code
```

## Fill in before publishing

All the text is in `src/data/portfolio.js`. Values still [in square brackets] stay hidden on the site until you replace them.

| What | Where |
| --- | --- |
| Internship and training dates | `period` under `experience` |
| Site address | `VITE_SITE_URL` in `.env`. Search engines and link previews use it |

The WhatsApp button uses `profile.whatsapp` and `profile.whatsappMessage`.

To replace the resume, put the new PDF in `public/` and set `profile.resume` to its name.

## Add a project

Copy the first object in `projects` and change its values. For the picture, use either:

- `image`: a file in `public/`, e.g. `'projects/my-app.png'`
- `architecture`: a diagram drawn from data, as in the first project

The Live demo button appears only when `liveDemo` has a link. Set `emptyProjectSlots` to a number to show that many empty cards.

## Add a skill

Add a line to a group in `skillGroups`. `stages` lists the workflow stages that highlight it. Icons come from https://lucide.dev/icons.

## Where things are

```
src/
  data/portfolio.js   all content
  sections/           one file per page section
  components/         reusable pieces (ui/, hero/, projects/)
  hooks/, lib/        small helpers
  index.css           colours, fonts and shared styles
public/               favicon, link-preview image, your PDF and images
```

## Publish

`npm run build`, then host the `dist` folder anywhere that serves static files, such as S3 with CloudFront, GitHub Pages, Netlify or Vercel.
