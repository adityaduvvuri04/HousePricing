# House Listings Web App

This is a simple web-based application that displays the housing dataset in a browser. It uses HTML, CSS, and JavaScript only — no machine learning or analytics libraries are required.

## Files

- `index.html` — application user interface
- `styles.css` — page styling
- `script.js` — data loading and filter logic
- `data/housing.csv` — dataset used by the web app

## How to Run

### Option 1: Use VS Code Live Server
1. Open the `House-Price-Prediction` folder in VS Code.
2. Install the Live Server extension if needed.
3. Right-click `webapp/index.html` and choose **Open with Live Server**.

### Option 2: Use a Simple Local Server
Run one of these commands from the `webapp` folder:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## What You Can Do

- Browse house listings from the dataset
- Filter by area, bedrooms, bathrooms, stories, parking, main road, preferred area, and air conditioning
- See results update instantly in the browser
