# Development Log

## 2026-12-13

- Created the browser-based cross-stitch pattern maker with local image upload, stitch dimensions, adjustable color count, DMC or generic palettes, and a pattern preview with grid and symbol controls.
- Added a thread legend with color details and stitch totals, plus PNG download and browser print/PDF support.
- Added pattern navigation with all four arrow keys and mouse dragging. Shift + arrow keys move the preview faster.
- Fixed vertical scrolling by constraining the preview and pattern panel to the workspace height, allowing oversized patterns to scroll vertically as well as horizontally.
- Added Ctrl + scroll (Command + scroll on Mac) to zoom around the pointer. Regular wheel scrolling remains available for panning.
- Made the workspace responsive on mobile, stacking the pattern controls, taller preview, and thread legend vertically.
- Added mobile pinch-to-zoom from 50% to 200% and retained one-finger dragging to pan the preview.
- Added an upload-time image crop editor with draggable and touch-friendly resize handles, a full-image option, and an action to edit the crop later.
- Documented the mobile layout and preview gestures in the README.

### Verification

- Checked `app.js` syntax with `node --check`.
- Uploaded a test image, resized and applied a crop at a 390px mobile viewport, and confirmed the cropped image and controls fit without horizontal overflow.
- Reopened the crop editor, restored the full image, and generated a pattern at 1280px desktop width.
- Tested vertical arrow-key panning and wheel zoom in the browser; confirmed regular scrolling continues to pan.
- Verified the mobile layout at 375px with no horizontal overflow and confirmed the desktop layout remains three columns at 1280px.
- Simulated pinch zoom in the browser and confirmed the zoom controls remain functional.
