# SINAlytics

The blog uses [Eleventy](https://www.11ty.dev/) to turn Markdown posts into static HTML. Profile pages remain ordinary HTML. The build copies those pages, assets, CV, and custom domain into `_site/`.

## Write a post

Create `_posts/my-new-post.md`:

```markdown
---
title: "My new post"
date: 2026-12-11
topic: Notes
excerpt: "A short introduction for the blog index."
---

Write your post here. Use *italics*, **bold**, and [links](https://example.com).

> A quotation.

![An image description](/assets/blog/my-photo.jpg)
```

The filename determines the URL: `_posts/my-new-post.md` becomes `/blog/my-new-post.html`. Keep filenames stable when changing titles so links keep working. Dates sort posts newest first. The blog index updates automatically and shows 10 posts per page. Reading times are calculated from the text.

Put images in `assets/blog/`. Use paths beginning with `/assets/` so images work from any post URL. Optional `image` and `image_alt` fields add an index thumbnail.

See `_posts/beautiful-sentences.md` for the optional `book` and `photo` fields. `book` shows the book's cover at the top of the post; `photo` adds a credited photo at the end. Neither needs HTML. Omit them for ordinary posts.

## Preview locally

Install Node.js 24 LTS, then run:

```sh
npm ci
npm start
```

Open the address printed by Eleventy, then visit `/blog.html`. Changes to Markdown, templates, or CSS rebuild automatically. To build without starting a server, run `npm run build`. Generated files in `_site/` are ignored by Git; edit the source files instead.

## Shared design

- `_includes/blog-base.njk`: blog navigation, page head, and footer.
- `_includes/post.njk`: the layout used by every post.
- `_includes/post-photo.njk`: optional credited photo component.
- `blog.njk`: the automatically generated, paginated blog index.
- `assets/blog.css`: blog styles.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds pull requests and deploys only `main`. Before the first deployment, select **Settings → Pages → Build and deployment → Source → GitHub Actions** in the repository. The workflow publishes `_site/`, including the existing `CNAME` for `sinalytics.net`.

Publishing requires merging changes into `main` with GitHub Pages configured for Actions. Other branches can be previewed locally.
