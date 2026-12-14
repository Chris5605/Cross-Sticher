const dmcPalette = [
  ["Blanc", "White", "#FFFFFF"], ["Ecru", "Ecru", "#F2E8D5"],
  ["310", "Black", "#1E1E1E"], ["3371", "Black Brown", "#4A342A"],
  ["3021", "Very Dark Brown Gray", "#4B4A44"], ["413", "Dark Pewter Gray", "#696969"],
  ["414", "Dark Steel Gray", "#858585"], ["415", "Pearl Gray", "#B5B5B5"],
  ["648", "Light Beaver Gray", "#BCBAB4"], ["762", "Very Light Pearl Gray", "#ECECEC"],
  ["3721", "Dark Antique Mauve", "#7C5355"], ["3687", "Mauve", "#C64F68"],
  ["3801", "Very Dark Melon", "#DB6571"], ["351", "Coral", "#E77B72"],
  ["352", "Light Coral", "#F2A4A1"], ["3716", "Very Light Melon", "#F7D6D6"],
  ["400", "Dark Mahogany", "#8E4A32"], ["3772", "Very Light Desert Sand", "#D9C4A8"],
  ["3046", "Medium Yellow Beige", "#B69B6A"], ["676", "Light Old Gold", "#E8C56A"],
  ["744", "Pale Yellow", "#FFECA0"], ["445", "Light Lemon", "#FFF65C"],
  ["307", "Lemon", "#F7E04A"], ["834", "Very Light Golden Olive", "#DFDC75"],
  ["580", "Dark Moss Green", "#6F7431"], ["581", "Moss Green", "#A2A25A"],
  ["704", "Bright Chartreuse", "#AACC44"], ["703", "Chartreuse", "#87BC31"],
  ["3346", "Hunter Green", "#3F6B45"], ["3345", "Dark Hunter Green", "#2D5740"],
  ["955", "Light Nile Green", "#A9D6A7"], ["955", "Nile Green", "#78B88A"],
  ["958", "Dark Seafoam Green", "#4E9C79"], ["964", "Light Seafoam Green", "#BDE0C8"],
  ["3761", "Light Sky Blue", "#AEC7CF"], ["519", "Sky Blue", "#91AFC1"],
  ["799", "Medium Delft Blue", "#677EB2"], ["797", "Royal Blue", "#394E8B"],
  ["820", "Very Dark Royal Blue", "#24366F"], ["813", "Light Blue", "#A3C3D5"],
  ["3843", "Dark Electric Blue", "#2384A3"], ["3755", "Baby Blue", "#93B6D1"],
  ["3747", "Very Light Blue Violet", "#CDD7E5"], ["341", "Light Blue Violet", "#A9A0C8"],
  ["333", "Very Dark Blue Violet", "#4B3C78"], ["327", "Dark Violet", "#674281"],
  ["552", "Medium Violet", "#9C72A5"], ["3608", "Very Light Plum", "#D3A3C5"],
  ["3806", "Dark Cyclamen Pink", "#C95C8A"], ["3803", "Dark Mauve", "#864A70"],
  ["3607", "Light Plum", "#C69CB8"], ["225", "Ultra Very Light Shell Pink", "#F2DBDD"],
  ["761", "Light Salmon", "#F7BCA9"], ["956", "Geranium", "#E96579"],
  ["606", "Bright Orange Red", "#F11F20"], ["740", "Tangerine", "#F7A15A"],
  ["977", "Light Rust", "#C37A3D"], ["801", "Dark Coffee Brown", "#533F2E"],
  ["938", "Ultra Dark Coffee Brown", "#3A2A20"], ["898", "Very Dark Coffee Brown", "#5D4032"],
  ["3866", "Ultra Very Light Mocha", "#EFE2D1"], ["3827", "Pale Apricot", "#F9CCB7"],
  ["760", "Salmon", "#F58D79"], ["718", "Plum", "#A04B78"]
].map(([code, name, hex]) => ({ code, name, hex, rgb: hexToRgb(hex) }));

const genericPalette = [
  ["Snow", "#fffdfa"], ["Charcoal", "#35363a"], ["Slate", "#686a6e"],
  ["Stone", "#9b9b96"], ["Silver", "#c9c9c4"], ["Black", "#171717"],
  ["Scarlet", "#b83a3a"], ["Coral", "#e66a5a"], ["Rose", "#d78a94"],
  ["Blush", "#efc1c2"], ["Terracotta", "#a85c45"], ["Amber", "#d69a3a"],
  ["Gold", "#e8c452"], ["Butter", "#f5dda0"], ["Cream", "#f3e8cb"],
  ["Olive", "#777a43"], ["Moss", "#858958"], ["Sage", "#9ba58d"],
  ["Forest", "#3f6548"], ["Green", "#668b64"], ["Mint", "#a9c9ae"],
  ["Seafoam", "#82b5a1"], ["Navy", "#2f416e"], ["Denim", "#536f96"],
  ["Sky", "#91aec3"], ["Ice", "#bccfd8"], ["Teal", "#347c82"],
  ["Aqua", "#73adb1"], ["Purple", "#665183"], ["Lavender", "#a79ab7"],
  ["Plum", "#844c75"], ["Pink", "#c77a9a"], ["Brown", "#71503b"],
  ["Tan", "#b79a79"], ["Mocha", "#9a7d62"], ["Ivory", "#eee5d2"]
].map(([name, hex]) => ({ code: "GEN", name, hex, rgb: hexToRgb(hex) }));

