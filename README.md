# money-pile-send

A tactile, static cash-pile visualiser built with vanilla HTML, CSS, and JavaScript. Type an amount or pick a preset chip (`1` to `10M`) to watch an illustrated banknote pile escalate from a single bill to a scattered heap, banded stacks, and an overflowing wall of fluttering notes. Press **Send** to watch the pile stream away.

## Features

- **Live formatted input**: Muted currency symbol, bold near-black digits, blue caret, and locale-aware thousands separators (with support for Persian/Arabic numerals in `fa-IR`).
- **Progressive pile escalation**:
  - `1`: Single banknote
  - `2 - 499`: Scattered heap
  - `500 - 9,999`: Banded currency stacks + loose notes
  - `10,000 - 10,000,000+`: Wall of banded stacks with fluttering notes overflowing the card
- **Smooth capped rendering**: Rendered bill elements are strictly capped at `220` using logarithmic scaling and banded stacks so `10,000,000` stays responsive on desktop and 390px mobile.
- **Exact greedy denomination breakdown**: Shows the greedy note breakdown and approximate note count (noting coin remainders where applicable).
- **Accessible & zero-dependency**: Keyboard navigable, `aria-live` updates, `prefers-reduced-motion` support, no external images, no fonts/CDNs, no tracking, and no accounts.

## Supported Countries & Currencies

Switching currencies keeps your typed number and redraws the banknotes, currency symbol, locale formatting, breakdown, and button label:

| Country / Region | Code | Symbol | Locale | Banknote Denominations |
| --- | --- | --- | --- | --- |
| United States | `USD` | `$` | `en-US` | 100, 50, 20, 10, 5, 2, 1 |
| United Kingdom | `GBP` | `£` | `en-GB` | 50, 20, 10, 5 |
| Eurozone | `EUR` | `€` | `de-DE` | 500, 200, 100, 50, 20, 10, 5 |
| Iran | `IRR` | `تومان` | `fa-IR` | 100,000; 50,000; 20,000; 10,000; 5,000; 2,000; 1,000; 500; 200; 100 |
| United Arab Emirates | `AED` | `AED` | `en-AE` | 1,000; 500; 200; 100; 50; 20; 10; 5 |
| Saudi Arabia | `SAR` | `SAR` | `en-SA` | 500, 200, 100, 50, 20, 10, 5 |
| Türkiye | `TRY` | `₺` | `tr-TR` | 200, 100, 50, 20, 10, 5 |
| India | `INR` | `₹` | `en-IN` | 500, 200, 100, 50, 20, 10 |
| Japan | `JPY` | `¥` | `ja-JP` | 10,000; 5,000; 2,000; 1,000 |
| China | `CNY` | `CN¥` | `zh-CN` | 100, 50, 20, 10, 5, 1 |
| Canada | `CAD` | `CA$` | `en-CA` | 100, 50, 20, 10, 5 |
| Australia | `AUD` | `A$` | `en-AU` | 100, 50, 20, 10, 5 |
| Brazil | `BRL` | `R$` | `pt-BR` | 200, 100, 50, 20, 10, 5, 2 |
| Switzerland | `CHF` | `CHF` | `de-CH` | 1,000; 200; 100; 50; 20; 10 |

## How to Run

### Locally
Open `index.html` directly in any modern browser, or serve the folder over HTTP:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

### GitHub Pages
Push the repository to GitHub and enable **Settings -> Pages -> Deploy from a branch** (`main`, `/ (root)`). No build step is required.

## Honest Limits

- **Cash visualiser only**: This app does not send, receive, store, or convert real money, and there is no backend or exchange-rate conversion when switching currencies.
- **Simplified illustrations**: Banknotes are abstract geometric SVG/CSS illustrations inspired by each currency's colour palette and denomination numerals—never photos, scans, or real portraits.
- **Capped pile rendering**: Very large amounts (such as `10,000,000`) use logarithmic visual scaling and banded stacks capped at `220` DOM bill elements for smooth rendering.
- **Coin remainders**: For currencies whose smallest circulating banknote is larger than `1` (such as `GBP` £5 or `JPY` ¥1,000), amounts below or not divisible by the smallest note report the remainder as coins in the breakdown line.

## Donate

If you enjoy this project and want to support it:

- **TON**: `UQAdlJHWw-2wkhmYEQDVb-bfsNdwKEFfF5T4MtuBSw5GJrdD`
- **EVM**: `0xf38cAF0757B611fD625cA2c392b24D79025D62c9`

## License

MIT — see [LICENSE](LICENSE).