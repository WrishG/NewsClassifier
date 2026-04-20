# 📰 News Classifier

> An end-to-end News Article Classification and Summarization system using TF-IDF, Machine Learning, and BART-based summarization — with a clean interactive frontend.

---

## 🚀 Project Overview

**News Classifier** is a full-stack NLP application that takes a raw news article as input and:

- 🏷️ **Classifies** it into one of 5 categories: *Politics, Sports, Business, Technology, Entertainment*
- 📝 **Summarizes** the article using a BART-based abstractive summarization model
- 🔍 **Extracts keywords** and metadata from the text
- 📊 **Returns a confidence score** for the predicted category

The project is designed to demonstrate an end-to-end ML pipeline — from raw text preprocessing all the way to a deployable web interface.

---

## 🗂️ Project Structure

```
NewsClassifier/
├── frontend/                  # React-based interactive UI
│   ├── public/
│   └── src/
│       ├── pages/             # Home, Input, Results, About
│       └── components/        # Shared UI components
│
├── backend/                   # FastAPI / Flask REST API
│   ├── main.py                # API entry point
│   ├── routes/
│   │   ├── predict.py         # /predict endpoint
│   │   ├── summarize.py       # /summarize endpoint
│   │   └── analyze.py         # /analyze endpoint
│   └── ml/
│       ├── preprocessor.py    # Text cleaning & tokenization
│       ├── tfidf_model.py     # TF-IDF vectorizer + classifier
│       └── summarizer.py      # BART summarization wrapper
│
├── data/
│   ├── raw/                   # Raw collected news articles
│   ├── processed/             # Cleaned & tokenized text
│   └── samples/               # Demo dataset (5–10 articles)
│
├── notebooks/
│   ├── 01_data_exploration.ipynb
│   ├── 02_preprocessing.ipynb
│   ├── 03_tfidf_classification.ipynb
│   └── 04_summarization.ipynb
│
├── models/                    # Saved trained models
│   ├── tfidf_vectorizer.pkl
│   └── classifier.pkl
│
├── requirements.txt
└── README.md
```

---

## 🧠 System Architecture

```
User Input (News Text)
        │
        ▼
┌─────────────────────┐
│   Text Preprocessing │  → Lowercasing, stopword removal, punctuation cleanup
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│  TF-IDF Vectorizer  │  → Converts text to numerical feature vectors
└────────┬────────────┘
         │
         ▼
┌─────────────────────┐
│ Classifier (ML Model)│  → Logistic Regression / Naive Bayes / SVM
└────────┬────────────┘
         │
         ├──── Category Output (Politics / Sports / Business / Tech / Entertainment)
         │
         ▼
┌─────────────────────┐
│   BART Summarizer   │  → Abstractive summary of input article
└────────┬────────────┘
         │
         ▼
   Result Page (Frontend)
   - Predicted Category
   - Confidence Score
   - Summary
   - Extracted Keywords
```

---

## 🛠️ Tech Stack

| Layer         | Technology                              |
|---------------|-----------------------------------------|
| Frontend      | React.js, HTML/CSS, JavaScript          |
| Backend API   | Python, FastAPI (or Flask)              |
| ML / NLP      | scikit-learn, NLTK, TF-IDF              |
| Summarization | Hugging Face Transformers (BART)        |
| Data          | BBC News Dataset / Custom scraped data  |
| Deployment    | (Planned) Render / Railway / HuggingFace Spaces |

---

## 📂 Dataset

The project uses a curated news dataset with articles across 5 categories:

| Category      | # Articles (planned) |
|---------------|----------------------|
| Politics      | ~500                 |
| Sports        | ~500                 |
| Business      | ~500                 |
| Technology    | ~500                 |
| Entertainment | ~500                 |

**Preprocessing steps applied:**
1. Lowercasing
2. Punctuation & special character removal
3. Stopword removal (NLTK)
4. Tokenization
5. TF-IDF vectorization

---

## 🔌 API Endpoints

| Endpoint     | Method | Description                                |
|--------------|--------|--------------------------------------------|
| `/predict`   | POST   | Returns predicted category + confidence    |
| `/summarize` | POST   | Returns BART-generated article summary     |
| `/analyze`   | POST   | Returns keywords, word count, metadata     |

### Sample Request

```json
POST /predict
{
  "text": "The government announced new economic reforms today to boost GDP growth..."
}
```

### Sample Response

```json
{
  "category": "Politics",
  "confidence": 0.91,
  "keywords": ["government", "economic", "reforms", "GDP"],
  "summary": "The government unveiled new economic reforms aimed at boosting GDP growth."
}
```

---

## 🖥️ Frontend Pages

| Page        | Description                                       |
|-------------|---------------------------------------------------|
| 🏠 Home     | Dashboard overview of the project                 |
| 📝 Input    | Text input form to submit a news article          |
| 📊 Results  | Shows category, summary, confidence, keywords     |
| 📖 About    | Literature survey and methodology                 |

---

## ⚙️ Getting Started

### Prerequisites

- Python 3.9+
- Node.js 18+
- pip & npm

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📅 Development Roadmap

- [x] Project planning & architecture design
- [x] README and repository setup
- [ ] Frontend UI (Home, Input, Results, About pages)
- [ ] Dummy backend API (hardcoded responses)
- [ ] Dataset collection and preprocessing
- [ ] TF-IDF vectorizer + classifier training
- [ ] Model evaluation and optimization
- [ ] BART summarization integration
- [ ] Full end-to-end integration
- [ ] Deployment

---

## 📚 Literature Survey

Key references and techniques used in this project:

- **TF-IDF (Term Frequency–Inverse Document Frequency)**: A classical but powerful NLP technique for converting text into feature vectors based on term importance.
- **Multinomial Naive Bayes / Logistic Regression / SVM**: Supervised classifiers commonly used for text categorization.
- **BART (Bidirectional and Auto-Regressive Transformers)**: A Transformer model by Facebook AI, fine-tuned for abstractive summarization on the CNN/DailyMail dataset.
- **BBC News Dataset**: A widely used benchmark dataset for news classification research.

---

## 👤 Author

**Wrish G**
- GitHub: [@WrishG](https://github.com/WrishG)

---

## 📄 License

This project is licensed under the MIT License.
