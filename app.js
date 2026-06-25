const outfits = [
  {
    id: "sharp-neutral",
    name: "Sharp Neutral",
    tags: ["work", "classic", "minimal", "neutral", "tailored", "mild", "capsule", "premium"],
    price: "Premium",
    boldness: 34,
    items: ["Stone blazer", "Ivory knit top", "Charcoal trousers", "Loafers"],
    reason: "Polished proportions with a quiet palette for meetings and long office days.",
    colors: ["#c8beb1", "#f4eee2", "#34383c", "#1f2428"],
    bg: "linear-gradient(135deg, #c8beb1, #6f7b77)",
    tones: ["fair", "medium", "olive", "deep"],
    sizes: ["petite", "regular", "tall", "plus"],
  },
  {
    id: "creative-office",
    name: "Creative Office",
    tags: ["work", "creative", "earth", "tailored", "mild", "capsule", "premium"],
    price: "Premium",
    boldness: 67,
    items: ["Moss overshirt", "Cream tee", "Wide-leg trousers", "Stacked boots"],
    reason: "A structured base with a stronger color story, useful when workwear can have personality.",
    colors: ["#64755b", "#f1ead9", "#3d4745", "#2b2520"],
    bg: "linear-gradient(135deg, #64755b, #c9ad65)",
    tones: ["medium", "olive", "deep"],
    sizes: ["regular", "tall", "plus"],
  },
  {
    id: "weekend-cool",
    name: "Weekend Cool",
    tags: ["casual", "street", "cool", "relaxed", "warm", "budget"],
    price: "Budget",
    boldness: 58,
    items: ["Washed denim jacket", "White tank", "Loose chinos", "Retro sneakers"],
    reason: "Easy layers and breathable pieces for casual plans without looking underdone.",
    colors: ["#7893a3", "#ffffff", "#b4a77d", "#33414b"],
    bg: "linear-gradient(135deg, #7893a3, #e9dfc7)",
    tones: ["fair", "medium", "olive"],
    sizes: ["petite", "regular", "tall"],
  },
  {
    id: "monochrome-street",
    name: "Monochrome Street",
    tags: ["casual", "street", "mono", "oversized", "mild", "capsule", "budget"],
    price: "Budget",
    boldness: 72,
    items: ["Black bomber", "Graphite tee", "Cargo pants", "Chunky trainers"],
    reason: "A strong silhouette and practical pockets, balanced by one tight color family.",
    colors: ["#16191c", "#3b3f44", "#24282d", "#eef0ed"],
    bg: "linear-gradient(135deg, #16191c, #747b82)",
    tones: ["fair", "medium", "olive", "deep"],
    sizes: ["regular", "tall", "plus"],
  },
  {
    id: "warm-date",
    name: "Warm Date Night",
    tags: ["date", "classic", "earth", "tailored", "warm", "premium"],
    price: "Premium",
    boldness: 51,
    items: ["Suede jacket", "Black fine-gauge top", "Straight denim", "Chelsea boots"],
    reason: "Soft texture up top, clean lines below, and enough contrast for evening light.",
    colors: ["#9d714f", "#171717", "#475363", "#231f1b"],
    bg: "linear-gradient(135deg, #9d714f, #2f3d4d)",
    tones: ["fair", "medium", "olive", "deep"],
    sizes: ["petite", "regular", "tall"],
  },
  {
    id: "bright-social",
    name: "Bright Social",
    tags: ["date", "event", "creative", "bright", "relaxed", "warm", "budget"],
    price: "Budget",
    boldness: 88,
    items: ["Tomato camp shirt", "Ecru tank", "Pleated shorts", "Canvas sneakers"],
    reason: "High-energy color with relaxed shapes for outdoor dinners, parties, or vacation plans.",
    colors: ["#e4574f", "#efe5d1", "#b9a36d", "#f7f7f2"],
    bg: "linear-gradient(135deg, #e4574f, #f0c85a)",
    tones: ["deep", "medium", "olive"],
    sizes: ["petite", "regular", "plus"],
  },
  {
    id: "rain-ready",
    name: "Rain Ready",
    tags: ["work", "casual", "minimal", "cool", "relaxed", "rain", "capsule", "premium"],
    price: "Premium",
    boldness: 42,
    items: ["Navy raincoat", "Slate merino layer", "Tapered tech pants", "Waterproof boots"],
    reason: "Weather-aware layers that still read intentional when you arrive indoors.",
    colors: ["#243a4a", "#718390", "#38434a", "#11191d"],
    bg: "linear-gradient(135deg, #243a4a, #9fb2bd)",
    tones: ["fair", "medium", "olive", "deep"],
    sizes: ["regular", "tall", "plus"],
  },
  {
    id: "cold-classic",
    name: "Cold Classic",
    tags: ["work", "date", "classic", "neutral", "tailored", "cold", "capsule", "premium"],
    price: "Premium",
    boldness: 39,
    items: ["Wool overcoat", "Ribbed turtleneck", "Pressed trousers", "Leather boots"],
    reason: "Warm, formal, and reusable across work, dinners, and travel days.",
    colors: ["#6c6258", "#e2dccf", "#333234", "#211d1a"],
    bg: "linear-gradient(135deg, #6c6258, #c9c0b2)",
    tones: ["fair", "medium", "olive", "deep"],
    sizes: ["petite", "regular", "tall", "plus"],
  },
  {
    id: "gallery-event",
    name: "Gallery Event",
    tags: ["event", "creative", "mono", "oversized", "mild", "premium"],
    price: "Premium",
    boldness: 81,
    items: ["Cropped black jacket", "White sculptural shirt", "Barrel-leg trousers", "Square-toe shoes"],
    reason: "Architectural shapes for an event where the outfit can lead the conversation.",
    colors: ["#17191b", "#f6f1e8", "#20252b", "#1b1b1b"],
    bg: "linear-gradient(135deg, #17191b, #a9a196)",
    tones: ["fair", "deep", "medium"],
    sizes: ["regular", "tall"],
  },
];

