
# 📘 Prompt Refiner: User Manual

## Welcome to the Future of Prompting
Welcome to **Prompt Refiner**, your personal AI consultant for communicating with Large Language Models. 

In alignment with our mission to democratize prompt engineering, this tool bridges the gap between your *intent* and the *result*. You don't need to be an expert to get expert-level results from AI; you just need to know what you want, and we help you ask for it correctly.

---

## 🚀 Getting Started

The interface is designed for speed and clarity, featuring a **Split-View Dashboard**:
*   **Left Panel (Raw Input):** This is your workspace for rough ideas.
*   **Right Panel (Enhanced Output):** This is where the polished, engineered prompt appears.

---

## 🎛️ Choosing Your Mode
Context is everything. To ensure the "Deep Reasoning" engine understands your goal, select the appropriate mode before you begin:

| Mode | Icon | Best Used For |
| :--- | :---: | :--- |
| **General Clarity** | 💬 | Everyday tasks, emails, summaries, or general questions where you need less ambiguity. |
| **Coding Expert** | 🧑‍💻 | Software development tasks. Adds constraints like "Clean Code", language specifics, and error handling. |
| **Creative Writing** | 🖊️ | Storytelling, marketing copy, or poetry. Focuses on tone, voice, and descriptive imagery. |
| **Structured Output** | 📄 | Data extraction or formatting. Forces the AI to reply in JSON, CSV, Markdown tables, or specific schemas. |

---

## ⏳ Knowledge & Time Control
You can also specify the **Temporal Context** or **Knowledge Source** for the prompt. This tells the AI *when* to look for information.

| Scope | Icon | Effect on Enhanced Prompt |
| :--- | :---: | :--- |
| **Standard** | 🗄️ | Default behavior. Uses the model's internal training data. |
| **Historical** | 📜 | Adds instructions to verify dates, cite historical sources, and maintain period accuracy (Pre-2023). |
| **Live/Current** | 🌐 | **Critical for News.** Adds explicit instructions for the model to use **Google Search** or **Grounding** to find the latest data (e.g., stock prices, elections). |
| **Future** | 🚀 | Instructs the model to enter **Speculative Mode**, extrapolating trends and forecasting scenarios. |

---

## 🛡️ State-of-the-Art Awareness
One specific frustration many users face is when AI assistants try to "correct" newer model names to older, known versions (like "Gemini 1.5") or assume a lower baseline of capability.

**Prompt Refiner has a sophisticated handling for this:**

### 1. Model Preservation (Explicit)
If you type "Write code for Gemini 3 Pro", the Refiner is explicitly instructed to **preserve** that version number. It assumes you have access to bleeding-edge tools.

### 2. Best-in-Class Default (Implicit)
**What if I don't mention a model?**
If you don't specify a model, Prompt Refiner **automatically assumes** you want to use the latest, most powerful technology available (e.g., Gemini 2.5, Gemini 3). It will structure the prompt to demand high-level reasoning and complex output, ensuring you aren't getting "legacy" results by default.

---

## 🧠 The Enhancement Process

1.  **Enter Your Raw Idea**: Type your request into the left input box. It can be vague! 
    *   *Example:* "Make a react list component."
2.  **Click "Enhance Prompt"**: 
    *   This triggers **Gemini 3 Pro** with **Thinking Mode**. 
    *   Unlike standard tools, the system deduces your underlying intent, consults best practices, and structures a comprehensive prompt.
3.  **Watch the Magic**: 
    *   You will see a cycling indicator (e.g., "Consulting with Gemini...", "Optimizing structure...") while the model "thinks" (allocating up to 32k tokens for reasoning).

---

## 📤 Using the Result

Once the enhancement is complete, the Right Panel will display the result in a clean, Markdown-formatted view.

### 📋 Copy to Clipboard
Click the **Copy Icon** to instantly copy the enhanced prompt. You can now paste this directly into ChatGPT, Claude, Gemini, or your IDE.

### 👍 Feedback Loop
Help us improve!
*   **Thumbs Up:** The enhancement captured your intent perfectly.
*   **Thumbs Down:** The result missed the mark. 
*   *Note: Your feedback helps fine-tune our system instructions for future updates.*

---

## 💡 Pro Tips for Best Results

While Prompt Refiner handles the heavy lifting, a little detail goes a long way.

*   **Don't just say:** "Fix this code."
*   **Do say:** "Fix this python code, it's too slow and needs type hinting." (Select **Coding Expert** mode).

*   **Don't just say:** "Write a story."
*   **Do say:** "Write a story about a space pirate in a noir style." (Select **Creative Writing** mode).

---

## ❓ Troubleshooting

**"The loading is taking a while..."**
This is a feature, not a bug! We use a high `thinkingBudget` to ensure the AI considers all angles of your request. Good engineering takes a few extra seconds.

**"The output is too long."**
The tool prioritizes **robustness**. If you prefer a shorter prompt, add "Keep it concise" to your raw input.

---

*Powered by Gemini 3 Pro • Built for Precision*