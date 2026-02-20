import os
import sqlite3
from typing import List, Dict

import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "..", "datasets")
DB_PATH = os.path.join(BASE_DIR, "cineintel.db")


app = Flask(__name__)
CORS(app)


def load_csv(name: str) -> pd.DataFrame:
    path = os.path.join(DATA_DIR, name)
    return pd.read_csv(path)


def init_db() -> None:
    """Create a tiny SQLite DB for demo distributor offers."""
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    conn = sqlite3.connect(DB_PATH)
    try:
        cur = conn.cursor()
        cur.execute(
            """
            CREATE TABLE IF NOT EXISTS offers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                platform TEXT UNIQUE,
                offer_crore REAL,
                details TEXT
            )
            """
        )
        conn.commit()

        cur.execute("SELECT COUNT(*) FROM offers")
        count = cur.fetchone()[0]
        if count == 0:
            seed_offers = [
                ("Netflix", 10.0, "Exclusive streaming rights + global promotion"),
                ("Amazon Prime Video", 8.0, "Streaming + regional promotion bundle"),
                ("Theatrical", 12.0, "Limited multiplex release in metros"),
            ]
            cur.executemany(
                "INSERT INTO offers (platform, offer_crore, details) VALUES (?, ?, ?)",
                seed_offers,
            )
            conn.commit()
    finally:
        conn.close()


def get_offers_from_db() -> List[Dict]:
    conn = sqlite3.connect(DB_PATH)
    try:
        cur = conn.cursor()
        cur.execute(
            "SELECT platform, offer_crore, details FROM offers ORDER BY offer_crore DESC"
        )
        rows = cur.fetchall()
    finally:
        conn.close()

    return [
        {"platform": platform, "offer_crore": offer_crore, "details": details}
        for (platform, offer_crore, details) in rows
    ]


#
# ML MODEL SETUP
#


def build_audience_and_platform_models():
    movies_df = load_csv("movies.csv")

    feature_cols = ["actor", "actress", "genre", "budget"]
    X = movies_df[feature_cols]

    cat_features = ["actor", "actress", "genre"]
    num_features = ["budget"]

    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore"), cat_features),
            ("num", "passthrough", num_features),
        ]
    )

    age_model = Pipeline(
        steps=[
            ("preprocess", preprocessor),
            ("model", RandomForestClassifier(n_estimators=120, random_state=42)),
        ]
    )
    region_model = Pipeline(
        steps=[
            ("preprocess", preprocessor),
            ("model", RandomForestClassifier(n_estimators=120, random_state=43)),
        ]
    )
    platform_model = Pipeline(
        steps=[
            ("preprocess", preprocessor),
            ("model", RandomForestClassifier(n_estimators=120, random_state=44)),
        ]
    )

    age_model.fit(X, movies_df["target_age_group"])
    region_model.fit(X, movies_df["target_region"])
    platform_model.fit(X, movies_df["preferred_platform"])

    return age_model, region_model, platform_model


def build_promotion_model():
    promo_df = load_csv("promotion.csv")
    feature_cols = ["genre", "budget_range", "target_age_group"]
    X = promo_df[feature_cols]
    y = promo_df["promotion_type"]

    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore"), feature_cols),
        ]
    )

    model = Pipeline(
        steps=[
            ("preprocess", preprocessor),
            ("model", RandomForestClassifier(n_estimators=100, random_state=50)),
        ]
    )
    model.fit(X, y)
    return model


def build_interest_models():
    interest_df = load_csv("interest.csv")
    feature_cols = ["views", "likes", "mentions"]
    X = interest_df[feature_cols]

    interest_model = RandomForestRegressor(n_estimators=120, random_state=60)
    success_model = RandomForestRegressor(n_estimators=120, random_state=61)

    interest_model.fit(X, interest_df["interest_score"])
    success_model.fit(X, interest_df["success_probability"])

    return interest_model, success_model


init_db()

