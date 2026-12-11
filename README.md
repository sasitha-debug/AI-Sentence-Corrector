# AI-Assisted Sentence Corrector (SentenceAI)

An AI-powered web application that corrects grammar, spelling and punctuation mistakes and improves sentence clarity using Large Language Models (LLMs) through the OpenRouter API.

🔗 **Live Demo:** https://sentenceai.onrender.com

> ⚠️ Hosted on Render's free tier. The first load may take 30–60 seconds while the server wakes up.

<img width="1332" height="634" alt="Screenshot 2026-12-11 181448" src="https://github.com/user-attachments/assets/23774b05-09c7-4794-bd01-9e265d4b6247" />

---

## ✨ Features

- Corrects grammar, spelling and punctuation mistakes in English sentences
- Improves sentence clarity and readability
- Preserves the original meaning of the sentence
- Displays the original and corrected sentences
- Copy and Clear buttons for quick use
- Live character counter (up to 3,000 characters)
- Clean, responsive interface for mobile and desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| AI Integration | OpenRouter API (free LLM) |
| Tools | VS Code, Git, GitHub |
| Deployment | Render |

---

## ⚙️ How It Works

1. The user enters a sentence on the website.
2. The frontend sends the sentence to the backend using `fetch()`.
3. The Express server receives it at the `/api/correct` endpoint.
4. The backend sends the sentence, along with a structured prompt, to an AI model through the OpenRouter API.
5. The AI model returns the corrected sentence.
6. The backend sends the result back to the frontend.
7. The corrected sentence is displayed to the user.

```
User → Frontend (HTML/CSS/JS) → Express Backend → OpenRouter API → AI Model
                                                                      ↓
User ← Corrected sentence displayed ← Backend returns result ←────────┘
```

---

## 🧠 Prompt Design

- The prompt instructs the model to fix grammar, spelling and punctuation errors
- It tells the model to keep the original meaning of the sentence unchanged
- It asks the model to return only the corrected output, so responses stay clean and consistent

---

## 📁 Project Structure

```
AI-Sentence-Corrector/
├── backend/
│   └── server.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Installation and Setup

**1. Clone the repository**
```bash
git clone https://github.com/sasitha-debug/AI-Sentence-Corrector.git
cd AI-Sentence-Corrector
```

**2. Install dependencies**
```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root folder:
```
OPENROUTER_API_KEY=your_openrouter_api_key
```
Get a free API key from https://openrouter.ai/keys

**4. Run the application**
```bash
npm start
```

Open your browser and visit http://localhost:3000

---

## 🔒 Security

- The API key is stored in a `.env` file on the backend
- The key is never exposed in frontend code
- The `.env` file is listed in `.gitignore` and is not uploaded to GitHub

---

## 🌐 Deployment

The application is deployed on **Render**: https://sentenceai.onrender.com

---

## 🔮 Future Enhancements

- Explanation of each correction
- Multilingual support (including Tamil)
- Tone options (formal, casual)
- Correction history

---

## 👩‍💻 Author

**Sasitha C**
B.Sc Information Technology, Vellalar College for Women, Erode

- GitHub: [sasitha-debug](https://github.com/sasitha-debug)
- LinkedIn: [sasitha-c](https://linkedin.com/in/sasitha-c)
