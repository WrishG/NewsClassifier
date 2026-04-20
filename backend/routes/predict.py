"""
/predict  →  Classifies news text into one of 5 categories.

In production this calls the trained TF-IDF + classifier model.
For now it returns realistic mock data keyed on keyword heuristics.
"""
import re
import random
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class TextRequest(BaseModel):
    text: str

STOPWORDS = {
    "the","a","an","is","in","on","at","to","of","and","or","for","with",
    "that","this","was","are","be","by","it","its","as","from","but","not",
    "have","had","has","were","been","their","they","he","she","we","you",
    "i","his","her","our","will","would","could","should","also","said",
    "which","who","after","before","when","then","than","more","some","all",
}

CATEGORY_RULES = [
    ("Politics",      ["govern","parliament","minister","president","election","senate","policy","law",
                       "bill","opposition","vote","democrat","republican","treaty","diplomat","congress"]),
    ("Sports",        ["cricket","football","match","player","tournament","sport","team","goal","wicket",
                       "athlete","stadium","olympic","league","coach","referee","score","innings","champion"]),
    ("Business",      ["stock","market","revenue","earnings","startup","economy","gdp","company","profit",
                       "investment","trade","finance","merger","acquisition","ceo","quarter","tesla","apple","google"]),
    ("Entertainment", ["film","movie","actor","music","celebrity","bollywood","box office","song","award",
                       "grammy","oscar","director","album","streaming","concert","netflix","series","pop"]),
    ("Technology",    ["ai","software","hardware","tech","app","algorithm","robot","gpu","chip","model",
                       "data","cloud","server","internet","cyber","neural","gpt","openai","deepmind","code"]),
]

@router.post("/predict")
def predict(req: TextRequest):
    text = req.text.strip()
    if not text:
        return {"error": "Empty text provided"}, 400

    lower = text.lower()
    scores = {cat: 0 for cat, _ in CATEGORY_RULES}
    for cat, keywords in CATEGORY_RULES:
        for kw in keywords:
            if kw in lower:
                scores[cat] += 1 + lower.count(kw) * 0.3

    total = sum(scores.values()) or 1
    # Normalize into probabilities
    probs = {cat: round(score / total, 4) for cat, score in scores.items()}

    best_cat = max(probs, key=probs.get)
    # Clamp confidence to [0.62, 0.97] for realism
    raw_conf = max(probs.values())
    confidence = round(min(0.97, max(0.62, raw_conf + random.uniform(0.05, 0.18))), 4)

    return {
        "category": best_cat,
        "confidence": confidence,
        "category_probabilities": probs,
        "model": "TF-IDF + LogisticRegression (v0.1-dummy)",
    }
