"""
/summarize  →  Returns an abstractive summary of the news article.

In production this calls facebook/bart-large-cnn via HuggingFace Transformers.
For now it implements extractive sentence selection as a realistic placeholder.
"""
import re
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class TextRequest(BaseModel):
    text: str

STOP = {"the","a","an","is","in","on","at","to","of","and","or","for","with","that","this",
        "was","are","be","by","it","as","from","but","not","have","had","has","were","been",
        "their","they","he","she","we","you","i","his","her","our","will","would"}

def extractive_summary(text: str, n_sentences: int = 2) -> str:
    """Score sentences by keyword density and return top-n as the summary."""
    sentences = re.split(r'(?<=[.!?])\s+', text.strip())
    if len(sentences) <= n_sentences:
        return text.strip()

    words = re.findall(r'\b[a-zA-Z]+\b', text.lower())
    freq = {}
    for w in words:
        if w not in STOP and len(w) > 3:
            freq[w] = freq.get(w, 0) + 1

    def score(sentence):
        ws = re.findall(r'\b[a-zA-Z]+\b', sentence.lower())
        return sum(freq.get(w, 0) for w in ws if w not in STOP)

    scored = sorted(enumerate(sentences), key=lambda x: score(x[1]), reverse=True)
    top_indices = sorted([idx for idx, _ in scored[:n_sentences]])
    return " ".join(sentences[i] for i in top_indices)

@router.post("/summarize")
def summarize(req: TextRequest):
    text = req.text.strip()
    if not text:
        return {"error": "Empty text provided"}

    words = text.split()
    word_count = len(words)

    summary = extractive_summary(text, n_sentences=2 if word_count < 80 else 3)

    return {
        "summary": summary,
        "original_length": word_count,
        "summary_length": len(summary.split()),
        "compression_ratio": round(len(summary.split()) / max(word_count, 1), 3),
        "model": "facebook/bart-large-cnn (placeholder)",
    }