const state = {
  occasion: "work",
  vibe: "minimal",
  boldness: 45,
  fit: "relaxed",
  bodySize: "regular",
  weather: "warm",
  palette: "neutral",
  skinTone: "medium",
  clothFit: "relaxed",
  filter: "all",
  saved: [],
  cameraStream: null,
  scanSource: null,
  sourceRatio: 4 / 3,
};

const selectors = {
  featured: document.querySelector("#featuredLook"),
  grid: document.querySelector("#recommendationGrid"),
  title: document.querySelector("#resultTitle"),
  matchScore: document.querySelector("#matchScore"),
  saved: document.querySelector("#savedLooks"),
  boldness: document.querySelector("#boldness"),
  boldnessValue: document.querySelector("#boldnessValue"),
  cameraBox: document.querySelector(".camera-box"),
  cameraPreview: document.querySelector("#cameraPreview"),
  scanCanvas: document.querySelector("#scanCanvas"),
  scanStatus: document.querySelector("#scanStatus"),
  scanResult: document.querySelector("#scanResult"),
  colorStrip: document.querySelector("#colorStrip"),
  toneSuggestion: document.querySelector("#toneSuggestion"),
  analyzeClothButton: document.querySelector("#analyzeClothButton"),
  clothUpload: document.querySelector("#clothUpload"),
};

const toneSuggestions = {
  fair: {
    title: "Best cloth colors for fair tone",
    colors: ["#223b68", "#8aa4c8", "#d97a84", "#f3eee5", "#3d4148"],
    text: "Navy, dusty blue, rose, charcoal, and soft ivory add contrast without washing the tone out.",
    items: "Try: navy jacket, cool blue shirt, rose hoodie, charcoal trousers.",
  },
  medium: {
    title: "Best cloth colors for medium tone",
    colors: ["#6f7d3c", "#087f6f", "#efe2c8", "#315f88", "#a7653c"],
    text: "Olive, teal, cream, denim blue, and warm camel usually look balanced and rich.",
    items: "Try: olive overshirt, teal tee, cream hoodie, denim jacket.",
  },
  olive: {
    title: "Best cloth colors for olive tone",
    colors: ["#596b36", "#9a4f2b", "#f1eadb", "#30363d", "#4f6f83"],
    text: "Moss, rust, ivory, charcoal, chocolate, and muted blue work well with olive undertones.",
    items: "Try: moss shirt, rust sweatshirt, ivory knit, charcoal pants.",
  },
  deep: {
    title: "Best cloth colors for deep tone",
    colors: ["#f7f1e5", "#1f5fd1", "#087f6f", "#d94c3f", "#b99a55"],
    text: "Ivory, cobalt, emerald, tomato red, gold, and bold contrast are strong choices.",
    items: "Try: ivory hoodie, cobalt jacket, emerald shirt, red accent layer.",
  },
};

function scoreOutfit(outfit) {
  const exactMatches = [
    state.occasion,
    state.vibe,
    state.fit,
    state.weather,
    state.palette,
  ].filter((tag) => outfit.tags.includes(tag)).length;
  const boldnessDelta = Math.abs(outfit.boldness - state.boldness);
  const boldnessScore = Math.max(0, 30 - boldnessDelta * 0.45);
  const toneScore = outfit.tones.includes(state.skinTone) ? 8 : -4;
  const sizeScore = outfit.sizes.includes(state.bodySize) ? 8 : -6;
  const filterScore = state.filter === "all" || outfit.tags.includes(state.filter) ? 18 : -35;
  return Math.round(34 + exactMatches * 9 + boldnessScore + toneScore + sizeScore + filterScore);
}

function rankedOutfits() {
  return outfits
    .map((outfit) => ({ ...outfit, score: Math.min(99, Math.max(4, scoreOutfit(outfit))) }))
    .filter((outfit) => state.filter === "all" || outfit.tags.includes(state.filter))
    .sort((a, b) => b.score - a.score);
}

