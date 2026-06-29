# KoinX Tax Loss Harvesting

Frontend implementation of the KoinX Tax Loss Harvesting assignment built with React, Vite, JavaScript, and Tailwind CSS.

## Project Overview

This app displays crypto capital gains and portfolio holdings, lets users select holdings for tax loss harvesting, and updates the after-harvesting capital gains summary instantly from mock API data.

## Features

- Responsive KoinX-style dashboard layout
- Pre Harvesting and After Harvesting capital gains cards
- Holdings table with row selection and Select All
- Mock Holdings API and Capital Gains API
- Loading and error states
- Tax loss harvesting calculations in reusable utility functions
- Accessible labels, keyboard-friendly native controls, and semantic sections

## Tech Stack

- React
- Vite
- JavaScript
- Tailwind CSS
- Oxlint

## Installation

```bash
npm install
```

## Running Locally

```bash
npm run dev
```

The app runs at:

```text
http://localhost:5173/
```

## Build Command

```bash
npm run build
```

## Lint Command

```bash
npm run lint
```

## Project Structure

```text
src/
|-- assets/
|-- components/
|   |-- CapitalGainsCard.jsx
|   |-- Header.jsx
|   |-- HoldingsRow.jsx
|   `-- HoldingsTable.jsx
|-- data/
|   |-- capitalGainsApiResponse.js
|   `-- holdingsApiResponse.js
|-- hooks/
|   `-- useTaxHarvestingData.js
|-- services/
|   |-- capitalGainsApi.js
|   |-- holdingsApi.js
|   |-- index.js
|   `-- mockApiClient.js
|-- styles/
|   `-- index.css
|-- utils/
|   |-- formatters.js
|   |-- harvestingCalculations.js
|   `-- portfolioMappers.js
|-- App.jsx
`-- main.jsx
```

## Notes

- The app uses mock data only.
- No external API calls are made.
- Tax harvesting logic is intentionally isolated in `src/utils/harvestingCalculations.js`.
