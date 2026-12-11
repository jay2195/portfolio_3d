# Prepare a Model in intro3d: Export `me.glb` Without Blender

> Arrange your model and camera in the intro3d browser editor, export the `me.glb` required by this résumé, and replace the model in your fork.

## Watch the video

[Watch the video tutorial on Bilibili](https://www.bilibili.com/video/BV1oF3U6oELF/)

## What this does

The 3D background uses a `me.glb` file containing a camera animation and focus anchors. intro3d provides a visual browser editor: arrange the model and camera for each timeline point, and it bakes the camera animation and focus anchors to the format used by this project. See “Making it yours after a fork” in [`CLAUDE.md`](../../CLAUDE.md).

## After exporting

1. Replace [`web/public/models/me.glb`](../../web/public/models/me.glb) with the exported file.
2. Copy the exported `FOCUS_POINTS` array into [`web/src/data/focusPoints.ts`](../../web/src/data/focusPoints.ts). Keep the number of entries in [`web/src/ui/Resume.tsx`](../../web/src/ui/Resume.tsx) in sync with that array.
3. Run `cd web && npm run dev` to preview the result.

## FAQ

- **The model appears, but focus points or camera stops do not line up:** The anchor list and résumé entry count must match.
- **Adjust the camera, lighting, or depth of field:** Edit the constants at the top of [`web/src/scene/Scene.tsx`](../../web/src/scene/Scene.tsx).
