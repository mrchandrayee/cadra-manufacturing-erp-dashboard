# Cadra — Manufacturing ERP Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/cadra-manufacturing-erp-dashboard/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable HTML/CSS/JavaScript reconstruction of the supplied 6.17-second screen recording.

## Run locally
Open `index.html` in a modern browser. No package install or build step required.

Optional local server:
```bash
python3 -m http.server 8000
```
Open `http://localhost:8000`.

## UI recreated from the video
- Cadra / Industrial Operations top navigation: Dashboard, Sales, Manufacturing, Stock, Accounting, HR, Reporting.
- Dashboard: revenue this month, bikes built, open order book, on-time delivery, yearly revenue/cost chart, sales funnel, recent sales orders and live floor status.
- Stock: inventory value at cost, units on hand, reorder alerts and units on order.
- Stock sub-tabs: Stock, Warehouses, Movements.
- Warehouses: Southeast Works (SEW), Division St showroom (DIV), East Coast depot (PHL), bin-map grids, utilisation, stock value, units and SKU counts.
- Stock lines searchable by product/SKU.
- Purchase order drawer, transfer/stock movement form, CSV export and light/dark theme.
- Responsive layout for smaller screens.

## Source code extracted from the video
The video has a readable editor panel titled `src > ui.ts > slidePill`. Its visible 16-line excerpt is transcribed in `src/ui.ts`. The extracted portion includes:
- `export function slidePill(pill, box, target, animate = true)`
- scroll dimensions `W` and `H`
- target inset edges `l`, `t`, `r`, `b`
- `clip()` producing `inset(... round 999px)`
- direction check `fwd = to.l > st.l`
- `lead` / `trail` edge selection
- `gsap.set()` for clipPath painting
- leading edge tween `0.36s`, `power3.out`
- trailing edge tween `0.55s`, `power3.inOut`

Only this source excerpt is visible; the rest of the original application source is not shown. The working dashboard is reconstructed from the visible interface and the source excerpt is preserved separately. `ui.ts` is a source reference and is not required by the vanilla JS demo.

## Demo limitations
The video only shows selected dashboard states. Sample order, product and warehouse records are representative demo data. There is no live ERP database, production scheduling API, accounting connection, HR/payroll integration, or real purchase-order service. Actions are local simulations.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
