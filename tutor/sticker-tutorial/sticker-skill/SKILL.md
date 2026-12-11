---
name: ai-sticker-pack
description: Generate a cohesive AI die-cut sticker pack (1, 4, 9, or 16 stickers), remove its background, split it into transparent images, and save the results locally. Use for sticker packs, emoji, or themed sticker sets.
---

# AI Sticker Pack Workflow

Create a themed pack by generating one grid image with ZOOOP and GPT Image 2, removing the background, splitting the grid, and reviewing every sticker.

This is a general-purpose workflow. The transparent PNG or WebP stickers can be used in 3D scenes, websites, chat, or for printing; they are not tied to this résumé project.

## Requirements

- ZOOOP API access and an API key in `ZOOOP_API_KEY`. The user must create their own key at <https://zooop.ai/user#apiKeys> because it uses their account quota. Set a daily limit and keep the key private. Restart the agent after configuring the environment variable.
- Python and Pillow for [`scripts/slice_sheet.py`](scripts/slice_sheet.py).
- Optionally install the official ZOOOP agent skill from <https://github.com/zooopai/skill-zooop> for its API helpers.

## Conversation flow

### 1. Ask for the pack details

Unless already provided, ask the user for:

- Number of stickers: 1, 4, 9, or 16. Grid size is 1×1, 2×2, 3×3, or 4×4.
- Theme, such as a profession, dog expressions, or zodiac signs.
- Style. Default to retro pop; a hand-drawn doodle style is also available below.
- Output directory. Default to `~/Desktop/<theme>-stickers/`.

### 2. Write the image prompt

For a grid, request one image with a solid, uniform magenta background (`#FF00FF`), evenly spaced die-cut stickers, and no extra decoration between cells. Each sticker should be a distinct anthropomorphic object with a face, emotion, or action and a short, witty phrase of one to three words. Ask for bold uppercase lettering and exact spelling.

Use this template and fill each row with the requested number of sticker descriptions:

```text
Create a {R} by {C} grid containing exactly {N} separate die-cut stickers, evenly spaced, on a solid uniform magenta background (#FF00FF). {STYLE}
Each sticker is a distinct anthropomorphic {THEME} object with an expressive face and action. Give each one a bold uppercase phrase, spelled EXACTLY as written.
Row 1: <description>, text "<PHRASE>"; <description>, text "<PHRASE>".
```

For one sticker, use a single-image prompt without a grid. Vary badge silhouettes across a pack (circle, starburst, rounded rectangle, pennant, irregular shape). Avoid long explanatory text. See `examples/prompt-career-retro.txt` and `examples/names.txt` for a sample pack.

### 3. Generate the image with ZOOOP

Use the official ZOOOP skill scripts when available. Find the GPT Image 2 `interfaceId` and `versionId` from the model listing, and check its `params` for the exact field names and accepted values. Quote the task first with `POST /v1/quote` or the official `quote.sh` helper when available.

Submit to `POST /v1/tasks` with the selected model IDs and the prompt. Use `Medium` quality for sticker text; use `High` if text is still blurry. For square images, do not request resolutions above `2k`. Poll `GET /v1/tasks/{id}` until completion and download the first output image as `sheet.png`.

### 4. Remove the background and split the grid

Run the splitter from this directory:

```bash
python3 scripts/slice_sheet.py sheet.png \
  --grid 4 \
  --out "$HOME/Desktop/<theme>-stickers" \
  --contact "$HOME/Desktop/<theme>-stickers/contact.png"
```

Use `--grid 1`, `2`, `3`, or `4` for square grids, or `--grid 3x4` for a rectangular grid. Optional `--names examples/names.txt` assigns one output name per cell in row-major order. The default output is transparent WebP with a 512 px long edge. Use `--format png` for PNG or `--size 1024` for larger images.

The script flood-fills the magenta background, detects sticker components, groups small decorations with the nearest main component, and crops by grid cell. Stickers that extend beyond a cell are kept intact. Color-key removal handles holes in stickers, and edge cleanup reduces magenta fringes.

### 5. Review the contact sheet

Open `contact.png` and inspect every sticker for misspelled, missing, or blurry text and incorrect content. Do not skip this step.

Regenerate only the bad cells. Use a single-sticker prompt with the same style, generate at square 1k/Medium if available, then replace the matching output image.

## Styles

Insert one style description into `{STYLE}` in the prompt:

- **Retro pop:** retro pop mascot illustration, bold ink outlines, bright limited palette, halftone accents, playful expressive poses, die-cut white sticker border.
- **Hand-drawn doodle:** loose marker lines, imperfect hand-drawn shapes, simple expressive faces, playful motion marks, limited vivid colors, die-cut white sticker border.

Styles can be combined with any theme. Keep the same style description across one pack.

## Troubleshooting

- **Text is wrong or blurry:** Review the contact sheet and regenerate only the affected sticker. Medium quality can still misspell text.
- **A task failed:** Check its status and refund information. Use the quote helper before submitting to see the expected credit cost.
- **Need multiple images with the same settings:** Use a different `ZOOOP_IDEMPOTENCY_KEY` for each intended new task; retrying the same submission after a timeout is safe.
- **The splitter detects too few stickers:** If adjacent glow effects have merged, retry with `--tolerance 44`. The script can sort unevenly aligned cells row by row.
- **Background removal leaves a fringe:** Adjust `--tolerance` from its default of 28; use a lower value for a cleaner background and a higher value for leftover magenta.
- **A logo-like shape appears:** Inspect the contact sheet and regenerate that sticker if needed.