function colorVars(outfit) {
  const [jacket, top, bottom, shoes] = outfit.colors;
  return `--jacket:${jacket};--top:${top};--bottom:${bottom};--shoes:${shoes};--look-bg:${outfit.bg}`;
}

function renderVisual(outfit) {
  return `
    <div class="look-visual" style="${colorVars(outfit)}" aria-hidden="true">
      <span class="hanger"></span>
      <span class="piece jacket-piece"></span>
      <span class="piece top-piece"></span>
      <span class="piece bottom-piece"></span>
      <span class="shoe-row"><span></span><span></span></span>
    </div>
  `;
}

function renderFeatured(outfit) {
  selectors.featured.innerHTML = `
    ${renderVisual(outfit)}
    <div class="look-copy">
      <p class="meta">${outfit.price} - ${outfit.score}% profile match</p>
      <h3>${outfit.name}</h3>
      <p>${outfit.reason}</p>
      <ul class="item-list">
        ${outfit.items.map((item, index) => `<li class="item-line"><strong>${item}</strong><span>Item ${index + 1}</span></li>`).join("")}
      </ul>
      <button class="save-button" data-save="${outfit.id}" type="button">${state.saved.includes(outfit.id) ? "Saved" : "Save look"}</button>
    </div>
  `;
}

function renderGrid(outfitList) {
  selectors.grid.innerHTML = outfitList
    .slice(1, 7)
    .map(
      (outfit) => `
        <article class="outfit-card">
          <div class="mini-visual" style="${colorVars(outfit)}" aria-hidden="true"></div>
          <div>
            <h3>${outfit.name}</h3>
            <p class="meta">${outfit.items.slice(0, 2).join(" - ")}</p>
          </div>
          <div class="card-bottom">
            <span class="match">${outfit.score}% match</span>
            <button class="save-button" data-save="${outfit.id}" type="button">${state.saved.includes(outfit.id) ? "Saved" : "Save"}</button>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderSaved() {
  if (!state.saved.length) {
    selectors.saved.textContent = "No saved looks yet.";
    return;
  }
  selectors.saved.innerHTML = state.saved
    .map((id) => outfits.find((outfit) => outfit.id === id))
    .filter(Boolean)
    .map((outfit) => `<span class="saved-chip">${outfit.name}</span>`)
    .join("");
}

function renderToneSuggestion() {
  const suggestion = toneSuggestions[state.skinTone] || toneSuggestions.medium;
  selectors.toneSuggestion.innerHTML = `
    <strong>${suggestion.title}</strong>
    <div class="tone-color-row">
      ${suggestion.colors.map((color) => `<span class="tone-color" style="--tone-color: ${color}"></span>`).join("")}
    </div>
    <p>${suggestion.text}</p>
    <p>${suggestion.items}</p>
  `;
}

function rgbToHsl(red, green, blue) {
  const r = red / 255;
  const g = green / 255;
  const b = blue / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  if (max === min) return { hue: 0, saturation: 0, lightness };
  const delta = max - min;
  const saturation = lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);
  let hue = 0;
  if (max === r) hue = (g - b) / delta + (g < b ? 6 : 0);
  if (max === g) hue = (b - r) / delta + 2;
  if (max === b) hue = (r - g) / delta + 4;
  return { hue: hue * 60, saturation, lightness };
}

function detectPalette({ hue, saturation, lightness }) {
  if (lightness < 0.18 || saturation < 0.12) return "mono";
  if (hue >= 15 && hue <= 80) return "earth";
  if (hue >= 160 && hue <= 245) return "cool";
  if (saturation > 0.48) return "bright";
  return "neutral";
}

function analyzeClothImage() {
  const canvas = selectors.scanCanvas;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const { data, width, height } = context.getImageData(0, 0, canvas.width, canvas.height);
  const validation = validateClothingPhoto(data, width, height);
  if (!validation.valid) {
    return { valid: false, reason: validation.reason, metrics: validation.metrics };
  }
  const buckets = new Map();
  let totalLightness = 0;
  let totalSaturation = 0;
  let sampleCount = 0;

  for (let y = Math.floor(height * 0.18); y < height * 0.86; y += 8) {
    for (let x = Math.floor(width * 0.12); x < width * 0.88; x += 8) {
      const index = (y * width + x) * 4;
      const red = data[index];
      const green = data[index + 1];
      const blue = data[index + 2];
      const alpha = data[index + 3];
      if (alpha < 200) continue;
      const hsl = rgbToHsl(red, green, blue);
      totalLightness += hsl.lightness;
      totalSaturation += hsl.saturation;
      sampleCount += 1;
      const key = `${Math.round(red / 32) * 32},${Math.round(green / 32) * 32},${Math.round(blue / 32) * 32}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
  }

  const dominant = [...buckets.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([key]) => key.split(",").map(Number));
  const [red, green, blue] = dominant[0] || [128, 128, 128];
  const hsl = rgbToHsl(red, green, blue);
  const palette = detectPalette(hsl);
  const averageLightness = totalLightness / Math.max(1, sampleCount);
  const averageSaturation = totalSaturation / Math.max(1, sampleCount);
  let score = 44;

  score += palette === state.palette ? 10 : -7;
  score += vibeColorScore(state.vibe, palette);
  score += occasionColorScore(state.occasion, averageSaturation);
  score += lightnessQualityScore(averageLightness);
  score += boldnessMatchScore(state.boldness, averageSaturation);
  score += skinToneColorScore(state.skinTone, palette, averageLightness, averageSaturation);
  score += bodySizeStyleScore(state.bodySize, palette, averageLightness, averageSaturation);
  const photoFitAssessment = estimateWornClothingFit(data, width, height, dominant[0]);
  const fitAssessment = photoFitAssessment.detected ? photoFitAssessment : assessFitForBody();
  score += fitAssessment.score;

  score = Math.min(94, Math.max(18, Math.round(score)));
  return { valid: true, score, palette, averageLightness, averageSaturation, dominant, fitAssessment };
}

