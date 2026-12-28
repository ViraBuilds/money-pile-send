# Money Pile Send

A static cash-pile visualiser built with vanilla HTML, CSS, and JavaScript. Enter any amount or tap a preset chip to watch real banknote photos (and drawn illustrations where no freely licensed photo was available) fly onto the pile, scale logarithmically into banded stacks at high amounts, and stream away when you press Send.

## Supported Countries & Currencies

- **United States (USD)** — `$` (real US $100, $50, and $1 photos mixed by amount)
- **United Kingdom (GBP)** — `£` (real Bank of England £50 photo)
- **Eurozone (EUR)** — `€` (real €100 Europa series photo)
- **Iran (IRR)** — amounts displayed in `تومان` with `fa-IR` grouping and Persian digits (real 10,000 rials = 1,000 تومان photo)
- **UAE (AED)** — `AED` (drawn SVG banknote illustrations)
- **Saudi Arabia (SAR)** — `SAR` (real Saudi 10 riyals front-face photo)
- **Türkiye (TRY)** — `₺` (real Turkish 200 lira photo)
- **India (INR)** — `₹` with `en-IN` lakh/crore grouping (real ₹500 photo)
- **Japan (JPY)** — `¥` (real ¥10,000 photo)
- **China (CNY)** — `CN¥` (drawn SVG banknote illustrations)
- **Canada (CAD)** — `CA$` (drawn SVG banknote illustrations)
- **Australia (AUD)** — `A$` (drawn SVG banknote illustrations)
- **Brazil (BRL)** — `R$` (real 200 and 100 reais photos mixed by amount)
- **Switzerland (CHF)** — `CHF` (real Swiss 1000 francs photo, rotated horizontally)

## How to Run Locally

Place the banknote image files inside an `assets/` folder next to `index.html`:

```text
money-pile-send/
├── index.html
├── styles.css
├── app.js
├── README.md
└── assets/
    ├── usd-100.jpg
    ├── usd-50.jpg
    ├── usd-1.jpg
    ├── gbp-50.jpg
    ├── eur-100.jpg
    ├── irr-10000.jpg
    ├── sar-10.jpg
    ├── try-200.jpg
    ├── inr-500.jpg
    ├── jpy-10000.jpg
    ├── brl-200.jpg
    ├── brl-100.jpg
    └── chf-1000.jpg
```

Serve the folder with any static HTTP server:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages

1. Push `index.html`, `styles.css`, `app.js`, `README.md`, and the `assets/` directory to the root of a GitHub repository (for example on the `main` branch).
2. In the repository on GitHub, open **Settings > Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and save.
4. Your site will be published as a static site with no build step required.

## Honest Limits

- **Visualiser only:** This app does not send, store, verify, or convert real money, and it performs no currency exchange-rate calculations.
- **No tracking or accounts:** Zero analytics, cookies, network API calls, or user accounts.
- **Reproduction notice:** Banknote images are shown strictly for scale visualisation and educational display, not for reproduction.
- **Specimen marks:** Some central-bank banknote images carry a `SPECIMEN` watermark from their issuing authority.
- **Drawn currencies:** AED, CAD, AUD, and CNY use drawn SVG banknote illustrations in each currency's real colours because no verifiably free real banknote photo was available.
- **Logarithmic visual cap:** Rendered DOM elements are capped around 216–220 items so `10,000,000` stays smooth; banded stacks represent larger bundles while the breakdown line computes the exact greedy denomination count.

## Image Credits

All banknote photographs are sourced via Wikimedia Commons:

- **USD $100 / $50 / $1** — Federal Reserve, public domain
- **GBP £50** — photo by Vintage Fan 5678, CC BY 4.0
- **EUR €100** — European Central Bank, ECB reproduction terms (specimen image)
- **IRR 10,000 rials** — Central Bank of Iran, public domain
- **SAR 10 riyals (1968)** — Saudi Arabian Monetary Agency, public domain
- **TRY 200 lira** — Central Bank of the Republic of Türkiye, public domain (specimen image)
- **INR ₹500** — Reserve Bank of India, GODL-India (specimen image)
- **JPY ¥10,000** — photo by RegoParkRen, CC BY 4.0
- **BRL 200 / 100 reais** — Central Bank of Brazil, public domain
- **CHF 1000 francs** — Swiss National Bank, public domain (specimen image)

Note: Some central-bank images above carry a `SPECIMEN` mark, and AED, CAD, AUD, and CNY use drawn notes because no verifiably free real photo was found.

## Donate

- **TON:** `UQAdlJHWw-2wkhmYEQDVb-bfsNdwKEFfF5T4MtuBSw5GJrdD`
- **EVM:** `0xf38cAF0757B611fD625cA2c392b24D79025D62c9`

## License

MIT License. See standard MIT terms for the code (`index.html`, `styles.css`, `app.js`). Banknote photographs remain subject to the respective public-domain or license terms listed under Image Credits above.