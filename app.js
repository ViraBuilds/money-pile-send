(() => {
  "use strict";

  const MAX_AMOUNT = 999999999;
  const MAX_RENDERED_BILLS = 220;
  const DEFAULT_AMOUNT = 245;

  const COUNTRIES = [
    {
      id: "USD",
      name: "United States",
      code: "USD",
      symbol: "$",
      symbolPos: "prefix",
      locale: "en-US",
      unitLabel: "note",
      denominations: [100, 50, 20, 10, 5, 2, 1],
      palette: {
        100: { bg: "#c5d6cc", accent: "#3b5d50", ink: "#1b3029", foil: "#89a89d" },
        50: { bg: "#dec8be", accent: "#7a4842", ink: "#3a2220", foil: "#ba948d" },
        20: { bg: "#cde0c6", accent: "#3f6b47", ink: "#1e3723", foil: "#91b894" },
        10: { bg: "#e7d1b4", accent: "#8c5930", ink: "#3f2715", foil: "#c49c74" },
        5: { bg: "#d9cfe0", accent: "#655178", ink: "#2e2438", foil: "#a692ba" },
        2: { bg: "#cfe0cc", accent: "#456642", ink: "#1f331e", foil: "#94b08e" },
        1: { bg: "#d3ded0", accent: "#3b593c", ink: "#1b2e1c", foil: "#8fa890" },
      },
    },
    {
      id: "GBP",
      name: "United Kingdom",
      code: "GBP",
      symbol: "£",
      symbolPos: "prefix",
      locale: "en-GB",
      unitLabel: "note",
      denominations: [50, 20, 10, 5],
      palette: {
        50: { bg: "#e9c2c6", accent: "#a12b3a", ink: "#4d121a", foil: "#cf828c" },
        20: { bg: "#d8c8ea", accent: "#633791", ink: "#2f1848", foil: "#a98bc9" },
        10: { bg: "#ecd0b4", accent: "#a85824", ink: "#4c260e", foil: "#cf9970" },
        5: { bg: "#bfe2e0", accent: "#1d7572", ink: "#0b3938", foil: "#78b5b2" },
      },
    },
    {
      id: "EUR",
      name: "Eurozone",
      code: "EUR",
      symbol: "€",
      symbolPos: "prefix",
      locale: "de-DE",
      unitLabel: "note",
      denominations: [500, 200, 100, 50, 20, 10, 5],
      palette: {
        500: { bg: "#dfcae6", accent: "#7a3e8c", ink: "#391b42", foil: "#b48cc2" },
        200: { bg: "#efe0a8", accent: "#997718", ink: "#473608", foil: "#cfb25d" },
        100: { bg: "#cae4bf", accent: "#3c7d33", ink: "#1a3b15", foil: "#8cc282" },
        50: { bg: "#f0cfb2", accent: "#b85c24", ink: "#52260c", foil: "#d4956a" },
        20: { bg: "#c3dcf0", accent: "#28649e", ink: "#102d4a", foil: "#7caad4" },
        10: { bg: "#ecc5c3", accent: "#a63a37", ink: "#4a1716", foil: "#cc8684" },
        5: { bg: "#d7dfe0", accent: "#55686b", ink: "#232d2e", foil: "#9eadb0" },
      },
    },
    {
      id: "IRR",
      name: "Iran (Toman)",
      code: "IRR",
      symbol: "تومان",
      symbolPos: "suffix",
      locale: "fa-IR",
      unitLabel: "note",
      denominations: [100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100],
      palette: {
        100000: { bg: "#c0ded6", accent: "#1d6b58", ink: "#0d362c", foil: "#79b5a6" },
        50000: { bg: "#d8cbe8", accent: "#663d94", ink: "#2e1947", foil: "#a689c7" },
        20000: { bg: "#c6ddf0", accent: "#266596", ink: "#102f47", foil: "#7eaad1" },
        10000: { bg: "#cde2c4", accent: "#3b7333", ink: "#193615", foil: "#8eb886" },
        5000: { bg: "#ebd1bc", accent: "#9e552d", ink: "#472310", foil: "#c99575" },
        2000: { bg: "#ccd8e3", accent: "#426280", ink: "#1c2d3d", foil: "#8ea5ba" },
        1000: { bg: "#e6cbc9", accent: "#8c4743", ink: "#401e1c", foil: "#bf8c88" },
        500: { bg: "#dde0c8", accent: "#6b703d", ink: "#303319", foil: "#b0b386" },
        200: { bg: "#c7e3e0", accent: "#2d756e", ink: "#123632", foil: "#80b8b2" },
        100: { bg: "#dfd5e0", accent: "#6e5673", ink: "#332636", foil: "#ad97b3" },
      },
    },
    {
      id: "AED",
      name: "United Arab Emirates",
      code: "AED",
      symbol: "AED",
      symbolPos: "prefix",
      locale: "en-AE",
      unitLabel: "note",
      denominations: [1000, 500, 200, 100, 50, 20, 10, 5],
      palette: {
        1000: { bg: "#c8ded9", accent: "#286b60", ink: "#11332d", foil: "#80b5ac" },
        500: { bg: "#c5d3ea", accent: "#274e8a", ink: "#112442", foil: "#829ec9" },
        200: { bg: "#e6dcb8", accent: "#876f28", ink: "#3d3210", foil: "#bfb077" },
        100: { bg: "#ecc7cf", accent: "#9e354d", ink: "#471521", foil: "#cc8695" },
        50: { bg: "#dad0ea", accent: "#634894", ink: "#2b1e45", foil: "#a692c9" },
        20: { bg: "#c7e3dc", accent: "#287a6a", ink: "#103830", foil: "#80bdb0" },
        10: { bg: "#cde3c6", accent: "#3a7a30", ink: "#183813", foil: "#8dbd84" },
        5: { bg: "#ecd0bd", accent: "#99532b", ink: "#452310", foil: "#c79473" },
      },
    },
    {
      id: "SAR",
      name: "Saudi Arabia",
      code: "SAR",
      symbol: "SAR",
      symbolPos: "prefix",
      locale: "en-SA",
      unitLabel: "note",
      denominations: [500, 200, 100, 50, 20, 10, 5],
      palette: {
        500: { bg: "#c2d8ee", accent: "#245c96", ink: "#0e2a47", foil: "#7ca5cf" },
        200: { bg: "#d4dcd0", accent: "#526b49", ink: "#24301f", foil: "#9cb094" },
        100: { bg: "#ebc6c8", accent: "#9c333b", ink: "#471418", foil: "#c9858a" },
        50: { bg: "#c7e3cf", accent: "#287844", ink: "#10381e", foil: "#80bd94" },
        20: { bg: "#e3deb8", accent: "#7d7026", ink: "#38320e", foil: "#bdb375" },
        10: { bg: "#ecd0bc", accent: "#965429", ink: "#45240f", foil: "#c79371" },
        5: { bg: "#dccde8", accent: "#69448a", ink: "#2f1d40", foil: "#ab8ec4" },
      },
    },
    {
      id: "TRY",
      name: "Türkiye",
      code: "TRY",
      symbol: "₺",
      symbolPos: "prefix",
      locale: "tr-TR",
      unitLabel: "note",
      denominations: [200, 100, 50, 20, 10, 5],
      palette: {
        200: { bg: "#e2cde0", accent: "#804579", ink: "#3b1d37", foil: "#b88ab3" },
        100: { bg: "#c4dcf0", accent: "#286499", ink: "#102e47", foil: "#7eaad1" },
        50: { bg: "#f0d0b4", accent: "#b05921", ink: "#4d250c", foil: "#d4986c" },
        20: { bg: "#cde4c2", accent: "#437d31", ink: "#1c3813", foil: "#91bd82" },
        10: { bg: "#edc8ca", accent: "#a3363d", ink: "#4a1519", foil: "#cf888c" },
        5: { bg: "#dfd2cc", accent: "#755649", ink: "#36251f", foil: "#b3998f" },
      },
    },
    {
      id: "INR",
      name: "India",
      code: "INR",
      symbol: "₹",
      symbolPos: "prefix",
      locale: "en-IN",
      unitLabel: "note",
      denominations: [500, 200, 100, 50, 20, 10],
      palette: {
        500: { bg: "#d5dad6", accent: "#556158", ink: "#242b26", foil: "#9da8a0" },
        200: { bg: "#f2dc9b", accent: "#a87613", ink: "#4a3306", foil: "#d4b057" },
        100: { bg: "#dacce8", accent: "#67468c", ink: "#2f1e42", foil: "#a88ec4" },
        50: { bg: "#bde3eb", accent: "#1c768a", ink: "#0a3740", foil: "#77b7c4" },
        20: { bg: "#e2e6b3", accent: "#6f7822", ink: "#32360d", foil: "#b5ba6e" },
        10: { bg: "#e0cbbd", accent: "#7a4d34", ink: "#382216", foil: "#b5917d" },
      },
    },
    {
      id: "JPY",
      name: "Japan",
      code: "JPY",
      symbol: "¥",
      symbolPos: "prefix",
      locale: "ja-JP",
      unitLabel: "note",
      denominations: [10000, 5000, 2000, 1000],
      palette: {
        10000: { bg: "#e8d5bf", accent: "#8c5f32", ink: "#402a14", foil: "#bf9b75" },
        5000: { bg: "#ddd0e8", accent: "#6a4987", ink: "#2f1f3d", foil: "#ac92c2" },
        2000: { bg: "#cde2cc", accent: "#3e733b", ink: "#1a3619", foil: "#8cb88a" },
        1000: { bg: "#c8d9e8", accent: "#345d82", ink: "#15293b", foil: "#85a5c2" },
      },
    },
    {
      id: "CNY",
      name: "China",
      code: "CNY",
      symbol: "CN¥",
      symbolPos: "prefix",
      locale: "zh-CN",
      unitLabel: "note",
      denominations: [100, 50, 20, 10, 5, 1],
      palette: {
        100: { bg: "#ecc5ca", accent: "#a63241", ink: "#4a131a", foil: "#cf848e" },
        50: { bg: "#c4e2d3", accent: "#277853", ink: "#0f3825", foil: "#7dbd9e" },
        20: { bg: "#e8d2bc", accent: "#8f592c", ink: "#402611", foil: "#bf9673" },
        10: { bg: "#c5dcf0", accent: "#296499", ink: "#102d47", foil: "#7eaad1" },
        5: { bg: "#dbd0ea", accent: "#65488f", ink: "#2d1e42", foil: "#a891c7" },
        1: { bg: "#d8e0c3", accent: "#617335", ink: "#2b3316", foil: "#a5b382" },
      },
    },
    {
      id: "CAD",
      name: "Canada",
      code: "CAD",
      symbol: "CA$",
      symbolPos: "prefix",
      locale: "en-CA",
      unitLabel: "note",
      denominations: [100, 50, 20, 10, 5],
      palette: {
        100: { bg: "#e8d6be", accent: "#8a612d", ink: "#402b11", foil: "#bf9c71" },
        50: { bg: "#ecc5c7", accent: "#a33339", ink: "#4a1417", foil: "#cf8488" },
        20: { bg: "#c6e6cc", accent: "#277d3d", ink: "#0f381a", foil: "#7dc28e" },
        10: { bg: "#dacbe8", accent: "#65418a", ink: "#2e1b42", foil: "#a78bc4" },
        5: { bg: "#c4dcf2", accent: "#25629e", ink: "#0f2c4a", foil: "#7caad6" },
      },
    },
    {
      id: "AUD",
      name: "Australia",
      code: "AUD",
      symbol: "A$",
      symbolPos: "prefix",
      locale: "en-AU",
      unitLabel: "note",
      denominations: [100, 50, 20, 10, 5],
      palette: {
        100: { bg: "#c8e6c6", accent: "#2f7d32", ink: "#123814", foil: "#82c284" },
        50: { bg: "#f2e09e", accent: "#9e7415", ink: "#473306", foil: "#d1b25a" },
        20: { bg: "#f0c9bd", accent: "#ad462b", ink: "#4d1c10", foil: "#d48d7b" },
        10: { bg: "#c4dff2", accent: "#25699c", ink: "#0f304a", foil: "#7badcf" },
        5: { bg: "#eccae0", accent: "#943b76", ink: "#451836", foil: "#c989b4" },
      },
    },
    {
      id: "BRL",
      name: "Brazil",
      code: "BRL",
      symbol: "R$",
      symbolPos: "prefix",
      locale: "pt-BR",
      unitLabel: "note",
      denominations: [200, 100, 50, 20, 10, 5, 2],
      palette: {
        200: { bg: "#d6d9db", accent: "#586066", ink: "#262a2e", foil: "#9ea5ab" },
        100: { bg: "#bfe3e8", accent: "#1e7685", ink: "#0b363d", foil: "#79b8c2" },
        50: { bg: "#ebd3b5", accent: "#965e24", ink: "#452a0e", foil: "#c79c6b" },
        20: { bg: "#f0df9e", accent: "#997517", ink: "#453408", foil: "#cfb259" },
        10: { bg: "#ebc7ce", accent: "#9c384e", ink: "#471621", foil: "#cc8695" },
        5: { bg: "#dfd0ea", accent: "#6b478c", ink: "#301e40", foil: "#ad91c7" },
        2: { bg: "#c7dbf0", accent: "#2b6196", ink: "#112b45", foil: "#82a8cf" },
      },
    },
    {
      id: "CHF",
      name: "Switzerland",
      code: "CHF",
      symbol: "CHF",
      symbolPos: "prefix",
      locale: "de-CH",
      unitLabel: "note",
      denominations: [1000, 200, 100, 50, 20, 10],
      palette: {
        1000: { bg: "#dfd0eb", accent: "#6e4494", ink: "#311c45", foil: "#ad8ec9" },
        200: { bg: "#ebd7bc", accent: "#94632c", ink: "#422b11", foil: "#c7a073" },
        100: { bg: "#c4def2", accent: "#236599", ink: "#0d2d47", foil: "#7caad1" },
        50: { bg: "#c7e6cb", accent: "#2a7d3a", ink: "#103818", foil: "#82c28e" },
        20: { bg: "#efc7c5", accent: "#ab3835", ink: "#4d1615", foil: "#d18785" },
        10: { bg: "#f2e3a2", accent: "#9c7b16", ink: "#473707", foil: "#cfb65b" },
      },
    },
  ];

  const state = {
    country: COUNTRIES[0],
    amount: DEFAULT_AMOUNT,
    sendStatus: "idle", // "idle" | "sending" | "sent"
    timers: [],
  };

  const els = {
    countrySelect: document.getElementById("country-select"),
    pileStage: document.getElementById("pile-stage"),
    billDefs: document.getElementById("bill-defs"),
    pileCanvas: document.getElementById("pile-canvas"),
    symbolPrefix: document.getElementById("currency-symbol-prefix"),
    symbolSuffix: document.getElementById("currency-symbol-suffix"),
    amountInput: document.getElementById("amount-input"),
    clearBtn: document.getElementById("clear-btn"),
    presetChips: Array.from(document.querySelectorAll(".preset-chip")),
    breakdownLine: document.getElementById("breakdown-line"),
    sendBtn: document.getElementById("send-btn"),
    sendBtnIcon: document.getElementById("send-btn-icon"),
    sendBtnText: document.getElementById("send-btn-text"),
  };

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function seededRandom(seed) {
    const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  function normalizeDigits(str) {
    return str
      .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
      .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
      .replace(/[^0-9]/g, "");
  }

  function formatNumber(num, locale) {
    return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(num);
  }

  function formatCompactDenom(denom, locale) {
    return formatNumber(denom, locale);
  }

  function formatMoneyText(num, country) {
    const formatted = formatNumber(num, country.locale);
    if (country.symbolPos === "suffix") {
      return `${formatted} ${country.symbol}`;
    }
    const needsSpace = /^[A-Za-z]+$/.test(country.symbol);
    return needsSpace ? `${country.symbol} ${formatted}` : `${country.symbol}${formatted}`;
  }

  function computeGreedyBreakdown(amount, denominations) {
    const items = [];
    let remaining = amount;
    let totalNotes = 0;

    for (const denom of denominations) {
      if (remaining >= denom) {
        const count = Math.floor(remaining / denom);
        remaining -= count * denom;
        totalNotes += count;
        items.push({ denom, count });
      }
    }

    return { items, totalNotes, remainder: remaining };
  }

  function populateCountryPicker() {
    els.countrySelect.innerHTML = "";
    for (const country of COUNTRIES) {
      const opt = document.createElement("option");
      opt.value = country.id;
      opt.textContent = `${country.name} (${country.code} - ${country.symbol})`;
      els.countrySelect.appendChild(opt);
    }
    els.countrySelect.value = state.country.id;
  }

  function buildBillDefinitions(country) {
    const svgNS = "http://www.w3.org/2000/svg";
    els.billDefs.innerHTML = "";

    for (const denom of country.denominations) {
      const colors = country.palette[denom] || {
        bg: "#d5ded6",
        accent: "#3f5d47",
        ink: "#1c2b20",
        foil: "#91ad98",
      };

      const symbol = document.createElementNS(svgNS, "symbol");
      symbol.setAttribute("id", `bill-${country.id}-${denom}`);
      symbol.setAttribute("viewBox", "0 0 112 54");

      const label = formatCompactDenom(denom, country.locale);
      const fontSize = label.length >= 6 ? 7.5 : label.length >= 4 ? 9 : 10.5;
      const centerSize = label.length >= 6 ? 9 : label.length >= 4 ? 10.5 : 12;

      symbol.innerHTML = `
        <rect x="0" y="0" width="112" height="54" rx="5" fill="${colors.bg}" />
        <rect x="3.5" y="3.5" width="105" height="47" rx="3" fill="none" stroke="${colors.accent}" stroke-width="1.1" stroke-opacity="0.72" />
        <rect x="6" y="6" width="100" height="42" rx="2" fill="none" stroke="${colors.accent}" stroke-width="0.5" stroke-dasharray="2 2" stroke-opacity="0.45" />
        <rect x="81" y="4" width="6.5" height="46" fill="${colors.foil}" fill-opacity="0.52" />
        <circle cx="56" cy="27" r="14.5" fill="none" stroke="${colors.accent}" stroke-width="1" stroke-opacity="0.48" />
        <circle cx="56" cy="27" r="10.5" fill="${colors.bg}" stroke="${colors.accent}" stroke-width="0.7" stroke-opacity="0.4" />
        <polygon points="56,14 60,23 69,27 60,31 56,40 52,31 43,27 52,23" fill="${colors.accent}" fill-opacity="0.16" />
        <text x="9.5" y="15.5" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="800" fill="${colors.ink}">${label}</text>
        <text x="102.5" y="45.5" text-anchor="end" font-family="system-ui, -apple-system, sans-serif" font-size="${fontSize}" font-weight="800" fill="${colors.ink}">${label}</text>
        <text x="56" y="30.5" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-size="${centerSize}" font-weight="800" fill="${colors.accent}" fill-opacity="0.9">${label}</text>
      `;

      els.billDefs.appendChild(symbol);
    }
  }

  function pickBillDenomsForVisual(country, breakdown, countNeeded) {
    const chosen = [];
    for (const item of breakdown.items) {
      const cap = Math.min(item.count, 16);
      for (let i = 0; i < cap; i++) {
        chosen.push(item.denom);
        if (chosen.length >= countNeeded) return chosen;
      }
    }

    const activeDenoms = breakdown.items.length
      ? breakdown.items.map((item) => item.denom)
      : [country.denominations[country.denominations.length - 1]];

    const fallbackPool = Array.from(new Set([...activeDenoms, ...country.denominations.slice(0, 4)]));
    let idx = 0;
    while (chosen.length < countNeeded) {
      chosen.push(fallbackPool[idx % fallbackPool.length]);
      idx += 1;
    }
    return chosen;
  }

  function applyFlyProps(el, seed, index) {
    const flyX = 340 + seededRandom(seed + 11) * 150;
    const flyY = (seededRandom(seed + 23) - 0.5) * 70;
    const flyR = (seededRandom(seed + 37) - 0.25) * 32;
    const flyDelay = Math.min(260, Math.round(index * 1.5));
    el.style.setProperty("--fly-x", `${flyX.toFixed(0)}px`);
    el.style.setProperty("--fly-y", `${flyY.toFixed(0)}px`);
    el.style.setProperty("--fly-r", `${flyR.toFixed(0)}deg`);
    el.style.setProperty("--fly-delay", `${flyDelay}ms`);
  }

  function createBillSvg(countryId, denom) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "bill-svg");
    svg.setAttribute("aria-hidden", "true");

    const use = document.createElementNS(svgNS, "use");
    use.setAttribute("href", `#bill-${countryId}-${denom}`);
    svg.appendChild(use);
    return svg;
  }

  function createBillElement(countryId, denom, options = {}) {
    const div = document.createElement("div");
    div.className = "bill";
    if (options.isFlutter) div.classList.add("is-flutter");
    if (options.zIndex !== undefined) div.style.zIndex = String(options.zIndex);

    div.style.setProperty("--bx", `${options.x.toFixed(1)}px`);
    div.style.setProperty("--by", `${options.y.toFixed(1)}px`);
    div.style.setProperty("--br", `${options.rot.toFixed(1)}deg`);
    div.style.setProperty("--bs", `${(options.scale ?? 1).toFixed(3)}`);

    if (options.isFlutter) {
      div.style.setProperty("--fx", `${options.fx.toFixed(1)}px`);
      div.style.setProperty("--fy", `${options.fy.toFixed(1)}px`);
      div.style.setProperty("--fr", `${options.fr.toFixed(1)}deg`);
      div.style.setProperty("--fd", `${options.fd.toFixed(2)}s`);
      div.style.setProperty("--fdelay", `${options.fdelay.toFixed(2)}s`);
    }

    applyFlyProps(div, options.seed, options.index);
    div.appendChild(createBillSvg(countryId, denom));
    return div;
  }

  function createBandedStackElement(countryId, denom, bandLabel, options = {}) {
    const stack = document.createElement("div");
    stack.className = "cash-stack";
    stack.style.zIndex = String(options.zIndex ?? 10);

    const layers = Math.max(3, options.layers || 7);
    const sliceStep = options.sliceStep ?? 3.4;
    const stackRise = (layers - 1) * sliceStep;

    stack.style.setProperty("--bx", `${options.x.toFixed(1)}px`);
    stack.style.setProperty("--by", `${options.y.toFixed(1)}px`);
    stack.style.setProperty("--br", `${options.rot.toFixed(1)}deg`);
    stack.style.setProperty("--bs", `${(options.scale ?? 1).toFixed(3)}`);
    stack.style.setProperty("--stack-rise", `${stackRise.toFixed(1)}px`);

    applyFlyProps(stack, options.seed, options.index);

    for (let layer = 0; layer < layers; layer++) {
      const isTop = layer === layers - 1;
      const slice = document.createElement("div");
      slice.className = isTop ? "bill-slice is-stack-top" : "bill-slice";
      const jitterX = (seededRandom(options.seed + layer * 7) - 0.5) * 0.9;
      slice.style.setProperty("--slx", `${jitterX.toFixed(2)}px`);
      slice.style.setProperty("--sly", `${(-layer * sliceStep).toFixed(2)}px`);
      slice.appendChild(createBillSvg(countryId, denom));
      stack.appendChild(slice);
    }

    const strap = document.createElement("div");
    strap.className = "stack-strap";
    const strapLabel = document.createElement("span");
    strapLabel.className = "stack-strap-label";
    strapLabel.textContent = bandLabel;
    strap.appendChild(strapLabel);
    stack.appendChild(strap);

    return stack;
  }

  function buildWallLayout(amount, isNarrow) {
    // 100K -> ~4 stacks; 1M -> 7 stacks spilling above card top; 10M -> 12 massive taller stacks filling wider wall
    if (amount < 150000) {
      return {
        stacks: [
          { x: isNarrow ? -58 : -70, y: 4, rot: -5, layers: 9, scale: 0.96, z: 4 },
          { x: isNarrow ? 58 : 70, y: 8, rot: 4, layers: 9, scale: 0.96, z: 5 },
          { x: isNarrow ? -18 : -22, y: -14, rot: -2, layers: 10, scale: 0.95, z: 2 },
          { x: isNarrow ? 26 : 30, y: -10, rot: 3, layers: 10, scale: 0.95, z: 3 },
        ],
        looseCount: 16,
        flutterCount: 3,
        flutterCeiling: isNarrow ? -76 : -88,
        looseSpreadX: isNarrow ? 150 : 190,
      };
    }

    if (amount < 4500000) {
      // 1,000,000 tier: Row/wall of 7 banded stacks rising taller than the heap, spilling above card top
      const xStepBack = isNarrow ? 64 : 74;
      const xStepFront = isNarrow ? 68 : 78;
      return {
        stacks: [
          // Back tall row (peaks above card top: y=-62 with 11 layers -> top reaches ~-123px)
          { x: -1.5 * xStepBack, y: -54, rot: -4, layers: 11, scale: 0.94, z: 2 },
          { x: -0.5 * xStepBack, y: -62, rot: -1.5, layers: 12, scale: 0.95, z: 3 },
          { x: 0.5 * xStepBack, y: -60, rot: 2, layers: 12, scale: 0.95, z: 3 },
          { x: 1.5 * xStepBack, y: -50, rot: 4.5, layers: 11, scale: 0.94, z: 2 },
          // Mid-front row of stacks
          { x: -xStepFront, y: 4, rot: -6, layers: 9, scale: 0.96, z: 6 },
          { x: 0, y: 10, rot: 1.5, layers: 9, scale: 0.97, z: 7 },
          { x: xStepFront, y: 6, rot: 5, layers: 9, scale: 0.96, z: 6 },
        ],
        looseCount: 22,
        flutterCount: 6,
        flutterCeiling: isNarrow ? -105 : -125,
        looseSpreadX: isNarrow ? 175 : 225,
      };
    }

    // 10,000,000+ tier: Noticeably bigger, wider, and taller wall of 12 massive stacks + overflowing flutter bills
    const wBack = isNarrow ? 60 : 72;
    const wMid = isNarrow ? 62 : 75;
    const wFront = isNarrow ? 64 : 76;

    return {
      stacks: [
        // Back wall row (4 towering 15-layer bundles, spilling well above the card top)
        { x: -1.65 * wBack, y: -72, rot: -5.5, layers: 14, scale: 0.94, z: 2 },
        { x: -0.55 * wBack, y: -82, rot: -1.5, layers: 16, scale: 0.95, z: 3 },
        { x: 0.55 * wBack, y: -80, rot: 2, layers: 16, scale: 0.95, z: 3 },
        { x: 1.65 * wBack, y: -70, rot: 5, layers: 14, scale: 0.94, z: 2 },
        // Middle wall row (4 thick 12-layer bundles)
        { x: -1.45 * wMid, y: -22, rot: -6, layers: 12, scale: 0.96, z: 6 },
        { x: -0.48 * wMid, y: -28, rot: -2, layers: 13, scale: 0.96, z: 7 },
        { x: 0.48 * wMid, y: -26, rot: 2.5, layers: 13, scale: 0.96, z: 7 },
        { x: 1.45 * wMid, y: -20, rot: 6, layers: 12, scale: 0.96, z: 6 },
        // Front wall row (4 bundles anchored behind the foreground scattered heap)
        { x: -1.3 * wFront, y: 26, rot: -7, layers: 9, scale: 0.98, z: 10 },
        { x: -0.42 * wFront, y: 30, rot: -1, layers: 10, scale: 0.98, z: 11 },
        { x: 0.42 * wFront, y: 32, rot: 2.5, layers: 10, scale: 0.98, z: 11 },
        { x: 1.3 * wFront, y: 26, rot: 6.5, layers: 9, scale: 0.98, z: 10 },
      ],
      looseCount: 24,
      flutterCount: 15,
      flutterCeiling: isNarrow ? -128 : -154,
      looseSpreadX: isNarrow ? 190 : 250,
    };
  }

  function renderPile() {
    const { country, amount } = state;
    const canvas = els.pileCanvas;
    canvas.innerHTML = "";

    if (amount <= 0) {
      const hint = document.createElement("div");
      hint.className = "pile-empty-hint";
      hint.textContent = country.code;
      canvas.appendChild(hint);
      return;
    }

    const breakdown = computeGreedyBreakdown(amount, country.denominations);
    const isNarrow = window.innerWidth <= 640;
    const spreadX = isNarrow ? 0.78 : 1;
    const spreadY = isNarrow ? 0.82 : 1;
    let renderedCount = 0;

    // Stage 1: Amount === 1 (or single tiny bill < 5) -> One bill
    if (amount === 1 || (amount < 5 && breakdown.totalNotes <= 1)) {
      const denom = breakdown.items[0]
        ? breakdown.items[0].denom
        : country.denominations[country.denominations.length - 1];
      canvas.appendChild(
        createBillElement(country.id, denom, {
          x: 0,
          y: 2,
          rot: -5,
          scale: 1.06,
          zIndex: 10,
          seed: 1,
          index: 0,
        })
      );
      return;
    }

    // Stage 2: 2 .. 999 -> A few bills / light scattered heap (100 = ~9 bills)
    if (amount < 1000) {
      const logVal = Math.log10(amount);
      const count = Math.min(16, Math.max(3, Math.round(2 + logVal * 3.6)));
      const denoms = pickBillDenomsForVisual(country, breakdown, count);

      for (let i = 0; i < count && renderedCount < MAX_RENDERED_BILLS; i++) {
        const r1 = seededRandom(i * 5 + 1);
        const r2 = seededRandom(i * 5 + 2);
        const r3 = seededRandom(i * 5 + 3);
        const radius = 16 + logVal * 15;
        const x = (r1 - 0.5) * radius * 1.4 * spreadX;
        const y = (r2 - 0.5) * radius * 0.85 * spreadY - i * 0.5;
        const rot = (r3 - 0.5) * 32;

        canvas.appendChild(
          createBillElement(country.id, denoms[i], {
            x,
            y,
            rot,
            scale: 0.96 + (i / count) * 0.08,
            zIndex: 10 + i,
            seed: i + 20,
            index: renderedCount++,
          })
        );
      }
      return;
    }

    // Stage 3: 1,000 .. 99,999 -> Scattered heap + 1 or 2 prominent neat banded stacks
    if (amount < 100000) {
      const isTenKPlus = amount >= 5000;
      const stackSpecs = isTenKPlus
        ? [
            { x: isNarrow ? -50 : -62, y: -14, rot: -6, layers: 8, scale: 0.98, z: 4 },
            { x: isNarrow ? 50 : 62, y: -8, rot: 4.5, layers: 8, scale: 0.98, z: 5 },
          ]
        : [{ x: isNarrow ? -34 : -42, y: -12, rot: -4, layers: 7, scale: 0.98, z: 4 }];

      const looseCount = isTenKPlus ? 16 : 11;
      const denomsPool = pickBillDenomsForVisual(country, breakdown, stackSpecs.length + looseCount);

      for (let s = 0; s < stackSpecs.length; s++) {
        const spec = stackSpecs[s];
        if (renderedCount + spec.layers >= MAX_RENDERED_BILLS) break;
        const denom = denomsPool[s % denomsPool.length];
        const bandLabel = formatCompactDenom(denom, country.locale);

        canvas.appendChild(
          createBandedStackElement(country.id, denom, bandLabel, {
            x: spec.x,
            y: spec.y,
            rot: spec.rot,
            layers: spec.layers,
            scale: spec.scale,
            zIndex: spec.z,
            seed: 40 + s * 13,
            index: renderedCount,
          })
        );
        renderedCount += spec.layers + 1;
      }

      // Scattered heap tucked slightly lower / in front so both stacks remain clearly visible
      for (let i = 0; i < looseCount && renderedCount < MAX_RENDERED_BILLS; i++) {
        const r1 = seededRandom(i * 11 + 81);
        const r2 = seededRandom(i * 11 + 82);
        const r3 = seededRandom(i * 11 + 83);
        const x = (r1 - 0.5) * (isNarrow ? 136 : 176);
        const y = 18 + (r2 - 0.5) * (isNarrow ? 54 : 66);
        const rot = (r3 - 0.5) * 42;
        const denom = denomsPool[(stackSpecs.length + i) % denomsPool.length];

        canvas.appendChild(
          createBillElement(country.id, denom, {
            x,
            y,
            rot,
            scale: 0.94,
            zIndex: 14 + i,
            seed: 200 + i,
            index: renderedCount++,
          })
        );
      }
      return;
    }

    // Stage 4: 100,000 -> 1,000,000 -> 10,000,000+ Wall of stacks + fluttering overflowing bills
    const layout = buildWallLayout(amount, isNarrow);
    const denomsPool = pickBillDenomsForVisual(
      country,
      breakdown,
      layout.stacks.length + layout.looseCount + layout.flutterCount
    );

    for (let s = 0; s < layout.stacks.length; s++) {
      const spec = layout.stacks[s];
      const maxRemaining = MAX_RENDERED_BILLS - renderedCount - layout.flutterCount - 8;
      if (maxRemaining <= 4) break;
      const layers = Math.min(spec.layers, maxRemaining - 1);
      const denom = denomsPool[s % denomsPool.length];
      const bandLabel = formatCompactDenom(denom, country.locale);

      canvas.appendChild(
        createBandedStackElement(country.id, denom, bandLabel, {
          x: spec.x,
          y: spec.y,
          rot: spec.rot,
          layers,
          scale: spec.scale,
          zIndex: spec.z,
          seed: 100 + s * 17,
          index: renderedCount,
        })
      );
      renderedCount += layers + 1;
    }

    // Foreground scattered heap around the base of the wall
    for (let i = 0; i < layout.looseCount && renderedCount < MAX_RENDERED_BILLS - layout.flutterCount; i++) {
      const r1 = seededRandom(i * 13 + 301);
      const r2 = seededRandom(i * 13 + 302);
      const r3 = seededRandom(i * 13 + 303);

      const x = (r1 - 0.5) * layout.looseSpreadX;
      const y = 34 + (r2 - 0.5) * (isNarrow ? 54 : 68);
      const rot = (r3 - 0.5) * 46;
      const denom = denomsPool[(layout.stacks.length + i) % denomsPool.length];

      canvas.appendChild(
        createBillElement(country.id, denom, {
          x,
          y,
          rot,
          scale: 0.9,
          zIndex: 20 + i,
          seed: 400 + i,
          index: renderedCount++,
        })
      );
    }

    // Fluttering / tilted bills overflowing the top and edges of the card
    for (let f = 0; f < layout.flutterCount && renderedCount < MAX_RENDERED_BILLS; f++) {
      const r1 = seededRandom(f * 19 + 701);
      const r2 = seededRandom(f * 19 + 702);
      const r3 = seededRandom(f * 19 + 703);

      const xSpan = isNarrow ? 215 : 275;
      const x = (r1 - 0.5) * xSpan;
      const y = layout.flutterCeiling + r2 * 48;
      const rot = (r3 - 0.5) * 62;
      const denom = denomsPool[(layout.stacks.length + layout.looseCount + f) % denomsPool.length];

      canvas.appendChild(
        createBillElement(country.id, denom, {
          x,
          y,
          rot,
          scale: 0.84 + r1 * 0.12,
          zIndex: 55 + f,
          isFlutter: true,
          fx: (r2 - 0.5) * 14,
          fy: 7 + r3 * 9,
          fr: (r1 - 0.5) * 18,
          fd: 2.5 + r2 * 1.7,
          fdelay: -(r3 * 2.4),
          seed: 800 + f,
          index: renderedCount++,
        })
      );
    }
  }

  function renderCurrencySymbols() {
    const { country } = state;
    if (country.symbolPos === "suffix") {
      els.symbolPrefix.classList.add("is-hidden");
      els.symbolSuffix.classList.remove("is-hidden");
      els.symbolSuffix.textContent = country.symbol;
    } else {
      els.symbolSuffix.classList.add("is-hidden");
      els.symbolPrefix.classList.remove("is-hidden");
      els.symbolPrefix.textContent = country.symbol;
    }
  }

  function renderInputValue(preserveCaretDigitIndex = null) {
    const formatted = state.amount > 0 ? formatNumber(state.amount, state.country.locale) : "";
    els.amountInput.value = formatted;

    const digitLen = state.amount > 0 ? String(state.amount).length : 0;
    els.amountInput.classList.toggle("is-medium", digitLen >= 7 && digitLen < 9);
    els.amountInput.classList.toggle("is-long", digitLen >= 9);

    if (preserveCaretDigitIndex !== null && document.activeElement === els.amountInput) {
      let seenDigits = 0;
      let targetPos = formatted.length;
      if (preserveCaretDigitIndex === 0) {
        targetPos = 0;
      } else {
        for (let i = 0; i < formatted.length; i++) {
          if (normalizeDigits(formatted[i]) !== "") {
            seenDigits += 1;
            if (seenDigits >= preserveCaretDigitIndex) {
              targetPos = i + 1;
              break;
            }
          }
        }
      }
      els.amountInput.setSelectionRange(targetPos, targetPos);
    }
  }

  function renderBreakdown() {
    const { country, amount } = state;
    if (amount <= 0) {
      els.breakdownLine.textContent = "Enter an amount or choose a preset to view the note breakdown.";
      return;
    }

    const { items, totalNotes, remainder } = computeGreedyBreakdown(amount, country.denominations);
    const parts = items.map(
      (item) =>
        `${formatNumber(item.count, country.locale)} × ${formatMoneyText(item.denom, country)}`
    );

    if (remainder > 0) {
      parts.push(`${formatMoneyText(remainder, country)} in coins`);
    }

    const noteWord = totalNotes === 1 ? "note" : "notes";
    const summaryCount =
      totalNotes > 0
        ? `(${formatNumber(totalNotes, country.locale)} ${noteWord}${remainder > 0 ? " + coins" : ""})`
        : "(coins only)";

    els.breakdownLine.textContent = `Breakdown: ${parts.join(" · ")} ${summaryCount}`;
  }

  function renderPresetsAndClear() {
    els.clearBtn.disabled = state.amount <= 0;
    for (const chip of els.presetChips) {
      const presetVal = Number(chip.dataset.preset);
      chip.setAttribute("aria-pressed", String(state.amount === presetVal));
    }
  }

  function renderSendButton() {
    const { country, amount, sendStatus } = state;
    els.sendBtn.classList.remove("is-sending", "is-sent");

    if (sendStatus === "sending") {
      els.sendBtn.disabled = true;
      els.sendBtn.classList.add("is-sending");
      els.sendBtnIcon.innerHTML = `
        <svg class="spinner-svg" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-opacity="0.28" />
          <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
        </svg>
      `;
      els.sendBtnText.textContent = "Sending";
      return;
    }

    if (sendStatus === "sent") {
      els.sendBtn.disabled = false;
      els.sendBtn.classList.add("is-sent");
      els.sendBtnIcon.innerHTML = `
        <svg class="check-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      `;
      els.sendBtnText.textContent = "Sent";
      return;
    }

    els.sendBtnIcon.innerHTML = "";
    els.sendBtn.disabled = amount <= 0;
    els.sendBtnText.textContent = `Send ${formatMoneyText(amount, country)}`;
  }

  function clearSendTimers() {
    while (state.timers.length) {
      clearTimeout(state.timers.pop());
    }
  }

  function resetSendStateIfActive() {
    if (state.sendStatus !== "idle") {
      clearSendTimers();
      state.sendStatus = "idle";
      els.pileCanvas.classList.remove("is-streaming");
      renderSendButton();
    }
  }

  function updateAll(caretDigitIndex = null) {
    renderCurrencySymbols();
    renderInputValue(caretDigitIndex);
    renderPresetsAndClear();
    renderBreakdown();
    renderSendButton();
    renderPile();
  }

  function handleAmountInput(event) {
    resetSendStateIfActive();

    const input = els.amountInput;
    const rawVal = input.value;
    const selStart = input.selectionStart ?? rawVal.length;

    let digitsBeforeCaret = normalizeDigits(rawVal.slice(0, selStart)).length;
    let digits = normalizeDigits(rawVal);

    if (
      event.inputType === "deleteContentBackward" &&
      digits === String(state.amount || "") &&
      digits.length > 0 &&
      digitsBeforeCaret > 0
    ) {
      digits = digits.slice(0, digitsBeforeCaret - 1) + digits.slice(digitsBeforeCaret);
      digitsBeforeCaret -= 1;
    }

    if (digits === "") {
      state.amount = 0;
      updateAll(0);
      return;
    }

    let numeric = Number(digits);
    if (!Number.isFinite(numeric)) numeric = MAX_AMOUNT;
    if (numeric > MAX_AMOUNT) {
      numeric = MAX_AMOUNT;
      digitsBeforeCaret = String(numeric).length;
    }

    state.amount = numeric;
    updateAll(digitsBeforeCaret);
  }

  function handleCountryChange() {
    resetSendStateIfActive();
    const selected = COUNTRIES.find((c) => c.id === els.countrySelect.value);
    if (!selected) return;
    state.country = selected;
    buildBillDefinitions(state.country);
    updateAll();
  }

  function handlePresetClick(presetValue) {
    resetSendStateIfActive();
    state.amount = presetValue;
    updateAll();
  }

  function handleClear() {
    resetSendStateIfActive();
    state.amount = 0;
    updateAll(0);
    els.amountInput.focus();
  }

  function handleSend() {
    if (state.amount <= 0 || state.sendStatus === "sending") return;
    if (state.sendStatus === "sent") {
      resetSendStateIfActive();
      return;
    }

    clearSendTimers();
    state.sendStatus = "sending";
    renderSendButton();
    els.pileCanvas.classList.add("is-streaming");

    const isReduced = reducedMotionQuery.matches;
    const streamDuration = isReduced ? 180 : 720;
    const sentDuration = 1800;

    state.timers.push(
      setTimeout(() => {
        state.sendStatus = "sent";
        renderSendButton();

        state.timers.push(
          setTimeout(() => {
            state.sendStatus = "idle";
            els.pileCanvas.classList.remove("is-streaming");
            renderSendButton();
          }, sentDuration)
        );
      }, streamDuration)
    );
  }

  function init() {
    populateCountryPicker();
    buildBillDefinitions(state.country);
    updateAll();

    els.countrySelect.addEventListener("change", handleCountryChange);
    els.amountInput.addEventListener("input", handleAmountInput);
    els.clearBtn.addEventListener("click", handleClear);
    els.sendBtn.addEventListener("click", handleSend);

    for (const chip of els.presetChips) {
      chip.addEventListener("click", () => {
        handlePresetClick(Number(chip.dataset.preset));
      });
    }

    let resizeRaf = null;
    window.addEventListener("resize", () => {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        renderPile();
      });
    });
  }

  init();
})();