function isSkinPixel(red, green, blue) {
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const chroma = max - min;
  const y = 0.299 * red + 0.587 * green + 0.114 * blue;
  const cb = 128 - 0.168736 * red - 0.331264 * green + 0.5 * blue;
  const cr = 128 + 0.5 * red - 0.418688 * green - 0.081312 * blue;
  return (
    red > 55 &&
    green > 35 &&
    blue > 20 &&
    red > blue &&
    red > green * 0.92 &&
    chroma > 14 &&
    y > 45 &&
    cb >= 77 &&
    cb <= 135 &&
    cr >= 133 &&
    cr <= 185
  );
}

function estimateWornClothingFit(data, width, height, fallbackColor) {
  const skinPoints = [];
  for (let y = Math.floor(height * 0.08); y < Math.floor(height * 0.58); y += 3) {
    for (let x = Math.floor(width * 0.22); x < Math.floor(width * 0.78); x += 3) {
      const index = (y * width + x) * 4;
      if (isSkinPixel(data[index], data[index + 1], data[index + 2])) {
        skinPoints.push([x, y]);
      }
    }
  }

  if (skinPoints.length < 120) {
    return {
      detected: false,
      label: "Manual fit check",
      status: "warning",
      score: -2,
      advice: "No worn-clothing body scale was detected. Use the fit selector or upload a full upper-body clothing photo.",
    };
  }

  const faceBox = boxFromPoints(skinPoints);
  const faceWidth = Math.max(24, faceBox.maxX - faceBox.minX);
  const faceHeight = Math.max(24, faceBox.maxY - faceBox.minY);
  const centerX = (faceBox.minX + faceBox.maxX) / 2;
  const sampleY = Math.min(height - 12, faceBox.maxY + faceHeight * 0.72);
  const clothColor = sampleClothColor(data, width, height, centerX, sampleY, fallbackColor);
  const clothPoints = [];

  for (let y = Math.max(faceBox.maxY, Math.floor(height * 0.28)); y < height - 6; y += 3) {
    for (let x = Math.floor(width * 0.05); x < Math.floor(width * 0.95); x += 3) {
      const index = (y * width + x) * 4;
      const red = data[index];
      const green = data[index + 1];
      const blue = data[index + 2];
      if (isSkinPixel(red, green, blue)) continue;
      if (colorDistance([red, green, blue], clothColor) < 64) {
        clothPoints.push([x, y]);
      }
    }
  }

  if (clothPoints.length < 180) {
    return {
      detected: false,
      label: "Manual fit check",
      status: "warning",
      score: -2,
      advice: "The clothing area was not clear enough to estimate size from the photo.",
    };
  }

  const clothBox = boxFromPoints(clothPoints);
  const clothingWidth = clothBox.maxX - clothBox.minX;
  const clothingHeight = clothBox.maxY - clothBox.minY;
  const widthRatio = clothingWidth / faceWidth;
  const heightRatio = clothingHeight / faceHeight;
  const size = state.bodySize;
  const looseLimit = size === "tall" ? 2.1 : size === "plus" ? 2.0 : size === "petite" ? 1.55 : 1.7;
  const baggyLimit = size === "tall" ? 2.55 : size === "plus" ? 2.45 : size === "petite" ? 2.0 : 2.25;
  const tightLimit = size === "plus" ? 1.08 : size === "petite" ? 0.95 : 1.02;

  if (widthRatio >= baggyLimit) {
    return {
      detected: true,
      label: "Too baggy",
      status: "warning",
      score: -20,
      advice: `The clothing width is very large for the visible body scale (${widthRatio.toFixed(1)}x head width). Try one size down or a hoodie with narrower sleeves and shoulder width.`,
    };
  }

  if (widthRatio >= looseLimit || (widthRatio >= looseLimit - 0.12 && heightRatio > 0.75)) {
    return {
      detected: true,
      label: "Too loose",
      status: "warning",
      score: -15,
      advice: `The cloth looks loose on the person, especially through the shoulder and sleeve area (${widthRatio.toFixed(1)}x head width). A regular or slightly relaxed size would fit better.`,
    };
  }

  if (widthRatio <= tightLimit) {
    return {
      detected: true,
      label: "Too fitted",
      status: "warning",
      score: -14,
      advice: `The clothing area looks narrow for the visible body scale (${widthRatio.toFixed(1)}x head width). Try a relaxed size for easier movement.`,
    };
  }

  return {
    detected: true,
    label: "Good size",
    status: "good",
    score: 6,
    advice: `The clothing size looks balanced for the visible body scale (${widthRatio.toFixed(1)}x head width).`,
  };
}

