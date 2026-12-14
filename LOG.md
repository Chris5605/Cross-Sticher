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
- Recalculate crop preview dimensions on viewport resize to preserve the source image aspect ratio.
- Cap crop resize minimums by the current selection size to keep small crops within image bounds.
- Preserve custom stitch height when applying a crop with original proportions disabled.
- Add keyboard resizing for crop handles and a focusable arrow-key control for moving the selection.
- Documented the mobile layout and preview gestures in the README.
- Split printed patterns into numbered pages at a readable stitch size, with row and column ranges and the thread legend afterward.
- Added searchable owned-color selection for DMC and generic palettes, with optional restricted generation and browser-local persistence.
- Made palette selection keyboard accessible and reported empty selections and browser storage errors.

### Verification

- Checked `app.js` syntax with `node --check`.
- Uploaded a test image, resized and applied a crop at a 390px mobile viewport, and confirmed the cropped image and controls fit without horizontal overflow.
- Reopened the crop editor, restored the full image, and generated a pattern at 1280px desktop width.
- Resized the viewport with the crop editor open and confirmed the preview and applied crop retain matching proportions.
- Resized a 2% crop from its northwest handle and confirmed its bounds stay within the source image.
- Confirmed both crop actions preserve custom stitch dimensions when “Keep original proportions” is unchecked.
- Used keyboard controls to resize a corner, expand it with Space, and move the crop selection.
- Tested vertical arrow-key panning and wheel zoom in the browser; confirmed regular scrolling continues to pan.
- Verified the mobile layout at 375px with no horizontal overflow and confirmed the desktop layout remains three columns at 1280px.
- Simulated pinch zoom in the browser and confirmed the zoom controls remain functional.
- Checked pattern tile coverage at page boundaries and at 250 × 250 stitches; verified Letter and A4 PDF page sizes, clipping, and legend pagination.
- Tested owned-color selection, cancellation, palette switching, single-color and empty selections, color-count limits, persistence, and storage errors.
- Confirmed unrestricted generic generation and PDF export still work, and inspected the color selector on desktop and mobile.