const symbols = ["×", "●", "■", "▲", "◆", "★", "○", "□", "△", "◇", "✚", "✦", "♥", "✿", "⬟", "⬢", "+", "!", "?", "#", "@", "%", "&", "/", "=", "-", "~", ":", ";", ">", "<"];
const els = {};

document.addEventListener("DOMContentLoaded", () => {
  [
    "imageInput", "uploadArea", "fileInfo", "sourceThumbnail", "fileName", "fileSize", "editCrop",
    "removeImage", "widthInput", "heightInput", "widthRange", "widthOutput",
    "keepRatio", "colorCount", "colorOutput", "generateButton", "emptyState",
    "chooseOwnedColors", "useOwnedColors", "ownedColorsSummary", "ownedColorsError", "ownedColorsStorageError",
    "ownedColorsDialog", "ownedColorsTitle", "ownedColorsInstructions", "ownedColorsSearch",
    "ownedColorsSelectionCount", "ownedColorsList", "ownedColorsNoResults", "closeOwnedColors",
    "selectAllOwnedColors", "clearOwnedColors", "cancelOwnedColors", "saveOwnedColors",
    "canvasWrap", "patternCanvas", "patternTitle", "gridToggle", "symbolsToggle",
    "zoomOut", "zoomIn", "zoomOutput", "sizeStat", "colorStat", "stitchStat",
    "legendCount", "legendList", "downloadButton", "printButton", "previewStage", "printPages",
    "cropDialog", "cropStage", "cropImage", "cropSelection", "closeCrop",
    "useFullImage", "applyCrop", "cropMoveButton"
  ].forEach(id => els[id] = document.getElementById(id));

  let sourceImage = null;
  let originalImage = null;
  let cropRect = { x: 0, y: 0, width: 1, height: 1 };
  let cropDrag = null;
  let sourceRatio = 1;
  let patternData = null;
  let zoom = 100;
  let showGrid = true;
  let showSymbols = true;
  const ownedColors = { dmc: new Set(), generic: new Set() };
  const ownedColorsStorageKey = "cross-sticher-owned-colors";

  function colorKey(color) {
    return `${color.code}|${color.hex.toUpperCase()}`;
  }

  function currentPaletteMode() {
    return document.querySelector('input[name="palette"]:checked').value;
  }

  function paletteFor(mode) {
    return mode === "dmc" ? dmcPalette : genericPalette;
  }

  function updateOwnedColorsSummary() {
    const mode = currentPaletteMode();
    const count = paletteFor(mode).filter(color => ownedColors[mode].has(colorKey(color))).length;
    els.ownedColorsSummary.textContent = `${count} ${mode === "dmc" ? "DMC" : "generic"} colors selected.`;
    els.ownedColorsError.textContent = els.useOwnedColors.checked && count === 0
      ? "Select at least one color before generating a pattern."
      : "";
  }

  function saveOwnedColors() {
    try {
      localStorage.setItem(ownedColorsStorageKey, JSON.stringify({
        dmc: [...ownedColors.dmc],
        generic: [...ownedColors.generic],
        enabled: els.useOwnedColors.checked,
        palette: currentPaletteMode()
      }));
      els.ownedColorsStorageError.textContent = "";
    } catch (error) {
      console.error("Could not save owned colors:", error);
      els.ownedColorsStorageError.textContent = "Could not save your colors in this browser; they will be lost on reload.";
    }
  }

  try {
    const saved = localStorage.getItem(ownedColorsStorageKey);
    if (saved !== null) {
      const data = JSON.parse(saved);
      if (!data || !Array.isArray(data.dmc) || !Array.isArray(data.generic) ||
          !data.dmc.every(key => typeof key === "string") ||
          !data.generic.every(key => typeof key === "string") || typeof data.enabled !== "boolean" ||
          !["dmc", "generic"].includes(data.palette)) {
        throw new Error("Invalid saved color selection");
      }
      ownedColors.dmc = new Set(data.dmc);
      ownedColors.generic = new Set(data.generic);
      els.useOwnedColors.checked = data.enabled;
      document.querySelector(`input[name="palette"][value="${data.palette}"]`).checked = true;
    }
  } catch (error) {
    console.error("Could not load owned colors:", error);
    els.ownedColorsStorageError.textContent = "Could not load your saved colors. Check your browser storage settings or save a new selection.";
  }
  updateOwnedColorsSummary();

  document.querySelectorAll('input[name="palette"]').forEach(input => {
    input.addEventListener("change", () => {
      updateOwnedColorsSummary();
      saveOwnedColors();
    });
  });
  els.useOwnedColors.addEventListener("change", () => {
    updateOwnedColorsSummary();
    saveOwnedColors();
  });
  els.chooseOwnedColors.addEventListener("click", () => {
    const mode = currentPaletteMode();
    els.ownedColorsTitle.textContent = mode === "dmc" ? "Choose my DMC colors" : "Choose my generic colors";
    els.ownedColorsInstructions.textContent = "Select the colors you have. Enable “Use only my colors” to limit pattern generation to this selection.";
    els.ownedColorsSearch.value = "";
    els.ownedColorsList.replaceChildren();
    for (const color of paletteFor(mode)) {
      const label = document.createElement("label");
      label.className = "owned-color-option";
      label.dataset.search = `${color.code} ${color.name} ${color.hex}`.toLowerCase();
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = colorKey(color);
      checkbox.checked = ownedColors[mode].has(checkbox.value);
      const swatch = document.createElement("span");
      swatch.className = "owned-color-swatch";
      swatch.style.backgroundColor = color.hex;
      swatch.setAttribute("aria-hidden", "true");
      const details = document.createElement("span");
      details.className = "owned-color-details";
      const name = document.createElement("span");
      name.textContent = `${color.code} · ${color.name}`;
      const hex = document.createElement("small");
      hex.textContent = color.hex.toUpperCase();
      details.append(name, hex);
      label.append(checkbox, swatch, details);
      els.ownedColorsList.appendChild(label);
    }
    updateOwnedColorsSelectionCount();
    els.ownedColorsNoResults.hidden = true;
    els.ownedColorsDialog.showModal();
    els.ownedColorsSearch.focus();
  });
  function updateOwnedColorsSelectionCount() {
    const count = els.ownedColorsList.querySelectorAll('input:checked').length;
    els.ownedColorsSelectionCount.textContent = `${count} selected`;
  }
  els.ownedColorsList.addEventListener("change", updateOwnedColorsSelectionCount);
  els.ownedColorsSearch.addEventListener("input", () => {
    const query = els.ownedColorsSearch.value.trim().toLowerCase();
    let visible = 0;
    els.ownedColorsList.querySelectorAll(".owned-color-option").forEach(label => {
      label.hidden = !label.dataset.search.includes(query);
      if (!label.hidden) visible++;
    });
    els.ownedColorsNoResults.hidden = visible > 0;
  });
  function setAllOwnedColors(checked) {
    els.ownedColorsList.querySelectorAll("input").forEach(input => { input.checked = checked; });
    updateOwnedColorsSelectionCount();
  }
  els.selectAllOwnedColors.addEventListener("click", () => setAllOwnedColors(true));
  els.clearOwnedColors.addEventListener("click", () => setAllOwnedColors(false));
  els.closeOwnedColors.addEventListener("click", () => els.ownedColorsDialog.close());
  els.cancelOwnedColors.addEventListener("click", () => els.ownedColorsDialog.close());
  els.saveOwnedColors.addEventListener("click", () => {
    ownedColors[currentPaletteMode()] = new Set(
      Array.from(els.ownedColorsList.querySelectorAll("input:checked"), input => input.value)
    );
    updateOwnedColorsSummary();
    saveOwnedColors();
    els.ownedColorsDialog.close();
  });

  els.imageInput.addEventListener("change", event => loadImage(event.target.files[0]));
  els.editCrop.addEventListener("click", () => openCropEditor());
  els.closeCrop.addEventListener("click", () => els.cropDialog.close());
  els.useFullImage.addEventListener("click", () => {
    cropRect = { x: 0, y: 0, width: 1, height: 1 };
    applySelectedCrop();
  });
  els.cropMoveButton.addEventListener("click", () => {
    const isPressed = els.cropMoveButton.getAttribute("aria-pressed") === "true";
    els.cropMoveButton.setAttribute("aria-pressed", String(!isPressed));
  });
  els.applyCrop.addEventListener("click", applySelectedCrop);
  els.cropDialog.addEventListener("click", event => {
    if (event.target === els.cropDialog) els.cropDialog.close();
  });
  window.addEventListener("resize", () => {
    if (els.cropDialog.open) resizeCropStage();
  });
  setupCropInteraction();
  els.removeImage.addEventListener("click", () => {
    sourceImage = null;
    originalImage = null;
    cropRect = { x: 0, y: 0, width: 1, height: 1 };
    patternData = null;
    els.imageInput.value = "";
    els.uploadArea.hidden = false;
    els.fileInfo.hidden = true;
    els.emptyState.hidden = false;
    els.canvasWrap.hidden = true;
    els.generateButton.disabled = true;
    els.previewStage.classList.remove("has-pattern");
    els.previewStage.scrollTo({ left: 0, top: 0 });
    els.sizeStat.textContent = "— × —";
    els.colorStat.textContent = "—";
    els.stitchStat.textContent = "—";
    els.legendCount.textContent = "0 colors";
    els.legendList.innerHTML = `
      <div class="legend-empty">
        <span>◆</span>
        <p>Your floss list will appear here.</p>
      </div>`;
  });

  els.widthInput.addEventListener("input", () => {
    const width = clamp(Number(els.widthInput.value), 10, 250);
    els.widthRange.value = width;
    els.widthOutput.value = width;
    els.widthOutput.textContent = width;
    if (els.keepRatio.checked && sourceRatio) els.heightInput.value = clamp(Math.round(width / sourceRatio), 10, 250);
  });
  els.widthRange.addEventListener("input", () => {
    const width = Number(els.widthRange.value);
    els.widthInput.value = width;
    els.widthOutput.value = width;
    els.widthOutput.textContent = width;
    if (els.keepRatio.checked && sourceRatio) els.heightInput.value = clamp(Math.round(width / sourceRatio), 10, 250);
  });
  els.heightInput.addEventListener("input", () => {
    if (els.keepRatio.checked && sourceRatio) els.widthInput.value = clamp(Math.round(Number(els.heightInput.value) * sourceRatio), 10, 250);
  });
  els.colorCount.addEventListener("input", () => {
    els.colorOutput.value = els.colorCount.value;
    els.colorOutput.textContent = els.colorCount.value;
  });
  els.generateButton.addEventListener("click", generatePattern);

  els.gridToggle.addEventListener("click", () => {
    showGrid = !showGrid;
    els.gridToggle.classList.toggle("active", showGrid);
    els.gridToggle.setAttribute("aria-pressed", showGrid);
    if (patternData) drawPattern(patternData, zoom, showGrid, showSymbols);
  });
  els.symbolsToggle.addEventListener("click", () => {
    showSymbols = !showSymbols;
    els.symbolsToggle.classList.toggle("active", showSymbols);
    els.symbolsToggle.setAttribute("aria-pressed", showSymbols);
    if (patternData) drawPattern(patternData, zoom, showGrid, showSymbols);
  });
  els.zoomIn.addEventListener("click", () => setZoom(zoom + 25));
  els.zoomOut.addEventListener("click", () => setZoom(zoom - 25));
  setupPreviewNavigation();
  els.downloadButton.addEventListener("click", () => {
    if (!patternData) return;
    const link = document.createElement("a");
    link.download = "cross-stitch-pattern.png";
    link.href = els.patternCanvas.toDataURL("image/png");
    link.click();
  });
  els.printButton.addEventListener("click", () => window.print());
  window.addEventListener("beforeprint", () => {
    els.printPages.replaceChildren();
    if (!patternData) return;

    const columnsPerPage = 45;
    const rowsPerPage = 55;
    const cellSizeMm = 4;
    const pageColumns = Math.ceil(patternData.width / columnsPerPage);
    const pageRows = Math.ceil(patternData.height / rowsPerPage);

    for (let row = 0; row < pageRows; row++) {
      for (let column = 0; column < pageColumns; column++) {
        const startX = column * columnsPerPage;
        const startY = row * rowsPerPage;
        const width = Math.min(columnsPerPage, patternData.width - startX);
        const height = Math.min(rowsPerPage, patternData.height - startY);
        const page = document.createElement("section");
        page.className = "print-page";
        const heading = document.createElement("p");
        heading.textContent = `Pattern page ${row * pageColumns + column + 1} of ${pageColumns * pageRows} | Columns ${startX + 1}-${startX + width}, rows ${startY + 1}-${startY + height}`;
        const canvas = document.createElement("canvas");
        canvas.style.width = `${width * cellSizeMm}mm`;
        canvas.style.height = `${height * cellSizeMm}mm`;
        drawPatternCanvas(canvas, patternData, 20, showGrid, showSymbols, startX, startY, width, height);
        page.append(heading, canvas);
        els.printPages.appendChild(page);
      }
    }
    document.body.classList.add("printing-pattern");
  });
  window.addEventListener("afterprint", () => {
    document.body.classList.remove("printing-pattern");
    els.printPages.replaceChildren();
  });

  function loadImage(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = event => {
      const image = new Image();
      image.onload = () => {
        originalImage = image;
        sourceImage = image;
        cropRect = { x: 0, y: 0, width: 1, height: 1 };
        sourceRatio = image.naturalWidth / image.naturalHeight;
        els.sourceThumbnail.src = event.target.result;
        els.fileName.textContent = file.name;
        els.fileSize.textContent = formatBytes(file.size);
        els.uploadArea.hidden = true;
        els.fileInfo.hidden = false;
        els.generateButton.disabled = false;
        els.patternTitle.textContent = file.name.replace(/\.[^.]+$/, "") || "Untitled pattern";
        const width = clamp(Number(els.widthInput.value), 10, 250);
        els.heightInput.value = clamp(Math.round(width / sourceRatio), 10, 250);
        openCropEditor();
      };
      image.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }

  function openCropEditor() {
    if (!originalImage) return;
    if (!els.cropDialog.open) els.cropDialog.showModal();
    els.cropImage.src = originalImage.src;
    resizeCropStage();
    renderCropSelection();
  }

  function resizeCropStage() {
    if (!originalImage) return;
    const availableWidth = Math.max(1, Math.min(els.cropStage.parentElement.clientWidth, 720));
    const availableHeight = Math.min(window.innerHeight * 0.55, 500);
    const scale = Math.min(availableWidth / originalImage.naturalWidth, availableHeight / originalImage.naturalHeight, 1);
    els.cropStage.style.width = `${Math.max(1, originalImage.naturalWidth * scale)}px`;
    els.cropStage.style.height = `${Math.max(1, originalImage.naturalHeight * scale)}px`;
  }

  function renderCropSelection() {
    els.cropSelection.style.left = `${cropRect.x * 100}%`;
    els.cropSelection.style.top = `${cropRect.y * 100}%`;
    els.cropSelection.style.width = `${cropRect.width * 100}%`;
    els.cropSelection.style.height = `${cropRect.height * 100}%`;
  }

  function setupCropInteraction() {
    els.cropStage.addEventListener("keydown", event => {
      const handle = event.target.closest("[data-handle]");
      if (!handle) return;

      const step = event.shiftKey ? 0.05 : 0.01;
      let dx = 0;
      let dy = 0;
      if (event.key === "ArrowLeft") dx = -step;
      else if (event.key === "ArrowRight") dx = step;
      else if (event.key === "ArrowUp") dy = -step;
      else if (event.key === "ArrowDown") dy = step;
      else if (event.key === "Enter" || event.key === " ") {
        dx = handle.dataset.handle.includes("w") ? -step : step;
        dy = handle.dataset.handle.includes("n") ? -step : step;
      } else return;

      event.preventDefault();
      resizeCropFromHandle(handle.dataset.handle, dx, dy);
      renderCropSelection();
    });

    els.cropMoveButton.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        els.cropMoveButton.setAttribute("aria-pressed", "false");
        event.preventDefault();
        return;
      }
      if (els.cropMoveButton.getAttribute("aria-pressed") !== "true") return;

      const step = event.shiftKey ? 0.05 : 0.01;
      const offsets = {
        ArrowLeft: [-step, 0],
        ArrowRight: [step, 0],
        ArrowUp: [0, -step],
        ArrowDown: [0, step]
      }[event.key];
      if (!offsets) return;
      event.preventDefault();
      cropRect.x = clamp(cropRect.x + offsets[0], 0, 1 - cropRect.width);
      cropRect.y = clamp(cropRect.y + offsets[1], 0, 1 - cropRect.height);
      renderCropSelection();
    });

    els.cropStage.addEventListener("pointerdown", event => {
      if (!originalImage || event.button !== 0) return;
      const handle = event.target.closest("[data-handle]");
      const bounds = els.cropStage.getBoundingClientRect();
      cropDrag = {
        pointerId: event.pointerId,
        mode: handle ? "resize" : (els.cropSelection.contains(event.target) ? "move" : "draw"),
        handle: handle ? handle.dataset.handle : "",
        startX: clamp((event.clientX - bounds.left) / bounds.width, 0, 1),
        startY: clamp((event.clientY - bounds.top) / bounds.height, 0, 1),
        rect: { ...cropRect }
      };
      els.cropStage.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    els.cropStage.addEventListener("pointermove", event => {
      if (!cropDrag || cropDrag.pointerId !== event.pointerId) return;
      const bounds = els.cropStage.getBoundingClientRect();
      const x = clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
      const y = clamp((event.clientY - bounds.top) / bounds.height, 0, 1);
      const dx = x - cropDrag.startX;
      const dy = y - cropDrag.startY;
      const start = cropDrag.rect;

      if (cropDrag.mode === "move") {
        cropRect.x = clamp(start.x + dx, 0, 1 - start.width);
        cropRect.y = clamp(start.y + dy, 0, 1 - start.height);
      } else if (cropDrag.mode === "draw") {
        cropRect = {
          x: Math.min(cropDrag.startX, x),
          y: Math.min(cropDrag.startY, y),
          width: Math.abs(dx),
          height: Math.abs(dy)
        };
      } else resizeCropFromHandle(cropDrag.handle, dx, dy, start);
      renderCropSelection();
    });

    const finishCropDrag = event => {
      if (!cropDrag || cropDrag.pointerId !== event.pointerId) return;
      if (cropDrag.mode === "draw" && (cropRect.width < 0.01 || cropRect.height < 0.01)) {
        cropRect = cropDrag.rect;
        renderCropSelection();
      }
      cropDrag = null;
      if (els.cropStage.hasPointerCapture(event.pointerId)) els.cropStage.releasePointerCapture(event.pointerId);
    };
    els.cropStage.addEventListener("pointerup", finishCropDrag);
    els.cropStage.addEventListener("pointercancel", finishCropDrag);
  }

  function resizeCropFromHandle(handle, dx, dy, start = cropRect) {
    const bounds = els.cropStage.getBoundingClientRect();
    const right = start.x + start.width;
    const bottom = start.y + start.height;
    const minSizeX = Math.min(0.05, 32 / bounds.width, start.width);
    const minSizeY = Math.min(0.05, 32 / bounds.height, start.height);
    const isLeft = handle.includes("w");
    const isTop = handle.includes("n");
    const left = isLeft ? clamp(start.x + dx, 0, right - minSizeX) : start.x;
    const nextRight = isLeft ? right : clamp(right + dx, left + minSizeX, 1);
    const top = isTop ? clamp(start.y + dy, 0, bottom - minSizeY) : start.y;
    const nextBottom = isTop ? bottom : clamp(bottom + dy, top + minSizeY, 1);
    cropRect = { x: left, y: top, width: nextRight - left, height: nextBottom - top };
  }

  function applySelectedCrop() {
    if (!originalImage) return;
    const canvas = document.createElement("canvas");
    const left = Math.round(cropRect.x * originalImage.naturalWidth);
    const top = Math.round(cropRect.y * originalImage.naturalHeight);
    canvas.width = Math.max(1, Math.round(cropRect.width * originalImage.naturalWidth));
    canvas.height = Math.max(1, Math.round(cropRect.height * originalImage.naturalHeight));
    canvas.getContext("2d").drawImage(
      originalImage, left, top, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height
    );
    const croppedImage = new Image();
    croppedImage.onload = () => {
      sourceImage = croppedImage;
      sourceRatio = croppedImage.naturalWidth / croppedImage.naturalHeight;
      els.sourceThumbnail.src = canvas.toDataURL("image/png");
      const width = clamp(Number(els.widthInput.value), 10, 250);
      if (els.keepRatio.checked) {
        els.heightInput.value = clamp(Math.round(width / sourceRatio), 10, 250);
      }
      els.cropDialog.close();
    };
    croppedImage.src = canvas.toDataURL("image/png");
  }

  function generatePattern() {
    if (!sourceImage) return;
    const width = clamp(Number(els.widthInput.value), 10, 250);
    const height = clamp(Number(els.heightInput.value), 10, 250);
    const paletteMode = currentPaletteMode();
    const availablePalette = paletteFor(paletteMode);
    const palette = els.useOwnedColors.checked
      ? availablePalette.filter(color => ownedColors[paletteMode].has(colorKey(color)))
      : availablePalette;
    if (els.useOwnedColors.checked && palette.length === 0) {
      updateOwnedColorsSummary();
      els.chooseOwnedColors.focus();
      return;
    }
    const colorCount = els.useOwnedColors.checked
      ? Math.min(Number(els.colorCount.value), palette.length)
      : Number(els.colorCount.value);
    const pixels = samplePixels(sourceImage, width, height);
    const result = quantizePixels(pixels, width, height, colorCount, palette, paletteMode === "dmc" || els.useOwnedColors.checked);

    patternData = result;
    els.emptyState.hidden = true;
    els.canvasWrap.hidden = false;
    els.previewStage.classList.add("has-pattern");
    els.sizeStat.textContent = `${width} × ${height}`;
    els.colorStat.textContent = result.colors.length;
    els.stitchStat.textContent = (width * height).toLocaleString();
    drawPattern(result, zoom, showGrid, showSymbols);
    renderLegend(result);
    els.previewStage.scrollTo({ left: 0, top: 0 });
    els.previewStage.focus({ preventScroll: true });
  }

  function setZoom(next, redraw = true) {
    zoom = clamp(next, 50, 200);
    els.zoomOutput.value = `${zoom}%`;
    els.zoomOutput.textContent = `${zoom}%`;
    if (patternData && redraw) drawPattern(patternData, zoom, showGrid, showSymbols);
  }

  function setupPreviewNavigation() {
    let dragging = false;
    let dragPointerId = null;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let startScrollTop = 0;
    let pinchStartDistance = 0;
    let pinchStartZoom = zoom;
    const activeTouches = new Map();

    function getPinchState() {
      const points = Array.from(activeTouches.values()).slice(0, 2);
      if (points.length < 2) return null;
      return {
        distance: Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y),
        x: (points[0].x + points[1].x) / 2,
        y: (points[0].y + points[1].y) / 2
      };
    }

    function startPinch() {
      const pinch = getPinchState();
      if (!pinch) return;
      pinchStartDistance = Math.max(pinch.distance, 1);
      pinchStartZoom = zoom;
    }

    function zoomAtPinch(pinch) {
      const nextZoom = clamp(Math.round((pinchStartZoom * pinch.distance / pinchStartDistance) / 5) * 5, 50, 200);
      if (nextZoom === zoom) return;

      const previousCell = Math.round(10 * zoom / 100);
      const nextCell = Math.round(10 * nextZoom / 100);
      if (nextCell === previousCell) {
        setZoom(nextZoom, false);
        return;
      }

      const oldBounds = els.canvasWrap.getBoundingClientRect();
      const scale = nextCell / previousCell;
      const targetLeft = pinch.x - (pinch.x - oldBounds.left) * scale;
      const targetTop = pinch.y - (pinch.y - oldBounds.top) * scale;
      setZoom(nextZoom);

      requestAnimationFrame(() => {
        const newBounds = els.canvasWrap.getBoundingClientRect();
        els.previewStage.scrollLeft += newBounds.left - targetLeft;
        els.previewStage.scrollTop += newBounds.top - targetTop;
      });
    }

    els.previewStage.addEventListener("wheel", event => {
      if (!patternData || (!event.ctrlKey && !event.metaKey)) return;
      event.preventDefault();

      const previousZoom = zoom;
      const nextZoom = clamp(zoom + (event.deltaY < 0 ? 25 : -25), 50, 200);
      if (nextZoom === previousZoom) return;

      const oldBounds = els.canvasWrap.getBoundingClientRect();
      const scale = Math.round(10 * nextZoom / 100) / Math.round(10 * previousZoom / 100);
      setZoom(nextZoom);

      requestAnimationFrame(() => {
        const newBounds = els.canvasWrap.getBoundingClientRect();
        const targetLeft = event.clientX - (event.clientX - oldBounds.left) * scale;
        const targetTop = event.clientY - (event.clientY - oldBounds.top) * scale;
        els.previewStage.scrollLeft += newBounds.left - targetLeft;
        els.previewStage.scrollTop += newBounds.top - targetTop;
      });
    }, { passive: false });

    els.previewStage.addEventListener("keydown", event => {
      const direction = {
        ArrowLeft: [-1, 0],
        ArrowRight: [1, 0],
        ArrowUp: [0, -1],
        ArrowDown: [0, 1]
      }[event.key];

      if (!direction) return;
      event.preventDefault();
      const step = event.shiftKey ? 120 : 40;
      els.previewStage.scrollBy({
        left: direction[0] * step,
        top: direction[1] * step,
        behavior: "smooth"
      });
    });

    els.previewStage.addEventListener("pointerdown", event => {
      if (!patternData || event.button !== 0) return;
      els.previewStage.focus({ preventScroll: true });

      if (event.pointerType === "touch") {
        activeTouches.set(event.pointerId, { x: event.clientX, y: event.clientY });
      }

      if (activeTouches.size >= 2) {
        dragging = false;
        dragPointerId = null;
        els.previewStage.classList.remove("is-dragging");
        startPinch();
      } else {
        dragging = true;
        dragPointerId = event.pointerId;
        startX = event.clientX;
        startY = event.clientY;
        startScrollLeft = els.previewStage.scrollLeft;
        startScrollTop = els.previewStage.scrollTop;
        els.previewStage.classList.add("is-dragging");
      }

      els.previewStage.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    els.previewStage.addEventListener("pointermove", event => {
      if (event.pointerType === "touch" && activeTouches.has(event.pointerId)) {
        activeTouches.set(event.pointerId, { x: event.clientX, y: event.clientY });
        const pinch = getPinchState();
        if (pinch) {
          zoomAtPinch(pinch);
          return;
        }
      }

      if (!dragging || dragPointerId !== event.pointerId) return;
      els.previewStage.scrollLeft = startScrollLeft - (event.clientX - startX);
      els.previewStage.scrollTop = startScrollTop - (event.clientY - startY);
    });

    const finishPointer = event => {
      if (event.pointerType === "touch" && activeTouches.has(event.pointerId)) {
        activeTouches.delete(event.pointerId);
        if (els.previewStage.hasPointerCapture(event.pointerId)) {
          els.previewStage.releasePointerCapture(event.pointerId);
        }

        if (activeTouches.size >= 2) {
          startPinch();
        } else if (activeTouches.size === 1) {
          const [pointerId, point] = Array.from(activeTouches.entries())[0];
          dragging = true;
          dragPointerId = pointerId;
          startX = point.x;
          startY = point.y;
          startScrollLeft = els.previewStage.scrollLeft;
          startScrollTop = els.previewStage.scrollTop;
          els.previewStage.classList.add("is-dragging");
        } else {
          dragging = false;
          dragPointerId = null;
          els.previewStage.classList.remove("is-dragging");
        }
        return;
      }

      if (dragPointerId !== event.pointerId) return;
      dragging = false;
      dragPointerId = null;
      els.previewStage.classList.remove("is-dragging");
      if (els.previewStage.hasPointerCapture(event.pointerId)) {
        els.previewStage.releasePointerCapture(event.pointerId);
      }
    };
    els.previewStage.addEventListener("pointerup", finishPointer);
    els.previewStage.addEventListener("pointercancel", finishPointer);
  }
});

function hexToRgb(hex) {
  const value = parseInt(hex.slice(1), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function samplePixels(image, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(image, 0, 0, width, height);
  const data = ctx.getImageData(0, 0, width, height).data;
  const pixels = [];
  for (let i = 0; i < data.length; i += 4) pixels.push([data[i], data[i + 1], data[i + 2]]);
  return pixels;
}

function quantizePixels(pixels, width, height, count, palette, mapToPalette) {
  let centers = seededCenters(pixels, count);
  for (let pass = 0; pass < 8; pass++) {
    const sums = centers.map(() => [0, 0, 0, 0]);
    for (const pixel of pixels) {
      const index = nearestIndex(pixel, centers);
      const sum = sums[index];
      sum[0] += pixel[0]; sum[1] += pixel[1]; sum[2] += pixel[2]; sum[3]++;
    }
    centers = centers.map((center, index) => {
      const sum = sums[index];
      return sum[3] ? [sum[0] / sum[3], sum[1] / sum[3], sum[2] / sum[3]] : center;
    });
  }

  let selected;
  if (mapToPalette) {
    const mapped = [];
    const seen = new Set();
    for (const center of centers) {
      const match = palette[nearestIndex(center, palette.map(color => color.rgb))];
      const key = match.code + match.hex;
      if (!seen.has(key)) {
        seen.add(key);
        mapped.push(match);
      }
    }
    if (mapped.length < count) {
      const used = new Set(mapped.map(color => color.code + color.hex));
      const extras = palette.filter(color => !used.has(color.code + color.hex));
      for (const extra of extras) {
        if (mapped.length >= count) break;
        mapped.push(extra);
      }
    }
    selected = mapped.slice(0, count);
  } else {
    selected = centers.slice(0, count).map((center, index) => ({
      code: `C${index + 1}`,
      name: `Color ${index + 1}`,
      hex: rgbToHex(center),
      rgb: center
    }));
  }

  const grid = pixels.map(pixel => nearestIndex(pixel, selected.map(color => color.rgb)));
  const counts = Array(selected.length).fill(0);
  grid.forEach(index => counts[index]++);
  const used = counts.map((countValue, index) => ({ index, countValue })).filter(item => item.countValue > 0);
  const remap = new Map();
  used.forEach((item, newIndex) => remap.set(item.index, newIndex));
  const compactColors = used.map(item => ({
    ...selected[item.index],
    count: item.countValue,
    symbol: symbols[used.indexOf(item)]
  }));
  const compactGrid = grid.map(index => remap.has(index) ? remap.get(index) : 0);
  return { width, height, colors: compactColors, grid: compactGrid };
}

function seededCenters(pixels, count) {
  const step = Math.max(1, Math.floor(pixels.length / 400));
  const candidates = [];
  for (let i = 0; i < pixels.length; i += step) candidates.push(pixels[i]);
  const result = [];
  if (!candidates.length) return [[255, 255, 255]];
  result.push(candidates[Math.floor(Math.random() * candidates.length)]);
  while (result.length < count) {
    let farthest = candidates[0];
    let farthestDistance = -1;
    for (const candidate of candidates) {
      const distance = Math.min(...result.map(center => colorDistance(candidate, center)));
      if (distance > farthestDistance) {
        farthestDistance = distance;
        farthest = candidate;
      }
    }
    result.push(farthest);
  }
  return result;
}

function nearestIndex(color, colors) {
  let nearest = 0;
  let nearestDistance = Infinity;
  for (let i = 0; i < colors.length; i++) {
    const distance = colorDistance(color, colors[i]);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = i;
    }
  }
  return nearest;
}

function colorDistance(a, b) {
  const dr = a[0] - b[0];
  const dg = a[1] - b[1];
  const db = a[2] - b[2];
  return dr * dr + dg * dg + db * db;
}

function rgbToHex(rgb) {
  return "#" + rgb.map(value => clamp(Math.round(value), 0, 255).toString(16).padStart(2, "0")).join("");
}

function drawPattern(pattern, zoomPercent, showGrid, showSymbols) {
  const canvas = document.getElementById("patternCanvas");
  const cell = Math.round(10 * zoomPercent / 100);
  drawPatternCanvas(canvas, pattern, cell, showGrid, showSymbols, 0, 0, pattern.width, pattern.height);
  document.getElementById("canvasWrap").style.width = `${canvas.width}px`;
  document.getElementById("canvasWrap").style.height = `${canvas.height}px`;
}

function drawPatternCanvas(canvas, pattern, cell, showGrid, showSymbols, startX, startY, width, height) {
  canvas.width = width * cell;
  canvas.height = height * cell;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const index = pattern.grid[(startY + y) * pattern.width + startX + x];
      const color = pattern.colors[index];
      ctx.fillStyle = color.hex;
      ctx.fillRect(x * cell, y * cell, cell, cell);

      if (showSymbols && cell >= 8) {
        const luminance = (color.rgb[0] * 299 + color.rgb[1] * 587 + color.rgb[2] * 114) / 1000;
        ctx.fillStyle = luminance < 150 ? "rgba(255,255,255,.92)" : "rgba(25,25,25,.78)";
        ctx.font = `700 ${Math.max(6, Math.floor(cell * 0.68))}px DM Sans, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(color.symbol, x * cell + cell / 2, y * cell + cell / 2 + 0.5);
      }
    }
  }

  if (showGrid) {
    ctx.beginPath();
    ctx.strokeStyle = "rgba(45,45,45,.22)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x++) {
      ctx.moveTo(x * cell + 0.5, 0);
      ctx.lineTo(x * cell + 0.5, canvas.height);
    }
    for (let y = 0; y <= height; y++) {
      ctx.moveTo(0, y * cell + 0.5);
      ctx.lineTo(canvas.width, y * cell + 0.5);
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = "rgba(45,45,45,.7)";
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= width; x++) {
      if ((startX + x) % 10 !== 0) continue;
      ctx.moveTo(x * cell + 0.5, 0);
      ctx.lineTo(x * cell + 0.5, canvas.height);
    }
    for (let y = 0; y <= height; y++) {
      if ((startY + y) % 10 !== 0) continue;
      ctx.moveTo(0, y * cell + 0.5);
      ctx.lineTo(canvas.width, y * cell + 0.5);
    }
    ctx.stroke();
  }
}

function renderLegend(pattern) {
  const legend = document.getElementById("legendList");
  document.getElementById("legendCount").textContent = `${pattern.colors.length} ${pattern.colors.length === 1 ? "color" : "colors"}`;
  legend.innerHTML = "";
  pattern.colors
    .map((color, index) => ({ color, index }))
    .sort((a, b) => b.color.count - a.color.count)
    .forEach(({ color }) => {
      const luminance = (color.rgb[0] * 299 + color.rgb[1] * 587 + color.rgb[2] * 114) / 1000;
      const item = document.createElement("div");
      item.className = "legend-item";
      item.innerHTML = `
        <div class="legend-swatch" style="background:${color.hex};color:${luminance < 150 ? "#fff" : "#262626"}">
          ${color.symbol}
        </div>
        <div class="legend-details">
          <strong>${escapeHtml(color.name)}</strong>
          <span>${color.code} · ${color.hex.toUpperCase()}</span>
        </div>
        <div class="legend-count">
          <strong>${color.count.toLocaleString()}</strong>
          <span>stitches</span>
        </div>`;
      legend.appendChild(item);
    });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}