function boxFromPoints(points) {
  return points.reduce(
    (box, [x, y]) => ({
      minX: Math.min(box.minX, x),
      minY: Math.min(box.minY, y),
      maxX: Math.max(box.maxX, x),
      maxY: Math.max(box.maxY, y),
    }),
    { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity },
  );
}

function sampleClothColor(data, width, height, centerX, centerY, fallbackColor) {
  const colors = [];
  for (let y = Math.max(0, centerY - 24); y <= Math.min(height - 1, centerY + 24); y += 4) {
    for (let x = Math.max(0, centerX - 54); x <= Math.min(width - 1, centerX + 54); x += 4) {
      const index = (Math.round(y) * width + Math.round(x)) * 4;
      const color = [data[index], data[index + 1], data[index + 2]];
      if (!isSkinPixel(color[0], color[1], color[2])) colors.push(color);
    }
  }

  if (!colors.length) return fallbackColor || [128, 128, 128];
  const totals = colors.reduce(
    (sum, color) => [sum[0] + color[0], sum[1] + color[1], sum[2] + color[2]],
    [0, 0, 0],
  );
  return totals.map((value) => value / colors.length);
}

function colorDistance(first, second) {
  if (!second) return 0;
  return Math.sqrt(
    (first[0] - second[0]) ** 2 +
      (first[1] - second[1]) ** 2 +
      (first[2] - second[2]) ** 2,
  );
}

function validateClothingPhoto(data, width, height) {
  let checked = 0;
  let grayscaleLike = 0;
  let darkPixels = 0;
  let brightPixels = 0;
  let saturatedPixels = 0;
  let edgeHits = 0;
  let luminanceTotal = 0;

  for (let y = 8; y < height - 8; y += 6) {
    for (let x = 8; x < width - 8; x += 6) {
      const index = (y * width + x) * 4;
      const red = data[index];
      const green = data[index + 1];
      const blue = data[index + 2];
      const max = Math.max(red, green, blue);
      const min = Math.min(red, green, blue);
      const chroma = max - min;
      const luminance = 0.299 * red + 0.587 * green + 0.114 * blue;
      const rightIndex = (y * width + x + 6) * 4;
      const lowerIndex = ((y + 6) * width + x) * 4;
      const rightLum = 0.299 * data[rightIndex] + 0.587 * data[rightIndex + 1] + 0.114 * data[rightIndex + 2];
      const lowerLum = 0.299 * data[lowerIndex] + 0.587 * data[lowerIndex + 1] + 0.114 * data[lowerIndex + 2];

      checked += 1;
      luminanceTotal += luminance;
      if (chroma < 18) grayscaleLike += 1;
      if (luminance < 70) darkPixels += 1;
      if (luminance > 190) brightPixels += 1;
      if (chroma > 35) saturatedPixels += 1;
      if (Math.abs(luminance - rightLum) > 42 || Math.abs(luminance - lowerLum) > 42) edgeHits += 1;
    }
  }

  const metrics = {
    grayscaleRatio: grayscaleLike / Math.max(1, checked),
    darkRatio: darkPixels / Math.max(1, checked),
    brightRatio: brightPixels / Math.max(1, checked),
    saturatedRatio: saturatedPixels / Math.max(1, checked),
    edgeRatio: edgeHits / Math.max(1, checked),
    averageLuminance: luminanceTotal / Math.max(1, checked),
  };
  const documentLike =
    metrics.grayscaleRatio > 0.72 &&
    metrics.edgeRatio > 0.18 &&
    metrics.brightRatio > 0.35 &&
    (metrics.darkRatio > 0.005 || metrics.saturatedRatio < 0.05);
  const blankOrWallLike =
    metrics.grayscaleRatio > 0.86 &&
    metrics.edgeRatio < 0.08 &&
    metrics.saturatedRatio < 0.08;

  if (documentLike) {
    return {
      valid: false,
      reason: "This looks like a text or document photo, not a clothing item. Upload a clear photo of the cloth only.",
      metrics,
    };
  }

  if (blankOrWallLike) {
    return {
      valid: false,
      reason: "This image does not contain enough clothing detail or color variation. Place the cloth in the frame and try again.",
      metrics,
    };
  }

  return { valid: true, metrics };
}

function vibeColorScore(vibe, palette) {
  const goodMatches = {
    minimal: ["neutral", "mono"],
    creative: ["bright", "earth", "cool"],
    street: ["mono", "cool", "bright"],
    classic: ["neutral", "earth", "mono"],
  };
  return goodMatches[vibe]?.includes(palette) ? 7 : -5;
}

