## CineIntel (Demo Version)

**CineIntel** is a small-scale, demo-ready film analytics dashboard built for jury presentations.  
It combines a modern React + Tailwind UI with a simple Flask + SQLite + scikit-learn backend and fully dummy datasets.

### Tech stack

- **Frontend**: React (Vite), Tailwind CSS (v4), Recharts
- **Backend**: Python Flask, Flask-CORS
- **ML**: scikit-learn on CSV dummy datasets
- **Database**: SQLite (distributor offers)

Project layout:

- `frontend/` – Vite + React single-page dashboard
- `backend/` – Flask API server and ML models
- `datasets/` – Dummy CSVs (`movies.csv`, `promotion.csv`, `interest.csv`)

---

### Backend – run Flask API

1. Create and activate a virtual environment (recommended):

```bash
cd backend
python -m venv venv
source venv/bin/activate      # Windows: venv\Scripts\activate
```

2. Install Python dependencies:

```bash
pip install -r requirements.txt
```

3. Start the Flask server:

```bash
export FLASK_APP=app.py       # Windows PowerShell: $env:FLASK_APP = "app.py"
python app.py                 # runs on http://localhost:5000
```

On startup the backend will:

- Load dummy CSVs from `../datasets/`
- Train simple RandomForest / regression models
- Create a small SQLite DB (`cineintel.db`) and seed distributor offers

Available endpoints:

- `POST /predict-audience`
- `POST /predict-promotion`
- `POST /predict-interest`
- `POST /predict-platform`
- `GET  /get-distributor-offers`

---

### Frontend – run React dashboard

1. Install Node dependencies:

```bash
cd frontend
npm install
```

2. Run the dev server:

```bash
npm run dev
```

The app runs (by default) on `http://localhost:5173` and calls the Flask backend at `http://localhost:5000`.

---

### What to show the jury

- **Audience Prediction**  
  - Select actor, actress, genre, and budget.  
  - Backend uses `movies.csv` to predict **target age group**, **primary metro**, and **preferred platform**.

- **Promotion Strategy Recommendation**  
  - Use genre, budget band, and age group.  
  - Backend uses `promotion.csv` to return a recommended primary promotion channel (e.g. YouTube Trailer Ads, Instagram Influencers, Poster Campaign).

- **Audience Interest & Campaign Success**  
  - Input trailer metrics (views, likes, social mentions).  
  - Backend uses `interest.csv` regressors to output **interest score %** and **success probability %**, visualised as a **progress bar**, **gauge-style radial chart**, and **pie chart**.

- **Producer–Distributor Connect (Demo)**  
  - Producer fills a simple submission form (client-side only for demo).  
  - Frontend calls `/get-distributor-offers` to fetch **dummy Netflix / Amazon / Theatrical offers** stored in SQLite and shows them as modern cards.

The UI is deliberately:

- **Dark themed** with gradients and glassy panels
- **Chart-heavy** (Recharts bar, pie, and radial/gauge visuals)
- **Presentation friendly** – short captions and talking points in each module

