(() => {
  "use strict";

  const MAX_RENDERED_ELEMENTS = 216;
  const MAX_INPUT_DIGITS = 11;

  // Helpers to build detailed SVG banknote data URIs for AED, CAD, AUD, CNY
  function makeSvgNoteDataUri(opts) {
    const {
      bg1,
      bg2,
      accent,
      ink,
      code,
      denomLabel,
      title,
      patternSeed = 1
    } = opts;

    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160">
  <defs>
    <linearGradient id="g${patternSeed}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg1}"/>
      <stop offset="100%" stop-color="${bg2}"/>
    </linearGradient>
    <pattern id="p${patternSeed}" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="8" fill="none" stroke="${accent}" stroke-width="0.6" stroke-opacity="0.22"/>
      <path d="M0 10H20M10 0V20" stroke="${accent}" stroke-width="0.4" stroke-opacity="0.14"/>
    </pattern>
  </defs>
  <rect width="320" height="160" fill="url(#g${patternSeed})"/>
  <rect x="7" y="7" width="306" height="146" rx="4" fill="url(#p${patternSeed})" stroke="${ink}" stroke-opacity="0.35" stroke-width="1.5"/>
  <rect x="13" y="13" width="294" height="134" rx="2" fill="none" stroke="${accent}" stroke-opacity="0.48" stroke-width="1"/>
  <circle cx="72" cy="80" r="36" fill="${accent}" fill-opacity="0.14" stroke="${ink}" stroke-opacity="0.22" stroke-width="1"/>
  <circle cx="72" cy="80" r="24" fill="none" stroke="${ink}" stroke-opacity="0.28" stroke-dasharray="3 2" stroke-width="1"/>
  <ellipse cx="226" cy="84" rx="44" ry="30" fill="${accent}" fill-opacity="0.16" stroke="${ink}" stroke-opacity="0.2" stroke-width="1"/>
  <rect x="150" y="13" width="12" height="134" fill="${accent}" fill-opacity="0.22"/>
  <line x1="156" y1="13" x2="156" y2="147" stroke="${ink}" stroke-opacity="0.3" stroke-dasharray="4 4" stroke-width="1.2"/>
  <text x="24" y="37" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${ink}">${denomLabel}</text>
  <text x="296" y="37" text-anchor="end" font-family="Georgia, serif" font-size="22" font-weight="700" fill="${ink}">${denomLabel}</text>
  <text x="24" y="136" font-family="Georgia, serif" font-size="18" font-weight="700" fill="${ink}">${denomLabel}</text>
  <text x="296" y="136" text-anchor="end" font-family="Georgia, serif" font-size="20" font-weight="700" fill="${ink}">${denomLabel}</text>
  <text x="160" y="34" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="${ink}" fill-opacity="0.78">${title}</text>
  <text x="226" y="89" text-anchor="middle" font-family="Georgia, serif" font-size="24" font-weight="700" fill="${ink}" fill-opacity="0.75">${code}</text>
</svg>`.trim();

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  const DRAWN_NOTES = {
    AED: {
      1000: makeSvgNoteDataUri({
        bg1: "#dce7e4",
        bg2: "#c2d4cf",
        accent: "#0f766e",
        ink: "#134e4a",
        code: "AED",
        denomLabel: "1000",
        title: "UNITED ARAB EMIRATES CENTRAL BANK",
        patternSeed: 101
      }),
      500: makeSvgNoteDataUri({
        bg1: "#dce7f4",
        bg2: "#c3d5ec",
        accent: "#1d4ed8",
        ink: "#1e3a8a",
        code: "AED",
        denomLabel: "500",
        title: "UNITED ARAB EMIRATES CENTRAL BANK",
        patternSeed: 102
      }),
      100: makeSvgNoteDataUri({
        bg1: "#f3dfe5",
        bg2: "#e4c2cd",
        accent: "#be185d",
        ink: "#831843",
        code: "AED",
        denomLabel: "100",
        title: "UNITED ARAB EMIRATES CENTRAL BANK",
        patternSeed: 103
      })
    },
    CAD: {
      100: makeSvgNoteDataUri({
        bg1: "#f1e5d3",
        bg2: "#dfcba9",
        accent: "#a16207",
        ink: "#713f12",
        code: "CAD",
        denomLabel: "$100",
        title: "BANK OF CANADA / BANQUE DU CANADA",
        patternSeed: 201
      }),
      50: makeSvgNoteDataUri({
        bg1: "#f6dddd",
        bg2: "#e8bebe",
        accent: "#b91c1c",
        ink: "#7f1d1d",
        code: "CAD",
        denomLabel: "$50",
        title: "BANK OF CANADA / BANQUE DU CANADA",
        patternSeed: 202
      }),
      20: makeSvgNoteDataUri({
        bg1: "#def0e1",
        bg2: "#bedec4",
        accent: "#15803d",
        ink: "#14532d",
        code: "CAD",
        denomLabel: "$20",
        title: "BANK OF CANADA / BANQUE DU CANADA",
        patternSeed: 203
      })
    },
    AUD: {
      100: makeSvgNoteDataUri({
        bg1: "#ddf0e4",
        bg2: "#bde0ca",
        accent: "#15803d",
        ink: "#14532d",
        code: "AUD",
        denomLabel: "$100",
        title: "AUSTRALIA LEGAL TENDER",
        patternSeed: 301
      }),
      50: makeSvgNoteDataUri({
        bg1: "#faf0c8",
        bg2: "#f0dd93",
        accent: "#ca8a04",
        ink: "#713f12",
        code: "AUD",
        denomLabel: "$50",
        title: "AUSTRALIA LEGAL TENDER",
        patternSeed: 302
      }),
      20: makeSvgNoteDataUri({
        bg1: "#fae2d7",
        bg2: "#f0c2ae",
        accent: "#c2410c",
        ink: "#7c2d12",
        code: "AUD",
        denomLabel: "$20",
        title: "AUSTRALIA LEGAL TENDER",
        patternSeed: 303
      })
    },
    CNY: {
      100: makeSvgNoteDataUri({
        bg1: "#f7dce0",
        bg2: "#eab9c1",
        accent: "#be123c",
        ink: "#881337",
        code: "CNY",
        denomLabel: "100",
        title: "PEOPLE'S BANK OF CHINA",
        patternSeed: 401
      }),
      50: makeSvgNoteDataUri({
        bg1: "#d8eee4",
        bg2: "#b7decb",
        accent: "#047857",
        ink: "#064e3b",
        code: "CNY",
        denomLabel: "50",
        title: "PEOPLE'S BANK OF CHINA",
        patternSeed: 402
      }),
      20: makeSvgNoteDataUri({
        bg1: "#f4e5d2",
        bg2: "#e4cab0",
        accent: "#b45309",
        ink: "#78350f",
        code: "CNY",
        denomLabel: "20",
        title: "PEOPLE'S BANK OF CHINA",
        patternSeed: 403
      })
    }
  };

  const CURRENCIES = {
    USD: {
      code: "USD",
      country: "United States",
      symbol: "$",
      symbolPosition: "prefix",
      locale: "en-US",
      persianDigits: false,
      denominations: [100, 50, 20, 10, 5, 1],
      notePhotos: {
        100: { src: "assets/usd-100.jpg", label: "$100", frameClass: "" },
        50: { src: "assets/usd-50.jpg", label: "$50", frameClass: "" },
        1: { src: "assets/usd-1.jpg", label: "$1", frameClass: "" }
      },
      pickNote(amount, index, isStack) {
        if (isStack) {
          if (amount < 2000) return this.notePhotos[50];
          return index % 5 === 4 ? this.notePhotos[50] : this.notePhotos[100];
        }
        if (amount < 50) return this.notePhotos[1];
        if (amount < 200) {
          const mod = index % 4;
          if (mod === 0 && amount >= 100) return this.notePhotos[100];
          if (mod === 1 || mod === 2) return this.notePhotos[50];
          return this.notePhotos[1];
        }
        if (amount < 10000) {
          const mod = index % 6;
          if (mod <= 2) return this.notePhotos[100];
          if (mod <= 4) return this.notePhotos[50];
          return this.notePhotos[1];
        }
        const mod = index % 10;
        if (mod <= 6) return this.notePhotos[100];
        if (mod <= 8) return this.notePhotos[50];
        return this.notePhotos[1];
      }
    },
    GBP: {
      code: "GBP",
      country: "United Kingdom",
      symbol: "£",
      symbolPosition: "prefix",
      locale: "en-GB",
      persianDigits: false,
      denominations: [50, 20, 10, 5, 2, 1],
      singlePhoto: { src: "assets/gbp-50.jpg", label: "£50", frameClass: "bill-img--gbp" }
    },
    EUR: {
      code: "EUR",
      country: "Eurozone",
      symbol: "€",
      symbolPosition: "prefix",
      locale: "en-IE",
      persianDigits: false,
      denominations: [500, 200, 100, 50, 20, 10, 5, 2, 1],
      singlePhoto: { src: "assets/eur-100.jpg", label: "€100", frameClass: "" }
    },
    IRR: {
      code: "IRR",
      country: "Iran",
      symbol: "تومان",
      symbolPosition: "suffix",
      locale: "fa-IR",
      persianDigits: true,
      denominations: [100000, 50000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 10, 5, 1],
      singlePhoto: { src: "assets/irr-10000.jpg", label: "۱٬۰۰۰ تومان", frameClass: "" }
    },
    AED: {
      code: "AED",
      country: "UAE",
      symbol: "AED ",
      symbolPosition: "prefix",
      locale: "en-AE",
      persianDigits: false,
      denominations: [1000, 500, 200, 100, 50, 20, 10, 5, 1],
      drawn: true,
      pickNote(amount, index, isStack) {
        if (isStack) {
          return index % 4 === 3
            ? { src: DRAWN_NOTES.AED[500], label: "500 AED", frameClass: "" }
            : { src: DRAWN_NOTES.AED[1000], label: "1000 AED", frameClass: "" };
        }
        if (amount < 500) return { src: DRAWN_NOTES.AED[100], label: "100 AED", frameClass: "" };
        if (amount < 2000) {
          return index % 2 === 0
            ? { src: DRAWN_NOTES.AED[500], label: "500 AED", frameClass: "" }
            : { src: DRAWN_NOTES.AED[100], label: "100 AED", frameClass: "" };
        }
        const mod = index % 5;
        if (mod <= 2) return { src: DRAWN_NOTES.AED[1000], label: "1000 AED", frameClass: "" };
        if (mod === 3) return { src: DRAWN_NOTES.AED[500], label: "500 AED", frameClass: "" };
        return { src: DRAWN_NOTES.AED[100], label: "100 AED", frameClass: "" };
      }
    },
    SAR: {
      code: "SAR",
      country: "Saudi Arabia",
      symbol: "SAR ",
      symbolPosition: "prefix",
      locale: "en-SA",
      persianDigits: false,
      denominations: [500, 200, 100, 50, 10, 5, 2, 1],
      singlePhoto: { src: "assets/sar-10.jpg", label: "10 SAR", frameClass: "bill-img--sar" }
    },
    TRY: {
      code: "TRY",
      country: "Türkiye",
      symbol: "₺",
      symbolPosition: "prefix",
      locale: "tr-TR",
      persianDigits: false,
      denominations: [200, 100, 50, 20, 10, 5, 1],
      singlePhoto: { src: "assets/try-200.jpg", label: "₺200", frameClass: "" }
    },
    INR: {
      code: "INR",
      country: "India",
      symbol: "₹",
      symbolPosition: "prefix",
      locale: "en-IN",
      persianDigits: false,
      denominations: [500, 200, 100, 50, 20, 10, 5, 2, 1],
      singlePhoto: { src: "assets/inr-500.jpg", label: "₹500", frameClass: "" }
    },
    JPY: {
      code: "JPY",
      country: "Japan",
      symbol: "¥",
      symbolPosition: "prefix",
      locale: "ja-JP",
      persianDigits: false,
      denominations: [10000, 5000, 2000, 1000, 500, 100, 50, 10, 5, 1],
      singlePhoto: { src: "assets/jpy-10000.jpg", label: "¥10,000", frameClass: "" }
    },
    CNY: {
      code: "CNY",
      country: "China",
      symbol: "CN¥",
      symbolPosition: "prefix",
      locale: "zh-CN",
      persianDigits: false,
      denominations: [100, 50, 20, 10, 5, 1],
      drawn: true,
      pickNote(amount, index, isStack) {
        if (isStack) {
          return index % 5 === 4
            ? { src: DRAWN_NOTES.CNY[50], label: "¥50", frameClass: "" }
            : { src: DRAWN_NOTES.CNY[100], label: "¥100", frameClass: "" };
        }
        if (amount < 50) return { src: DRAWN_NOTES.CNY[20], label: "¥20", frameClass: "" };
        if (amount < 200) {
          return index % 2 === 0
            ? { src: DRAWN_NOTES.CNY[50], label: "¥50", frameClass: "" }
            : { src: DRAWN_NOTES.CNY[20], label: "¥20", frameClass: "" };
        }
        const mod = index % 5;
        if (mod <= 2) return { src: DRAWN_NOTES.CNY[100], label: "¥100", frameClass: "" };
        if (mod === 3) return { src: DRAWN_NOTES.CNY[50], label: "¥50", frameClass: "" };
        return { src: DRAWN_NOTES.CNY[20], label: "¥20", frameClass: "" };
      }
    },
    CAD: {
      code: "CAD",
      country: "Canada",
      symbol: "CA$",
      symbolPosition: "prefix",
      locale: "en-CA",
      persianDigits: false,
      denominations: [100, 50, 20, 10, 5, 2, 1],
      drawn: true,
      pickNote(amount, index, isStack) {
        if (isStack) {
          return index % 5 === 4
            ? { src: DRAWN_NOTES.CAD[50], label: "$50", frameClass: "" }
            : { src: DRAWN_NOTES.CAD[100], label: "$100", frameClass: "" };
        }
        if (amount < 50) return { src: DRAWN_NOTES.CAD[20], label: "$20", frameClass: "" };
        if (amount < 200) {
          return index % 2 === 0
            ? { src: DRAWN_NOTES.CAD[50], label: "$50", frameClass: "" }
            : { src: DRAWN_NOTES.CAD[20], label: "$20", frameClass: "" };
        }
        const mod = index % 5;
        if (mod <= 2) return { src: DRAWN_NOTES.CAD[100], label: "$100", frameClass: "" };
        if (mod === 3) return { src: DRAWN_NOTES.CAD[50], label: "$50", frameClass: "" };
        return { src: DRAWN_NOTES.CAD[20], label: "$20", frameClass: "" };
      }
    },
    AUD: {
      code: "AUD",
      country: "Australia",
      symbol: "A$",
      symbolPosition: "prefix",
      locale: "en-AU",
      persianDigits: false,
      denominations: [100, 50, 20, 10, 5, 2, 1],
      drawn: true,
      pickNote(amount, index, isStack) {
        if (isStack) {
          return index % 5 === 4
            ? { src: DRAWN_NOTES.AUD[50], label: "$50", frameClass: "" }
            : { src: DRAWN_NOTES.AUD[100], label: "$100", frameClass: "" };
        }
        if (amount < 50) return { src: DRAWN_NOTES.AUD[20], label: "$20", frameClass: "" };
        if (amount < 200) {
          return index % 2 === 0
            ? { src: DRAWN_NOTES.AUD[50], label: "$50", frameClass: "" }
            : { src: DRAWN_NOTES.AUD[20], label: "$20", frameClass: "" };
        }
        const mod = index % 5;
        if (mod <= 2) return { src: DRAWN_NOTES.AUD[100], label: "$100", frameClass: "" };
        if (mod === 3) return { src: DRAWN_NOTES.AUD[50], label: "$50", frameClass: "" };
        return { src: DRAWN_NOTES.AUD[20], label: "$20", frameClass: "" };
      }
    },
    BRL: {
      code: "BRL",
      country: "Brazil",
      symbol: "R$ ",
      symbolPosition: "prefix",
      locale: "pt-BR",
      persianDigits: false,
      denominations: [200, 100, 50, 20, 10, 5, 2, 1],
      notePhotos: {
        200: { src: "assets/brl-200.jpg", label: "R$ 200", frameClass: "" },
        100: { src: "assets/brl-100.jpg", label: "R$ 100", frameClass: "" }
      },
      pickNote(amount, index, isStack) {
        if (amount < 200) return this.notePhotos[100];
        if (isStack) {
          return index % 4 === 3 ? this.notePhotos[100] : this.notePhotos[200];
        }
        if (amount < 10000) {
          return index % 2 === 0 ? this.notePhotos[200] : this.notePhotos[100];
        }
        return index % 4 === 3 ? this.notePhotos[100] : this.notePhotos[200];
      }
    },
    CHF: {
      code: "CHF",
      country: "Switzerland",
      symbol: "CHF ",
      symbolPosition: "prefix",
      locale: "de-CH",
      persianDigits: false,
      denominations: [1000, 200, 100, 50, 20, 10, 5, 2, 1],
      singlePhoto: { src: "assets/chf-1000.jpg", label: "CHF 1,000", frameClass: "bill-img--chf" }
    }
  };

  // DOM Elements
  const countrySelect = document.getElementById("country-select");
  const amountInput = document.getElementById("amount-input");
  const currencyPrefix = document.getElementById("currency-prefix");
  const currencySuffix = document.getElementById("currency-suffix");
  const clearBtn = document.getElementById("clear-btn");
  const presetChips = Array.from(document.querySelectorAll(".preset-chip"));
  const breakdownLine = document.getElementById("breakdown-line");
  const pileStage = document.getElementById("pile-stage");
  const pileLayer = document.getElementById("pile-layer");
  const pileEmpty = document.getElementById("pile-empty");
  const pileScaleNote = document.getElementById("pile-scale-note");
  const sendBtn = document.getElementById("send-btn");
  const sendBtnLabel = document.getElementById("send-btn-label");

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    currencyCode: "USD",
    amount: 100,
    isSending: false,
    sendTimers: [],
    renderedItems: new Map() // key -> HTMLElement
  };

  // Deterministic PRNG for stable organic placement
  function hashSeed(n) {
    let x = (n + 0x9e3779b9) >>> 0;
    x = Math.imul(x ^ (x >>> 16), 0x85ebca6b) >>> 0;
    x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0;
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }

  function normalizeDigits(str) {
    let out = "";
    for (let i = 0; i < str.length; i += 1) {
      const code = str.charCodeAt(i);
      if (code >= 48 && code <= 57) {
        out += str[i];
      } else if (code >= 0x06f0 && code <= 0x06f9) {
        out += String(code - 0x06f0);
      } else if (code >= 0x0660 && code <= 0x0669) {
        out += String(code - 0x0660);
      }
    }
    return out;
  }

  function formatNumber(num, currency) {
    try {
      return new Intl.NumberFormat(currency.locale, {
        maximumFractionDigits: 0
      }).format(num);
    } catch (_) {
      return num.toLocaleString("en-US");
    }
  }

  function formatCurrencyAmount(num, currency) {
    const formatted = formatNumber(num, currency);
    if (currency.symbolPosition === "suffix") {
      return `${formatted} ${currency.symbol}`;
    }
    return `${currency.symbol}${formatted}`;
  }

  function formatDenom(denom, currency) {
    const formatted = formatNumber(denom, currency);
    if (currency.symbolPosition === "suffix") {
      return `${formatted} ${currency.symbol}`;
    }
    return `${currency.symbol}${formatted}`;
  }

  function computeGreedyBreakdown(amount, currency) {
    if (amount <= 0) return { parts: [], totalCount: 0 };
    let remaining = amount;
    const parts = [];
    let totalCount = 0;

    for (const denom of currency.denominations) {
      if (remaining >= denom) {
        const count = Math.floor(remaining / denom);
        remaining -= count * denom;
        parts.push({ denom, count });
        totalCount += count;
      }
      if (remaining === 0) break;
    }

    return { parts, totalCount };
  }

  function updateBreakdown(amount, currency) {
    if (amount <= 0) {
      breakdownLine.textContent = "Enter or choose an amount to inspect the cash breakdown.";
      return;
    }

    const { parts, totalCount } = computeGreedyBreakdown(amount, currency);
    const maxShown = 6;
    const shownParts = parts.slice(0, maxShown).map((p) => {
      const countTxt = formatNumber(p.count, currency);
      const denomTxt = formatDenom(p.denom, currency);
      return `${countTxt} × ${denomTxt}`;
    });

    if (parts.length > maxShown) {
      shownParts.push("...");
    }

    const totalTxt = formatNumber(totalCount, currency);
    const unitWord = totalCount === 1 ? "note" : "notes";
    breakdownLine.innerHTML = "";

    const textNode = document.createTextNode(`${shownParts.join(" + ")} `);
    const countSpan = document.createElement("span");
    countSpan.className = "breakdown-count";
    countSpan.textContent = `(~${totalTxt} ${unitWord})`;

    breakdownLine.appendChild(textNode);
    breakdownLine.appendChild(countSpan);
  }

  function updateCurrencyDisplay(currency) {
    if (currency.symbolPosition === "suffix") {
      currencyPrefix.hidden = true;
      currencySuffix.hidden = false;
      currencySuffix.textContent = currency.symbol;
      amountInput.dir = "ltr";
    } else {
      currencyPrefix.hidden = false;
      currencyPrefix.textContent = currency.symbol.trimEnd();
      currencySuffix.hidden = true;
      amountInput.dir = "ltr";
    }
  }

  function updateInputSizeClass(formatted) {
    amountInput.classList.remove("is-long", "is-very-long");
    if (formatted.length >= 11) {
      amountInput.classList.add("is-very-long");
    } else if (formatted.length >= 8) {
      amountInput.classList.add("is-long");
    }
  }

  function syncControls(amount, currency) {
    clearBtn.disabled = amount <= 0 || state.isSending;
    sendBtn.disabled = amount <= 0 || state.isSending;

    if (!state.isSending) {
      sendBtnLabel.textContent =
        amount > 0 ? `Send ${formatCurrencyAmount(amount, currency)}` : "Send";
    }

    for (const chip of presetChips) {
      const presetVal = Number(chip.dataset.preset);
      const active = amount === presetVal;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  function getNoteForElement(currency, amount, index, isStack) {
    if (typeof currency.pickNote === "function") {
      return currency.pickNote(amount, index, isStack);
    }
    return currency.singlePhoto;
  }

  // Compute pile composition + physical layout descriptors (capped ~216)
  function buildPilePlan(amount, currency) {
    if (amount <= 0) {
      return { items: [], tierLabel: "" };
    }

    const stageWidth = pileStage.clientWidth || 340;
    const isNarrow = stageWidth < 360;
    const spreadX = Math.max(84, stageWidth * 0.34);
    const billWidth = isNarrow ? 94 : 112;
    const stackWidth = isNarrow ? 98 : 118;

    let looseCount = 0;
    let stackCount = 0;
    let tierLabel = "";

    if (amount === 1) {
      looseCount = 1;
      stackCount = 0;
      tierLabel = "Single bill";
    } else if (amount < 50) {
      looseCount = Math.min(5, Math.max(2, Math.round(Math.log10(amount) * 3)));
      stackCount = 0;
      tierLabel = `${looseCount} loose bills`;
    } else if (amount < 1000) {
      looseCount = Math.min(13, Math.max(5, Math.round(4 + Math.log10(amount) * 3)));
      stackCount = 0;
      tierLabel = `${looseCount} fanned bills`;
    } else if (amount < 100000) {
      const log = Math.log10(amount); // 3 .. 5
      stackCount = Math.round(1 + (log - 3) * 3.5); // 1 .. 8
      looseCount = Math.round(12 + (log - 3) * 14); // 12 .. 40
      tierLabel = `Scattered heap + ${stackCount} banded ${stackCount === 1 ? "stack" : "stacks"}`;
    } else if (amount < 5000000) {
      const log = Math.log10(amount); // 5 .. 6.7
      stackCount = Math.round(14 + (log - 5) * 28); // 14 .. 62
      looseCount = Math.round(32 + (log - 5) * 24); // 32 .. 73
      tierLabel =
        amount >= 1000000
          ? `Wall of ${stackCount} banded stacks + ${looseCount} cascading bills`
          : `Tall pile of ${stackCount} banded stacks + ${looseCount} loose bills`;
    } else {
      const log = Math.min(11, Math.log10(amount)); // 6.7 .. 11
      stackCount = Math.min(92, Math.round(68 + (log - 6.7) * 8));
      looseCount = Math.min(MAX_RENDERED_ELEMENTS - stackCount, Math.round(92 + (log - 6.7) * 10));
      tierLabel = `Dense wall of ${stackCount} banded stacks + ${looseCount} overflowing bills`;
    }

    // Hard safety cap
    if (stackCount + looseCount > MAX_RENDERED_ELEMENTS) {
      looseCount = Math.max(0, MAX_RENDERED_ELEMENTS - stackCount);
    }

    const items = [];

    // 1. Banded stacks (arranged as rising staggered wall/pyramid from back-top to front-bottom)
    if (stackCount > 0) {
      const cols =
        stackCount <= 4
          ? stackCount
          : stackCount <= 16
          ? isNarrow
            ? 3
            : 4
          : isNarrow
          ? 4
          : 5;

      const totalRows = Math.ceil(stackCount / cols);
      const colSpan = Math.min(spreadX * 1.48, cols * (isNarrow ? 54 : 66));

      for (let i = 0; i < stackCount; i += 1) {
        const s1 = hashSeed(i * 17 + 11);
        const s2 = hashSeed(i * 31 + 29);
        const s3 = hashSeed(i * 47 + 53);

        // Layer stacks from bottom row up, and draw back-to-front via zIndex
        const row = Math.floor(i / cols);
        const colInRow = i % cols;
        const rowCols = row === totalRows - 1 ? stackCount - row * cols : cols;
        const normX = rowCols === 1 ? 0 : colInRow / (rowCols - 1) - 0.5;
        const brickOffset = (row % 2 === 1 ? 1 : -1) * (isNarrow ? 10 : 14);

        const baseX = normX * colSpan + brickOffset + (s1 - 0.5) * 18;
        // Rise higher as row increases; at 1M & 10M spill well above the card!
        const rowLift = isNarrow ? 15.5 : 18;
        const baseBottomY = 66 - row * rowLift + (s2 - 0.5) * 8;
        const rot = (s3 - 0.5) * (stackCount > 30 ? 9 : 13);
        const stackHeight = 14 + Math.round(s1 * 6);

        const note = getNoteForElement(currency, amount, i, true);
        items.push({
          key: `stack-${i}`,
          type: "stack",
          note,
          width: stackWidth,
          stackHeight,
          tx: Math.round(baseX),
          ty: Math.round(baseBottomY),
          rot: Number(rot.toFixed(1)),
          scale: 1,
          zIndex: 20 + i,
          seed: i * 19 + 7
        });
      }
    }

    // 2. Loose bills (single, fanned, scattered heap, or fluttering overflow)
    for (let j = 0; j < looseCount; j += 1) {
      const s1 = hashSeed(j * 23 + 101);
      const s2 = hashSeed(j * 41 + 211);
      const s3 = hashSeed(j * 59 + 307);
      const s4 = hashSeed(j * 71 + 409);

      let tx = 0;
      let ty = 0;
      let rot = 0;
      let scale = 1;
      let zIndex = 200 + j;

      if (looseCount === 1 && stackCount === 0) {
        tx = 0;
        ty = 6;
        rot = -4;
        scale = 1.08;
      } else if (stackCount === 0) {
        // Fan / neat cluster
        const progress = looseCount === 1 ? 0.5 : j / (looseCount - 1) - 0.5;
        tx = progress * Math.min(130, looseCount * 15) + (s1 - 0.5) * 18;
        ty = Math.abs(progress) * 16 - 4 + (s2 - 0.5) * 26;
        rot = progress * 34 + (s3 - 0.5) * 16;
      } else if (amount < 5000000) {
        // Scattered heap around and cascading down front of stacks
        const angle = s1 * Math.PI * 2;
        const radiusX = (0.2 + s2 * 0.85) * spreadX;
        tx = Math.cos(angle) * radiusX;
        const spillUp = amount >= 1000000 ? -135 : -55;
        ty = spillUp + s3 * (195 - spillUp * 0.25);
        rot = (s4 - 0.5) * 66;
        zIndex = s2 > 0.35 ? 240 + j : 10 + j;
      } else {
        // 10M: fluttering bills overflowing top, sides, and cascading front
        const lane = j % 4;
        if (lane === 0) {
          // Fluttering high above the stack wall
          tx = (s1 - 0.5) * (spreadX * 2.15);
          ty = -170 - s2 * 70;
          rot = (s3 - 0.5) * 86;
          scale = 0.94 + s4 * 0.14;
          zIndex = 280 + j;
        } else if (lane === 1) {
          // Overflowing left & right edges
          const side = s1 < 0.5 ? -1 : 1;
          tx = side * (spreadX * (0.78 + s2 * 0.38));
          ty = -110 + s3 * 190;
          rot = (s4 - 0.5) * 78;
          zIndex = 250 + j;
        } else {
          // Cascading base & mid-wall flutter
          tx = (s1 - 0.5) * (spreadX * 1.9);
          ty = -60 + s2 * 155;
          rot = (s3 - 0.5) * 64;
          zIndex = s4 > 0.3 ? 230 + j : 12 + j;
        }
      }

      const note = getNoteForElement(currency, amount, j, false);
      items.push({
        key: `bill-${j}`,
        type: "bill",
        note,
        width: billWidth,
        tx: Math.round(tx),
        ty: Math.round(ty),
        rot: Number(rot.toFixed(1)),
        scale: Number(scale.toFixed(2)),
        zIndex,
        seed: j * 37 + 503
      });
    }

    return { items, tierLabel };
  }

  function createBillElement(desc) {
    const el = document.createElement("div");
    el.dataset.key = desc.key;

    if (desc.type === "stack") {
      el.className = "bill-stack";
      el.style.setProperty("--stack-w", `${desc.width}px`);
      el.style.setProperty("--stack-h", `${desc.stackHeight}px`);

      const body = document.createElement("div");
      body.className = "stack-body";

      const edgeSide = document.createElement("div");
      edgeSide.className = "stack-edge-side";

      const edgeBottom = document.createElement("div");
      edgeBottom.className = "stack-edge-bottom";

      const top = document.createElement("div");
      top.className = "stack-top";

      const img = document.createElement("img");
      img.className = `bill-img ${desc.note.frameClass || ""}`.trim();
      img.src = desc.note.src;
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;
      top.appendChild(img);

      const strap = document.createElement("div");
      strap.className = "stack-strap";
      const strapLabel = document.createElement("span");
      strapLabel.className = "stack-strap-label";
      strapLabel.textContent = desc.note.label;
      strap.appendChild(strapLabel);

      body.appendChild(edgeSide);
      body.appendChild(edgeBottom);
      body.appendChild(top);
      body.appendChild(strap);
      el.appendChild(body);
    } else {
      el.className = "bill";
      el.style.setProperty("--bill-w", `${desc.width}px`);

      const frame = document.createElement("div");
      frame.className = "bill-frame";

      const img = document.createElement("img");
      img.className = `bill-img ${desc.note.frameClass || ""}`.trim();
      img.src = desc.note.src;
      img.alt = "";
      img.decoding = "async";
      img.draggable = false;

      frame.appendChild(img);
      el.appendChild(frame);
    }

    return el;
  }

  function applyPlacementVars(el, desc) {
    el.style.zIndex = String(desc.zIndex);
    el.style.setProperty("--tx", `${desc.tx}px`);
    el.style.setProperty("--ty", `${desc.ty}px`);
    el.style.setProperty("--rot", `${desc.rot}deg`);
    el.style.setProperty("--scale", String(desc.scale));
  }

  function applyEntranceVars(el, desc, orderIndex, totalNew) {
    const r1 = hashSeed(desc.seed + 13);
    const r2 = hashSeed(desc.seed + 43);
    const r3 = hashSeed(desc.seed + 79);
    const r4 = hashSeed(desc.seed + 97);

    // Enter from above and both sides with paper flutter
    const sideDir = r1 < 0.5 ? -1 : 1;
    const fromX = Math.round(sideDir * (90 + r2 * 210));
    const fromY = Math.round(-230 - r3 * 220);
    const fromRot = Math.round(sideDir * (28 + r4 * 46));

    const midX = Math.round(-sideDir * (22 + r3 * 55));
    const midY = Math.round(fromY * 0.36);
    const midRot = Math.round(-sideDir * (10 + r1 * 24));

    const maxStagger = totalNew <= 1 ? 0 : Math.min(540, totalNew * 18);
    const progress = totalNew <= 1 ? 0 : orderIndex / (totalNew - 1);
    const delay = Math.round(progress * maxStagger + r4 * 45);
    const dur = Math.round(740 + r2 * 220);

    el.style.setProperty("--from-x", `${fromX}px`);
    el.style.setProperty("--from-y", `${fromY}px`);
    el.style.setProperty("--from-rot", `${fromRot}deg`);
    el.style.setProperty("--mid-x", `${midX}px`);
    el.style.setProperty("--mid-y", `${midY}px`);
    el.style.setProperty("--mid-rot", `${midRot}deg`);
    el.style.setProperty("--delay", `${delay}ms`);
    el.style.setProperty("--dur", `${dur}ms`);
  }

  function triggerEnterAnimation(el) {
    el.classList.remove("is-entering", "is-exiting", "is-sending-away");
    void el.offsetWidth;
    el.classList.add("is-entering");
    el.addEventListener(
      "animationend",
      () => {
        el.classList.remove("is-entering");
      },
      { once: true }
    );
  }

  function renderPile(mode) {
    // mode: "full-enter" | "delta-wave" | "resize"
    const currency = CURRENCIES[state.currencyCode];
    const { items, tierLabel } = buildPilePlan(state.amount, currency);
    const reducedMotion = motionQuery.matches;

    pileEmpty.classList.toggle("is-visible", items.length === 0);
    pileScaleNote.textContent = tierLabel;

    if (mode === "full-enter") {
      // Clear any previous nodes and animate the whole pile flying in
      pileLayer.innerHTML = "";
      state.renderedItems.clear();

      const frag = document.createDocumentFragment();
      const total = items.length;
      items.forEach((desc, idx) => {
        const el = createBillElement(desc);
        applyPlacementVars(el, desc);
        if (!reducedMotion) {
          applyEntranceVars(el, desc, idx, total);
          el.classList.add("is-entering");
          el.addEventListener(
            "animationend",
            () => {
              el.classList.remove("is-entering");
            },
            { once: true }
          );
        }
        state.renderedItems.set(desc.key, el);
        frag.appendChild(el);
      });
      pileLayer.appendChild(frag);
      return;
    }

    // Delta mode: keep matching nodes, fly out removed nodes, fly in new wave
    const nextKeys = new Set(items.map((d) => d.key));

    for (const [key, existingEl] of state.renderedItems.entries()) {
      if (!nextKeys.has(key)) {
        state.renderedItems.delete(key);
        if (reducedMotion) {
          existingEl.remove();
        } else {
          const outX = Math.round((hashSeed(key.length * 31) - 0.5) * 140);
          existingEl.style.setProperty("--out-x", `${outX}px`);
          existingEl.classList.remove("is-entering", "is-sending-away");
          existingEl.classList.add("is-exiting");
          existingEl.addEventListener(
            "animationend",
            () => {
              existingEl.remove();
            },
            { once: true }
          );
        }
      }
    }

    const newDescriptors = [];
    for (const desc of items) {
      if (!state.renderedItems.has(desc.key)) {
        newDescriptors.push(desc);
      }
    }

    const frag = document.createDocumentFragment();
    let newIdx = 0;
    const totalNew = newDescriptors.length;

    for (const desc of items) {
      const existingEl = state.renderedItems.get(desc.key);
      if (existingEl) {
        applyPlacementVars(existingEl, desc);
        // Update image/label in case USD/BRL mix shifted with higher amount
        const img = existingEl.querySelector("img");
        if (img && img.getAttribute("src") !== desc.note.src) {
          img.src = desc.note.src;
          img.className = `bill-img ${desc.note.frameClass || ""}`.trim();
        }
        const strapLabel = existingEl.querySelector(".stack-strap-label");
        if (strapLabel && strapLabel.textContent !== desc.note.label) {
          strapLabel.textContent = desc.note.label;
        }
      } else {
        const el = createBillElement(desc);
        applyPlacementVars(el, desc);
        if (!reducedMotion && mode !== "resize") {
          applyEntranceVars(el, desc, newIdx, totalNew);
          el.classList.add("is-entering");
          el.addEventListener(
            "animationend",
            () => {
              el.classList.remove("is-entering");
            },
            { once: true }
          );
        }
        newIdx += 1;
        state.renderedItems.set(desc.key, el);
        frag.appendChild(el);
      }
    }

    pileLayer.appendChild(frag);
  }

  function updateAllUI(renderMode) {
    const currency = CURRENCIES[state.currencyCode];
    updateCurrencyDisplay(currency);

    const formatted = state.amount > 0 ? formatNumber(state.amount, currency) : "";
    if (document.activeElement !== amountInput) {
      amountInput.value = formatted;
    }
    updateInputSizeClass(formatted);
    updateBreakdown(state.amount, currency);
    syncControls(state.amount, currency);
    renderPile(renderMode);
  }

  function setAmount(nextAmount, renderMode) {
    const clamped = Math.max(0, Math.floor(Number.isFinite(nextAmount) ? nextAmount : 0));
    const prev = state.amount;
    state.amount = clamped;

    const currency = CURRENCIES[state.currencyCode];
    const formatted = clamped > 0 ? formatNumber(clamped, currency) : "";
    amountInput.value = formatted;
    updateInputSizeClass(formatted);
    updateBreakdown(clamped, currency);
    syncControls(clamped, currency);

    if (renderMode) {
      renderPile(renderMode);
    } else if (clamped > prev && prev === 0) {
      renderPile("full-enter");
    } else {
      renderPile("delta-wave");
    }
  }

  function cancelSendSequence() {
    for (const id of state.sendTimers) {
      window.clearTimeout(id);
    }
    state.sendTimers = [];
    state.isSending = false;
    sendBtn.classList.remove("is-sending", "is-sent");
  }

  function handleSend() {
    if (state.amount <= 0 || state.isSending) return;

    const currency = CURRENCIES[state.currencyCode];
    const reducedMotion = motionQuery.matches;
    state.isSending = true;
    clearBtn.disabled = true;
    sendBtn.disabled = true;
    sendBtn.classList.remove("is-sent");
    sendBtn.classList.add("is-sending");
    sendBtnLabel.textContent = "Sending...";

    const nodes = Array.from(state.renderedItems.values());
    if (!reducedMotion) {
      const total = nodes.length;
      nodes.forEach((el, idx) => {
        const s1 = hashSeed(idx * 29 + 11);
        const s2 = hashSeed(idx * 43 + 23);
        const delay = total <= 1 ? 0 : Math.round((idx / total) * 280);
        const sendX = Math.round(460 + s1 * 260);
        const sendY = Math.round((s2 - 0.5) * 90);
        const sendRot = Math.round(14 + s1 * 26);

        el.style.setProperty("--send-delay", `${delay}ms`);
        el.style.setProperty("--send-x", `${sendX}px`);
        el.style.setProperty("--send-y", `${sendY}px`);
        el.style.setProperty("--send-rot", `${sendRot}deg`);
        el.classList.remove("is-entering", "is-exiting");
        el.classList.add("is-sending-away");
      });
    } else {
      pileLayer.style.opacity = "0";
    }

    const spinnerDuration = reducedMotion ? 320 : 800;
    const sentPauseDuration = 1250;

    const t1 = window.setTimeout(() => {
      sendBtn.classList.remove("is-sending");
      sendBtn.classList.add("is-sent");
      sendBtnLabel.textContent = "Sent";
    }, spinnerDuration);

    const t2 = window.setTimeout(() => {
      state.isSending = false;
      sendBtn.classList.remove("is-sending", "is-sent");
      pileLayer.style.opacity = "";
      syncControls(state.amount, currency);
      renderPile("full-enter");
    }, spinnerDuration + sentPauseDuration);

    state.sendTimers.push(t1, t2);
  }

  // Handle live formatted numeric input while preserving caret position
  amountInput.addEventListener("keydown", (e) => {
    if (state.isSending) {
      e.preventDefault();
      return;
    }

    // Make Backspace over a grouping separator delete the preceding digit naturally
    if (e.key === "Backspace" && amountInput.selectionStart === amountInput.selectionEnd) {
      const pos = amountInput.selectionStart || 0;
      if (pos > 0) {
        const prevChar = amountInput.value[pos - 1];
        if (normalizeDigits(prevChar) === "") {
          e.preventDefault();
          const before = amountInput.value.slice(0, pos - 1);
          const after = amountInput.value.slice(pos);
          const beforeDigits = normalizeDigits(before);
          const trimmedDigits = beforeDigits.slice(0, -1) + normalizeDigits(after);
          applyTypedDigits(trimmedDigits, Math.max(0, beforeDigits.length - 1));
        }
      }
    }
  });

  function applyTypedDigits(rawDigits, targetDigitsLeftOfCaret) {
    const cleanDigits = rawDigits.slice(0, MAX_INPUT_DIGITS);
    const nextAmount = cleanDigits === "" ? 0 : Number(cleanDigits);
    const prevAmount = state.amount;
    state.amount = nextAmount;

    const currency = CURRENCIES[state.currencyCode];
    const formatted = nextAmount > 0 ? formatNumber(nextAmount, currency) : "";
    amountInput.value = formatted;

    // Restore caret position right after `targetDigitsLeftOfCaret` digits
    let seenDigits = 0;
    let newCaret = 0;
    while (newCaret < formatted.length && seenDigits < targetDigitsLeftOfCaret) {
      if (normalizeDigits(formatted[newCaret]) !== "") {
        seenDigits += 1;
      }
      newCaret += 1;
    }
    amountInput.setSelectionRange(newCaret, newCaret);

    updateInputSizeClass(formatted);
    updateBreakdown(nextAmount, currency);
    syncControls(nextAmount, currency);

    if (nextAmount > prevAmount) {
      renderPile(prevAmount === 0 ? "full-enter" : "delta-wave");
    } else if (nextAmount < prevAmount) {
      renderPile("delta-wave");
    }
  }

  amountInput.addEventListener("input", () => {
    if (state.isSending) return;
    const raw = amountInput.value;
    const selStart = amountInput.selectionStart || 0;
    const digitsBeforeCaret = normalizeDigits(raw.slice(0, selStart)).length;
    const allDigits = normalizeDigits(raw);
    applyTypedDigits(allDigits, digitsBeforeCaret);
  });

  // Preset Chips
  for (const chip of presetChips) {
    chip.addEventListener("click", () => {
      if (state.isSending) {
        cancelSendSequence();
      }
      const presetVal = Number(chip.dataset.preset);
      setAmount(presetVal, "full-enter");
    });
  }

  // Clear Button
  clearBtn.addEventListener("click", () => {
    if (state.isSending) return;
    setAmount(0, "delta-wave");
    amountInput.focus();
  });

  // Country Picker
  countrySelect.addEventListener("change", () => {
    if (state.isSending) {
      cancelSendSequence();
    }
    state.currencyCode = countrySelect.value;
    updateAllUI("full-enter");
  });

  // Send Button
  sendBtn.addEventListener("click", handleSend);

  // Re-layout cleanly on viewport resize without re-triggering entrance animation
  let resizeRaf = null;
  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      if (state.isSending) return;
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        renderPile("resize");
      });
    });
    ro.observe(pileStage);
  }

  // Initial boot render with visible entrance wave
  updateAllUI("full-enter");
})();