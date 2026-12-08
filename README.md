# Gideon Signatures Portfolio

Portfolio website for **James Gideon Onyedikachi** — Creative Director, Graphic Designer and Video Editor.

## Stack

- Next.js App Router
- TypeScript
- Sanity Studio CMS at `/studio`
- Responsive editorial design system

## Run locally

1. Install Node.js 20 or newer.
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local`.
4. Create a Sanity project at [sanity.io/manage](https://www.sanity.io/manage) and add its project ID to `.env.local`.
5. Start the site: `npm run dev`

Open `http://localhost:3000` for the portfolio and `http://localhost:3000/studio` for the content dashboard.

## Content management

The Sanity Studio includes:

- **Portfolio project** documents for graphic design, video editing and creative direction.
- Cover images, galleries, uploaded video files and YouTube/Vimeo embeds.
- Client, year, role, summaries and long-form case studies.
- Featured-project toggle and display ordering.
- **Website settings** for professional name, headline, introduction and contact links.

## Current content status

The homepage currently uses designed preview artwork until real project images and videos are uploaded. Replace those previews with approved portfolio assets before public launch. No project metrics or client results have been fabricated.

## Deployment

Deploy the repository to Netlify or another Next.js-compatible host. Configure the Sanity environment variables in the hosting dashboard before publishing the CMS workflow.