function occasionColorScore(occasion, saturation) {
  if (occasion === "work") return saturation < 0.42 ? 5 : -7;
  if (occasion === "event") return saturation > 0.28 ? 5 : -4;
  if (occasion === "date") return saturation > 0.16 && saturation < 0.62 ? 4 : -3;
  return 2;
}

function lightnessQualityScore(lightness) {
  if (lightness < 0.08 || lightness > 0.93) return -10;
  if (lightness < 0.18 || lightness > 0.84) return -4;
  return 4;
}

function boldnessMatchScore(targetBoldness, saturation) {
  const scannedBoldness = Math.round(saturation * 100);
  const delta = Math.abs(targetBoldness - scannedBoldness);
  if (delta <= 16) return 6;
  if (delta <= 32) return 1;
  return -5;
}

function skinToneColorScore(skinTone, palette, lightness, saturation) {
  const toneRules = {
    fair: palette === "cool" || (palette === "earth" && lightness < 0.68) ? 8 : -3,
    medium: ["earth", "cool", "bright"].includes(palette) ? 8 : -1,
    olive: ["earth", "mono", "cool"].includes(palette) ? 8 : -4,
    deep: palette === "bright" || palette === "neutral" || lightness > 0.42 ? 9 : -2,
  };
  const contrastBonus = skinTone === "deep" && lightness > 0.5 ? 3 : skinTone === "fair" && lightness < 0.55 ? 2 : 0;
  const saturationBonus = saturation > 0.34 && ["medium", "deep"].includes(skinTone) ? 2 : 0;
  return (toneRules[skinTone] || 0) + contrastBonus + saturationBonus;
}

function bodySizeStyleScore(bodySize, palette, lightness, saturation) {
  const isStructuredMood = ["mono", "neutral", "cool"].includes(palette);
  const isStatementMood = saturation > 0.44;
  const sizeRules = {
    petite: isStructuredMood && lightness < 0.74 ? 5 : -4,
    regular: 2,
    tall: isStatementMood || palette === "mono" ? 5 : -1,
    plus: isStructuredMood || lightness < 0.62 ? 5 : -4,
  };
  return sizeRules[bodySize] || 0;
}

function idealFitForBodySize(bodySize) {
  const guide = {
    petite: {
      ideal: "fitted or relaxed",
      avoid: ["baggy", "oversized"],
      reason: "very large volume can shorten the visual line",
    },
    regular: {
      ideal: "fitted, relaxed, or soft oversized",
      avoid: ["tight", "baggy"],
      reason: "balanced proportions work best when the cloth follows the body without pulling",
    },
    tall: {
      ideal: "relaxed or oversized",
      avoid: ["tight"],
      reason: "longer frames can carry more length and volume",
    },
    plus: {
      ideal: "relaxed with structure",
      avoid: ["tight", "baggy"],
      reason: "shape and drape usually look stronger than clingy or shapeless fabric",
    },
  };
  return guide[bodySize] || guide.regular;
}

function assessFitForBody() {
  const fit = state.clothFit;
  const size = state.bodySize;
  const goodFits = {
    petite: ["fitted", "relaxed"],
    regular: ["fitted", "relaxed", "oversized"],
    tall: ["relaxed", "oversized"],
    plus: ["relaxed", "oversized"],
  };
  const guide = idealFitForBodySize(size);

  if (fit === "tight") {
    return {
      label: "Too tight",
      status: "warning",
      score: size === "petite" ? -8 : -18,
      advice: `This may pull across the body. Choose ${guide.ideal} instead.`,
    };
  }

  if (fit === "baggy") {
    return {
      label: "Too baggy",
      status: "warning",
      score: size === "tall" ? -8 : -20,
      advice: `This may hide shape. Pick ${guide.ideal}; ${guide.reason}.`,
    };
  }

  if (fit === "oversized" && !goodFits[size].includes("oversized")) {
    return {
      label: "Too oversized",
      status: "warning",
      score: -14,
      advice: `Oversized can work, but for ${size} body size it needs cropped length or cleaner structure.`,
    };
  }

  if (fit === "fitted" && !goodFits[size].includes("fitted")) {
    return {
      label: "Too fitted",
      status: "warning",
      score: -14,
      advice: `This may look restrictive on a ${size} body profile. Choose ${guide.ideal} instead.`,
    };
  }

  if (goodFits[size].includes(fit)) {
    return {
      label: "Good fit",
      status: "good",
      score: 6,
      advice: `Manual setting says ${fit} is suitable for ${size} body size. Upload a worn-clothing photo for automatic size analysis.`,
    };
  }

  return {
    label: "Needs balancing",
    status: "warning",
    score: -2,
    advice: `Try ${guide.ideal}; ${guide.reason}.`,
  };
}

