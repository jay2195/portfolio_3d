# AI Sticker Pack Tutorial (Beginner Friendly)

**Give an AI a theme and it can create a complete set of transparent stickers**—remove the backgrounds, split the sheet into individual images, and save them to your Desktop. Use the PNG or WebP images in 3D scenes, websites, chat, or print.

The instructions are in [`sticker-skill/SKILL.md`](sticker-skill/SKILL.md). Tell your AI assistant what you want and it will follow the workflow.

## How to use it

Open your AI assistant (such as Claude Code) and say:

> Follow `tutor/sticker-tutorial/sticker-skill/SKILL.md` and make 16 programmer-themed stickers.

The assistant handles setup, prompts, generation, background removal, splitting, and saving. It will ask about the number of stickers (1, 4, 9, or 16), theme, style, and output directory (Desktop by default).

> **One-time setup:** Provide your own image-generation API key. It uses your account quota, so the assistant cannot get it for you. The assistant can guide you through creating a key at [zooop.ai](https://zooop.ai/user#apiKeys) and configuring it.

## After generation

- Images are saved to a `theme-stickers/` folder on your Desktop.
- Check the `contact.png` preview for misspelled or blurry text.
- Ask the assistant to redo a specific image, such as “Redo sticker 3.”

## FAQ

- **Image generation failed:** Check that the API key is configured.
- **Text is blurry or background removal is poor:** Tell the assistant which image needs work; it can regenerate the image or adjust the splitting settings.
- **Need more detail?** Read [`sticker-skill/SKILL.md`](sticker-skill/SKILL.md).
