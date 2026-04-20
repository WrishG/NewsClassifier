"""
/analyze  →  Extracts keywords, word count, readability metadata.

In production this uses TF-IDF scores from the trained vectorizer.
For now it implements frequency-based keyword extraction.
"""
import re
import math
from collections import Counter
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class TextRequest(BaseModel):
    text: str

STOPWORDS = {
    "the","a","an","is","in","on","at","to","of","and","or","for","with","that","this",
    "was","are","be","by","it","its","as","from","but","not","have","had","has","were",
    "been","their","they","he","she","we","you","i","his","her","our","will","would",
    "could","should","also","said","which","who","after","before","when","then","than",
    "more","some","all","into","out","about","up","them","been","its","those","these",
    "such","just","over","between","while","during","each","both","few","since","very",
}

def extract_keywords(text: str, top_n: int = 10) -> list[str]:
    words = re.findall(r'\b[a-zA-Z]{4,}\b', text.lower())
    filtered = [w for w in words if w not in STOPWORDS]
    freq = Counter(filtered)
    total = sum(freq.values()) or 1
    # Simple TF score — higher is more important
    tf_scores = {w: count / total for w, count in freq.items()}
    sorted_kw = sorted(tf_scores, key=tf_scores.get, reverse=True)
    return sorted_kw[:top_n]

def avg_sentence_length(sentences):
    if not sentences: return 0
    return round(sum(len(s.split()) for s in sentences) / len(sentences), 1)

@router.post("/analyze")
def analyze(req: TextRequest):
    text = req.text.strip()
    if not text:
        return {"error": "Empty text provided"}

    sentences = re.split(r'(?<=[.!?])\s+', text)
    words = re.findall(r'\b[a-zA-Z]+\b', text)
    all_words = text.split()

    keywords = extract_keywords(text)

    # Flesch Reading Ease approximation
    num_sentences = max(len(sentences), 1)
    num_words = max(len(words), 1)
    num_syllables = sum(
        max(1, len(re.findall(r'[aeiouAEIOU]', w))) for w in words
    )
    flesch = round(
        206.835 - 1.015 * (num_words / num_sentences) - 84.6 * (num_syllables / num_words), 1
    )
    flesch = max(0, min(100, flesch))

    if flesch >= 70:    reading_level = "Easy"
    elif flesch >= 50:  reading_level = "Standard"
    elif flesch >= 30:  reading_level = "Difficult"
    else:               reading_level = "Very Difficult"

    return {
        "keywords": keywords,
        "word_count": len(all_words),
        "char_count": len(text),
        "sentence_count": num_sentences,
        "avg_sentence_length": avg_sentence_length(sentences),
        "avg_word_length": round(sum(len(w) for w in words) / num_words, 1),
        "flesch_score": flesch,
        "reading_level": reading_level,
        "unique_words": len(set(w.lower() for w in words)),
        "lexical_diversity": round(len(set(w.lower() for w in words)) / num_words, 3),
    }