function verdictForScan(analysis) {
  const verdict = analysis.score >= 78 ? "Good choice" : analysis.score >= 62 ? "Works with styling" : "Not ideal";
  const brightnessText = analysis.averageLightness > 0.72 ? "very light" : analysis.averageLightness < 0.28 ? "deep toned" : "balanced";
  const saturationText = analysis.averageSaturation > 0.5 ? "bold" : analysis.averageSaturation < 0.18 ? "subtle" : "moderate";
  const bodyAdvice = {
    petite: "Shorter tops, clean vertical lines, and low-contrast bottoms will keep the proportion sharp.",
    regular: "You have room to choose either a clean fitted base or a relaxed layer depending on the occasion.",
    tall: "Longer layers, wider trousers, and confident color blocking will suit this profile well.",
    plus: "Structured fabric, open layers, and balanced contrast will make the outfit look intentional.",
  };
  const toneAdvice = {
    fair: "Your selected fair tone usually benefits from clear contrast or soft cool shades.",
    medium: "Your selected medium tone works well with earth, cool, and richer accent colors.",
    olive: "Your selected olive tone is strongest with earth shades, deep neutrals, and controlled cool colors.",
    deep: "Your selected deep tone can carry brighter colors and strong light-dark contrast beautifully.",
  };
  const perfectTone = {
    fair: "cool shades, soft contrast, navy, dusty blue, rose, and clean neutrals",
    medium: "earth tones, teal, cream, olive, denim blue, and rich accent colors",
    olive: "moss, rust, ivory, charcoal, chocolate, and muted blue",
    deep: "bright accents, ivory, cobalt, emerald, warm neutrals, and bold contrast",
  };
  const perfectFit = idealFitForBodySize(state.bodySize);
  const fitSource = analysis.fitAssessment.detected ? "photo-estimated" : "manual fallback";
  const suggestion =
    analysis.score >= 78
      ? `It fits your ${state.skinTone} tone, ${state.bodySize} body profile, and ${state.occasion} plan well.`
      : analysis.score >= 62
        ? `It can work, but balance the ${analysis.palette} color with ${state.palette === "mono" ? "black or white" : "a simpler neutral"} pieces.`
        : `It is not the best match for the selected body and tone profile. Use it as a small accent or try a different shade.`;

  return `
    <strong>AI photo scan: ${verdict} - ${analysis.score}% style fit</strong>
    <div class="fit-verdict">
      <span class="fit-chip ${analysis.fitAssessment.status === "good" ? "is-good" : "is-warning"}">${analysis.fitAssessment.label}</span>
      <span class="fit-chip">Best fit: ${perfectFit.ideal}</span>
    </div>
    <ul class="scan-breakdown">
      <li><strong>Photo type</strong><span>clothing image accepted</span></li>
      <li><strong>Size check</strong><span>${analysis.fitAssessment.label} (${fitSource})</span></li>
      <li><strong>Color mood</strong><span>${brightnessText}, ${saturationText} ${analysis.palette}</span></li>
      <li><strong>Recommendation</strong><span>${verdict}</span></li>
    </ul>
    <p>Detected a ${brightnessText}, ${saturationText} ${analysis.palette} cloth mood. ${suggestion}</p>
    <p>${analysis.fitAssessment.advice}</p>
    <p>Perfect color direction for ${state.skinTone} tone: ${perfectTone[state.skinTone]}.</p>
    <p>${toneAdvice[state.skinTone]} ${bodyAdvice[state.bodySize]}</p>
  `;
}

function renderDetectedColors(colors) {
  selectors.colorStrip.innerHTML = colors
    .map(([red, green, blue]) => `<span class="detected-color" style="--detected: rgb(${red}, ${green}, ${blue})"></span>`)
    .join("");
}

function colorToRgba(color, alpha) {
  return `rgba(${Math.round(color[0])}, ${Math.round(color[1])}, ${Math.round(color[2])}, ${alpha})`;
}

function darkenColor(color, amount = 0.72) {
  return color.map((value) => Math.max(0, Math.round(value * amount)));
}

function applyImageColorTheme(colors) {
  if (!colors?.length) return;
  const primary = colors[0];
  const secondary = colors[1] || colors[0];
  const accent = darkenColor(primary, 0.68);

  document.documentElement.style.setProperty("--bg-accent-a", colorToRgba(primary, 0.16));
  document.documentElement.style.setProperty("--bg-accent-b", colorToRgba(secondary, 0.14));
  document.documentElement.style.setProperty("--accent", `rgb(${accent.join(", ")})`);
  document.documentElement.style.setProperty("--accent-dark", `rgb(${darkenColor(accent, 0.72).join(", ")})`);
}

function samplePreviewPalette() {
  const canvas = selectors.scanCanvas;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  const { data, width, height } = context.getImageData(0, 0, canvas.width, canvas.height);
  const buckets = new Map();

  for (let y = Math.floor(height * 0.12); y < Math.floor(height * 0.88); y += 10) {
    for (let x = Math.floor(width * 0.1); x < Math.floor(width * 0.9); x += 10) {
      const index = (y * width + x) * 4;
      const red = data[index];
      const green = data[index + 1];
      const blue = data[index + 2];
      const luminance = 0.299 * red + 0.587 * green + 0.114 * blue;
      if (luminance < 22 || luminance > 238) continue;
      const key = `${Math.round(red / 32) * 32},${Math.round(green / 32) * 32},${Math.round(blue / 32) * 32}`;
      buckets.set(key, (buckets.get(key) || 0) + 1);
    }
  }

  return [...buckets.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key]) => key.split(",").map(Number));
}

