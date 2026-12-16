# PriceWise React Frontend

## Run locally
```bash
npm install
npm run dev
```

## Source structure
```text
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── AuthModal.jsx
│   ├── ProductCard.jsx
│   └── Toast.jsx
├── pages/
│   ├── SearchPage.jsx
│   ├── CategoriesPage.jsx
│   ├── HistoryPage.jsx
│   └── OffersPage.jsx
├── data/mockData.js
├── App.jsx
├── main.jsx
└── styles.css
```

`App.jsx` manages shared state and page navigation. Reusable UI is in `components/`, page views are in `pages/`, and sample product/category data is in `data/`. Product results are mock data until marketplace APIs are connected. Authentication is UI-only until connected to your backend.
