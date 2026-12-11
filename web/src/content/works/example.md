---
title: Example Work
banner: /works/example/banner.jpg
year: 2026
role: Design / Development
tags: [Interactive, Example]
link: https://example.com
---

> **This is a work detail template.** Copy this file to `src/content/works/<slug>.md`.
> The `<slug>` must match a work item's slug in `src/data/works.ts` to render a full detail page.
> Otherwise, the shared placeholder is shown. This file uses the unmatched slug `example` and is for reference only.

## Section heading

The body supports standard Markdown: **bold**, *italic*, [external links](https://example.com), and lists:

- First point
- Second point
- Third point

## Images and video

Put media under `public/works/<slug>/` and reference it with an absolute `/works/...` path.
The `public/works/` directory is ignored by git by default; see `.gitignore`.

![Example image](/works/example/1.jpg)

<video src="/works/example/demo.mp4" autoplay muted loop playsinline></video>

---

Optional frontmatter fields:

| Field | Description |
| --- | --- |
| `title` | Detail title (falls back to the work name in works.ts) |
| `banner` | Banner image path (uses a gradient placeholder by default) |
| `year` | Year |
| `role` | Role |
| `tags` | Tag array, such as `[Interactive, Award]` |
| `link` | External URL, rendered as a “Visit site” button |
