# Next.js Blog Project

A Next.js 13+ blog application built with the App Router, featuring nested routes, layouts, and per-page SEO metadata.

## Project Structure

```
app/
├── layout.tsx                                    # Root layout
├── blog/
│   ├── layout.tsx                               # Blog-wide layout with navigation
│   ├── landing-page/
│   │   └── page.tsx                             # Landing page
│   ├── school/
│   │   ├── layout.tsx                           # School section layout
│   │   ├── first-school-day/
│   │   │   └── page.tsx                         # First school day article
│   │   └── second-school-day/
│   │       └── page.tsx                         # Second school day article
│   └── university/
│       ├── layout.tsx                           # University section layout
│       ├── examination/
│       │   └── page.tsx                         # Examination article
│       └── graduation/
│           └── page.tsx                         # Graduation article
```

## Available Routes

- `/blog/landing-page` - Blog landing page
- `/blog/school/first-school-day` - First school day article
- `/blog/school/second-school-day` - Second school day article
- `/blog/university/examination` - Examination experience
- `/blog/university/graduation` - Graduation day

## Features

✅ **App Router** - Uses Next.js 13+ App Router with `/app` directory
✅ **TypeScript** - Fully typed with TypeScript
✅ **Nested Routes** - Organized blog structure with nested segments
✅ **Nested Layouts** - Three levels of layouts:
  - Root layout (`app/layout.tsx`)
  - Blog layout (`app/blog/layout.tsx`)
  - Section layouts (`app/blog/school/layout.tsx`, `app/blog/university/layout.tsx`)
✅ **SEO Metadata** - Each page exports unique `metadata` (title + description)
✅ **Navigation** - Link components for smooth client-side navigation
✅ **Semantic HTML** - Clean, accessible markup

## Running the Project

```bash
cd blog-app
npm run dev
```

Visit http://localhost:3000/blog/landing-page to see the blog!

## Key Implementation Details

### Layouts
- **Root Layout**: Wraps the entire application
- **Blog Layout**: Provides main navigation to Landing Page, School, and University sections
- **School Layout**: Section header with links to school articles
- **University Layout**: Section header with links to university articles

### Pages
Each page includes:
- Unique `metadata` export for SEO (title and description)
- Semantic HTML structure (h1, h2, p, ul, etc.)
- Relevant content for demonstration

### Navigation
All navigation uses Next.js `Link` component for optimized client-side routing.
