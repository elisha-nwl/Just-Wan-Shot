# justwanshot

An interactive, beginner-friendly Trojan defense learning lab and simulation built with HTML, CSS, and JavaScript. Designed to help users recognize phishing lures, risky file extensions, over-broad app permissions, and suspicious links through perceivable signals rather than technical jargon—with **zero real malware**.

## Project Structure

```text
justwanshot/
├── understand.html   # Layer 1: Understand (4-stage Trojan lifecycle & safe teardown logs)
├── prevent.html      # Layer 2: Prevent (If/Then decision tree, 5+3 checklist & 3-min checkup)
├── verify.html       # Layer 3: Verify (6-question intuition quiz & Safety Ambassador card)
├── sandbox.html      # Interactive sandbox / simulation environment
├── javascript.js     # Core interactive logic, simulations, quizzes, and helpers
├── style.css         # Stylesheets, theme variables, and layout rules
├── chatbot.js        # Floating AI Safety Assistant widget
└── little pony.jpg   # Background image asset
```

## Key Features

* **Layer 1 — Understand (`understand.html`):** Walk through the 4-stage Trojan lifecycle (Delivery, Installation, Persistence, and Exfiltration/C2), everyday analogies, and safe behavior teardown logs comparing risky reactions against safe intuition.
* **Layer 2 — Prevent (`prevent.html`):** Practice calm decision-making with an interactive branching *"If… Then…"* tree, track habits using the 5+3 minimal action checklist, and run a 3-minute monthly device checkup timer.
* **Layer 3 — Verify (`verify.html`):** Test signal-spotting instincts with a 6-question scenario quiz and personalize a shareable Safety Ambassador reminder card.
* **Sandbox Environment (`sandbox.html`):** Explore simulated security scenarios safely in the browser.
* **AI Safety Assistant (`chatbot.js`):** Floating assistant widget to help answer questions about links, file extensions, and permissions.

## Getting Started

1. Extract or clone the `justwanshot` folder so all HTML, CSS, JS, and image files stay together in the same directory.
2. Open `understand.html` (or `prevent.html`, `verify.html`, or `sandbox.html`) in a modern web browser, or serve the folder using a local development server (such as VS Code Live Server).
3. *(Optional)* If configuring an API key inside `chatbot.js` for live AI responses, keep secret keys out of public commits and use a backend proxy or environment configuration when deploying publicly.

## Safety Notice

This project is strictly educational and simulated. It contains no real malware, exploits, or harmful payloads.
