# Data Cleaning and Duplicate Checker

A small browser tool that finds duplicate rows and missing values in CSV data, tidies common formatting problems, and exports a cleaned CSV. Everything runs in the browser, so no data is uploaded anywhere.

## Features

- Load data by pasting CSV text or uploading a `.csv` file
- Choose any column as the duplicate key (for example Email)
- Highlights duplicate rows (red) and missing values (yellow)
- Optional cleaning steps:
  - trim extra spaces
  - fix capitalisation in name and city columns
  - lowercase email addresses
- Removes duplicates (first occurrence is kept) and shows auto-fixed cells (green)
- Summary counts: rows, duplicates, missing cells, rows with gaps, fixed cells
- Downloads the result as `cleaned_data.csv`

## How to use

1. Open `index.html` in any modern browser (no install or build step).
2. Click **Load sample data**, or paste or upload your own CSV. The first row must be column names.
3. Pick the duplicate key column and click **Analyse**.
4. Choose the cleaning options, click **Clean data**, then **Download cleaned CSV**.

A ready-made test file is included: `sample-data.csv`.

## Project structure

```
data-cleaner/
├── index.html        page structure
├── style.css         styling (light and dark mode)
├── script.js         CSV parsing, duplicate detection, cleaning, export
├── sample-data.csv   example input
├── README.md
└── LICENSE
```

## How it works

- A small CSV parser handles quoted fields, commas inside quotes and line breaks.
- Duplicates are found by normalising the key column (trim, collapse spaces, lowercase) and comparing values; the first row with a value is kept.
- Cleaning rules are applied per cell, and any changed cell is marked so you can review it before downloading.

## Run on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings > Pages**, choose the `main` branch and the `/ (root)` folder, then save.
3. Your tool will be live at `https://<your-username>.github.io/<repo-name>/`.

## Limitations

- Duplicate detection compares one key column, not whole rows.
- Capitalisation fixing is simple and may not suit every name format.
- Very large files (hundreds of thousands of rows) may be slow in the browser.

## Tech

HTML, CSS and vanilla JavaScript. No libraries or dependencies.

## Author

Sachin Thakur ([GitHub](https://github.com/sachinbhai123), [LinkedIn](https://linkedin.com/in/thakursachin34169))

## License

MIT, see `LICENSE`.