AUDIENCE_AGE_MODEL, REGION_MODEL, PLATFORM_MODEL = build_audience_and_platform_models()
PROMOTION_MODEL = build_promotion_model()
INTEREST_MODEL, SUCCESS_MODEL = build_interest_models()


def budget_to_range(budget: float) -> str:
    if budget < 20:
        return "Low"
    if budget < 60:
        return "Medium"
    return "High"


#
# ROUTES
#


@app.route("/predict-audience", methods=["POST"])
def predict_audience():
    payload = request.get_json(force=True) or {}

    actor = payload.get("actor", "Actor A")
    actress = payload.get("actress", "Actress A")
    genre = payload.get("genre", "Action")
    budget = float(payload.get("budget", 30))

    input_df = pd.DataFrame(
        [
            {
                "actor": actor,
                "actress": actress,
                "genre": genre,
                "budget": budget,
            }
        ]
    )

    age_group = AUDIENCE_AGE_MODEL.predict(input_df)[0]
    region = REGION_MODEL.predict(input_df)[0]
    platform = PLATFORM_MODEL.predict(input_df)[0]

    return jsonify(
        {
            "target_age_group": age_group,
            "target_region": region,
            "preferred_platform": platform,
        }
    )


@app.route("/predict-promotion", methods=["POST"])
def predict_promotion():
    payload = request.get_json(force=True) or {}

    genre = payload.get("genre", "Action")
    budget = float(payload.get("budget", 30))
    target_age_group = payload.get("target_age_group", "18-25")

    budget_range = budget_to_range(budget)
    input_df = pd.DataFrame(
        [
            {
                "genre": genre,
                "budget_range": budget_range,
                "target_age_group": target_age_group,
            }
        ]
    )

    promotion_type = PROMOTION_MODEL.predict(input_df)[0]
    return jsonify(
        {
            "promotion_type": promotion_type,
            "budget_range": budget_range,
            "target_age_group": target_age_group,
        }
    )


@app.route("/predict-interest", methods=["POST"])
def predict_interest():
    payload = request.get_json(force=True) or {}

    views = float(payload.get("views", 100_000))
    likes = float(payload.get("likes", 5_000))
    mentions = float(payload.get("mentions", 1_000))

    input_df = pd.DataFrame(
        [
            {
                "views": views,
                "likes": likes,
                "mentions": mentions,
            }
        ]
    )

    interest_score = float(INTEREST_MODEL.predict(input_df)[0])
    success_probability = float(SUCCESS_MODEL.predict(input_df)[0])

    interest_score = max(0.0, min(100.0, interest_score))
    success_probability = max(0.0, min(100.0, success_probability))

    return jsonify(
        {
            "interest_score": round(interest_score, 2),
            "success_probability": round(success_probability, 2),
        }
    )


@app.route("/predict-platform", methods=["POST"])
def predict_platform():
    payload = request.get_json(force=True) or {}

    actor = payload.get("actor", "Actor A")
    actress = payload.get("actress", "Actress A")
    genre = payload.get("genre", "Action")
    budget = float(payload.get("budget", 30))

    input_df = pd.DataFrame(
        [
            {
                "actor": actor,
                "actress": actress,
                "genre": genre,
                "budget": budget,
            }
        ]
    )

    region = REGION_MODEL.predict(input_df)[0]
    platform = PLATFORM_MODEL.predict(input_df)[0]

    return jsonify(
        {
            "best_region": region,
            "best_platform": platform,
        }
    )


@app.route("/get-distributor-offers", methods=["GET"])
def get_distributor_offers():
    offers = get_offers_from_db()
    return jsonify({"offers": offers})


@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok", "app": "CineIntel Demo"}), 200


if __name__ == "__main__":
    # Default to 8000 to avoid macOS system services that occupy 5000.
    port = int(os.environ.get("PORT", 8000))
    app.run(host="0.0.0.0", port=port, debug=True)

