# Eye Tracking Tutorial: Make the Model Follow the Mouse

> Learn how this 3D résumé makes the character's eyes follow the mouse, and how to enable the same behavior for your own model.

## Watch the video

[Watch the video tutorial on Bilibili](https://www.bilibili.com/video/BV1jF3U6oEEW/)

## How it works

The scene code searches the model for a mesh whose name contains `eye`. If it finds one, it treats that mesh as an eye and makes it follow the mouse. If no matching mesh exists, eye tracking is disabled; the rest of the scene works as usual.

See “Making it yours after a fork” in [`CLAUDE.md`](../../CLAUDE.md).

## Use your own model

1. In your modeling software, give each eye mesh a name containing `eye`, such as `eye`, `eyes`, or `eye_L`.
2. Export `me.glb` and replace [`web/public/models/me.glb`](../../web/public/models/me.glb).
3. Run `cd web && npm run dev`, then move the mouse and check the eyes.

## FAQ

- **The eyes do not move:** Check that the mesh name contains `eye` and that export did not rename or merge it.
- **Adjust tracking range or speed:** Scene settings are constants at the top of [`web/src/scene/Scene.tsx`](../../web/src/scene/Scene.tsx); edit them directly or ask an AI assistant to help.
