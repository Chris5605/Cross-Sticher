# Cross-Stitcher

A browser-based cross-stitch pattern generator for uploading an image, choosing pattern dimensions and a palette, previewing the stitched grid, and exporting the result.

Open `index.html` in a browser to use the app. It runs entirely locally and does not upload images to a server.

After choosing an image, drag inside the crop area to move it and use a corner handle to resize the selection. Keyboard users can focus a corner handle and use arrow keys to resize (Enter/Space adjusts diagonally); toggle **Move selection** and use arrow keys to move it. Hold Shift for larger keyboard steps, or Escape to stop moving. This crop editor works with touch on phones and tablets; use the full image or reopen the editor with the Crop button at any time.

On phones and tablets, the pattern controls appear above the preview and thread legend. After generating a pattern, pinch the preview to zoom and drag to pan; the toolbar zoom controls are also available.

In **Colors**, choose a palette and use **Choose my colors** to select the thread colors you have. Enable **Use only my colors** to generate using only those selections. Selections are kept separately for DMC and generic colors and saved in this browser. The number-of-colors setting remains a maximum; selecting fewer colors uses at most that many, including a single color.

Use **Print / PDF** to print or save the pattern and thread legend. The pattern is split into numbered portrait pages with stitch row and column ranges, followed by the legend. Print at the default scale on Letter or A4 paper.