function resizeScannerToSource(source) {
  const ratio = Math.max(0.56, Math.min(1.78, source.width / source.height));
  const canvasWidth = 420;
  const canvasHeight = Math.round(canvasWidth / ratio);
  state.sourceRatio = ratio;
  selectors.scanCanvas.width = canvasWidth;
  selectors.scanCanvas.height = canvasHeight;
  selectors.cameraBox.style.setProperty("--scan-ratio", `${canvasWidth} / ${canvasHeight}`);
}

function drawScanSource() {
  if (!state.scanSource) return;
  resizeScannerToSource(state.scanSource);
  const canvas = selectors.scanCanvas;
  const context = canvas.getContext("2d");
  const source = state.scanSource;
  const scale = Math.min(canvas.width / source.width, canvas.height / source.height);
  const width = source.width * scale;
  const height = source.height * scale;

  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#1d2328";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(
    source,
    (canvas.width - width) / 2,
    (canvas.height - height) / 2,
    width,
    height,
  );
  selectors.cameraBox.classList.add("has-capture");
  selectors.scanStatus.textContent = "Image ready";
}

function runScanFromCanvas() {
  if (!state.scanSource) {
    selectors.scanStatus.textContent = "No image";
    selectors.scanResult.innerHTML = "<strong>No image selected</strong><p>Upload a cloth photo or capture from the camera before analyzing.</p>";
    selectors.colorStrip.innerHTML = "";
    return;
  }
  selectors.cameraBox.classList.add("has-capture");
  selectors.scanStatus.textContent = "AI scan";
  const analysis = analyzeClothImage();
  if (!analysis.valid) {
    selectors.scanStatus.textContent = "Rejected";
    selectors.scanResult.innerHTML = `
      <strong>AI photo scan: rejected</strong>
      <div class="fit-verdict">
        <span class="fit-chip is-warning">Not clothing</span>
      </div>
      <p>${analysis.reason}</p>
    `;
    selectors.colorStrip.innerHTML = "";
    return;
  }
  selectors.scanResult.innerHTML = verdictForScan(analysis);
  renderDetectedColors(analysis.dominant);
  applyImageColorTheme(analysis.dominant);
}

function runClothScan() {
  if (state.scanSource) {
    drawScanSource();
  }
  runScanFromCanvas();
}

function loadUploadedCloth(file) {
  if (!file) return;
  const image = new Image();
  image.onload = () => {
    state.scanSource = image;
    drawScanSource();
    applyImageColorTheme(samplePreviewPalette());
    URL.revokeObjectURL(image.src);
    selectors.scanStatus.textContent = "Image ready";
    selectors.scanResult.innerHTML = "<strong>Image loaded</strong><p>Run the AI photo scan. Text or document photos will be rejected.</p>";
    selectors.colorStrip.innerHTML = "";
  };
  image.src = URL.createObjectURL(file);
}

function render() {
  const recommendations = rankedOutfits();
  const best = recommendations[0] || rankedOutfits()[0];
  selectors.title.textContent = `Recommended outfits for ${state.occasion}`;
  selectors.matchScore.textContent = `${best.score}%`;
  renderFeatured(best);
  renderGrid(recommendations);
  renderSaved();
  renderToneSuggestion();
}

document.querySelectorAll("[data-input]").forEach((group) => {
  group.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    group.querySelectorAll("button").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    state[group.dataset.input] = button.dataset.value;
    render();
  });
});

document.querySelectorAll("select").forEach((select) => {
  select.addEventListener("change", () => {
    state[select.id] = select.value;
    render();
  });
});

selectors.boldness.addEventListener("input", () => {
  state.boldness = Number(selectors.boldness.value);
  selectors.boldnessValue.textContent = selectors.boldness.value;
  render();
});

document.querySelector(".toolbar").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  document.querySelectorAll(".tool-button").forEach((item) => item.classList.remove("is-active"));
  button.classList.add("is-active");
  state.filter = button.dataset.filter;
  render();
});

document.body.addEventListener("click", (event) => {
  const button = event.target.closest("[data-save]");
  if (!button) return;
  const id = button.dataset.save;
  state.saved = state.saved.includes(id)
    ? state.saved.filter((savedId) => savedId !== id)
    : [...state.saved, id];
  render();
});

document.querySelector("#refreshButton").addEventListener("click", () => {
  state.boldness = Math.min(100, Math.max(0, state.boldness + Math.round(Math.random() * 24 - 12)));
  selectors.boldness.value = state.boldness;
  selectors.boldnessValue.textContent = state.boldness;
  render();
});

selectors.analyzeClothButton.addEventListener("click", runClothScan);
selectors.clothUpload.addEventListener("change", (event) => {
  loadUploadedCloth(event.target.files[0]);
});

render();
