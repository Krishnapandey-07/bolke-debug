<div align="center">
<img src="Frontend/public/bolke.svg" width="90" alt="Bolke Debug Logo"/>

BOLKE DEBUG

Think. Speak. Code.

Don’t just write the right code. Understand why it’s right.

A voice-first AI programming tutor that evaluates your reasoning before unlocking your coding environment.

<br/>

Wispr Flow × Scaler Hackathon 2026 · Inclusive Education

</div>

## 🖥️ Product Preview

<div align="center">

<a href="assets/screenshots/dashboard.png"><img src="assets/screenshots/dashboard.png" width="100%" alt="Bolke Debug dashboard with eight problems, a locked code editor and voice tutor"/></a>

<sub><b>01 · Think before you code.</b> Choose a problem and explain your approach to unlock the IDE.</sub>

</div>

<details open>
<summary><b>Explore the learning journey</b></summary>
<br/>
<table>
<tr>
<td width="50%" valign="top" align="center">
<a href="assets/screenshots/ai-tutor.png"><img src="assets/screenshots/ai-tutor.png" width="100%" alt="AI tutor identifies incorrect minimum-finding reasoning while the editor remains locked"/></a>
<br/><b>02 · Refine your reasoning</b><br/>
<sub>The tutor identifies a conceptual mistake and keeps the editor locked.</sub>
</td>
<td width="50%" valign="top" align="center">
<a href="assets/screenshots/unlocked-ide.png"><img src="assets/screenshots/unlocked-ide.png" width="100%" alt="Approved logic, unlocked Java editor and solved problem indicator"/></a>
<br/><b>03 · Unlock and implement</b><br/>
<sub>Approved logic unlocks the editor. Solved problems appear in the progress tracker.</sub>
</td>
</tr>
</table>
<sub>Click any screenshot to view it at full resolution.</sub>
</details>




⸻

🧠 Correct Code ≠ Correct Understanding

A student submits a solution. Every test case passes.

But do they actually understand the algorithm?

Traditional coding platforms rarely answer this question.

Bolke Debug changes the learning process by requiring students to explain their logic naturally, receive contextual AI feedback and demonstrate understanding before writing code.

<div align="center">

Traditional Coding	Bolke Debug
Read	Think
Code	Speak
Submit	Understand
Score	Code & Validate

</div>

⸻

🎙️ See How It Works

flowchart LR
    A["🎯 Problem"] --> B["🎙️ Speak"]
    B --> C{"🧠 AI Tutor"}
    C -->|Refine| B
    C -->|Approved| D["🔓 Unlock IDE"]
    D --> E["💻 Code"]
    E --> F["✅ Submit"]
    style C fill:#7c3aed,color:#fff,stroke:#a78bfa
    style D fill:#4c1d95,color:#fff,stroke:#8b5cf6
    style F fill:#065f46,color:#fff,stroke:#10b981

Student: Main maximum ko first element se initialize karunga, phir har element ko compare karke update karunga.

AI Tutor: बिल्कुल सही! आपका approach negative numbers के लिए भी काम करेगा क्योंकि आपने maximum को पहले element से initialize किया है।

🔓 Logic approved. Code editor unlocked.

Illustrative tutoring interaction.

⸻

✨ Features

<table>
<tr>
<td width="50%">

🎙️ Voice-First Learning

Explain algorithms naturally using Wispr Flow instead of typing lengthy explanations.

</td>
<td width="50%">

🧠 Intelligent AI Tutor

Context-aware evaluation, follow-up questions, hints and teacher-style feedback.

</td>
</tr>
<tr>
<td>

🌐 Multilingual Reasoning

Express technical concepts in English, Hindi or Hinglish.

</td>
<td>

🔐 Reasoning-Gated IDE

The editor unlocks only after the tutor approves the student’s approach.

</td>
</tr>
<tr>
<td>

💻 Integrated Code Judge

Write, run and submit Java, Python and JavaScript solutions.

</td>
<td>

⚡ AI Model Failover

Automatically attempts backup models when configured Gemini models become unavailable.

</td>
</tr>
<tr>
<td>

💾 Persistent Progress

Automatically saves code drafts, conversations and solved problems.

</td>
<td>

📴 No-Key Practice

Launch and execute code without mandatory AI credentials using limited offline evaluation.

</td>
</tr>
</table>
<div align="center">

Programming Problems	Test Cases	Languages	Setup Commands
8	80	3	1

</div>

⸻

🚀 Quick Start

All you need is Docker, Git and a browser.

git clone https://github.com/Krishnapandey-07/bolke-debug.git
cd bolke-debug
docker compose up --build

Open localhost:3000

No mandatory API keys. No manual dependency installation. No database configuration.

<details>
<summary><b>🤖 Enable full Gemini AI tutoring</b></summary>
<br/>

Create your environment file:

cp .env.example .env

Configure your available Gemini models:

GEMINI_API_KEY=your_private_api_key
GEMINI_MODEL=your_supported_model
GEMINI_FALLBACK_MODELS=comma_separated_backup_models

Restart:

docker compose up -d --force-recreate

Never commit your private environment file.

Without Gemini credentials, the application uses a limited rule-based evaluator.

</details>
<details>
<summary><b>🎙️ Configure Wispr Flow</b></summary>
<br/>

1. Install and configure Wispr Flow.
2. Select a problem in Bolke Debug.
3. Click the tutor’s microphone interface to focus the input.
4. Activate Wispr Flow using your configured shortcut.
5. Speak your algorithmic approach.
6. Submit your transcribed explanation.

Wispr Flow handles system-level dictation. Bolke Debug evaluates the resulting text.

Typed input is also supported.

</details>
<details>
<summary><b>🛠️ Useful Docker commands</b></summary>
<br/>
# Start in detached mode
docker compose up -d --build
# Check application health
curl http://localhost:3000/api/health
# View logs
docker compose logs -f
# Stop the application
docker compose down
</details>

⸻

🧩 Architecture

flowchart TB
    U["👤 Student"]
    W["🎙️ Wispr Flow"]
    F["React + Monaco Editor"]
    
    subgraph App["Application Container"]
        A["FastAPI"]
        T["AI Tutor"]
        M["Model Failover"]
        O["Offline Evaluator"]
    end
    subgraph Judge["Restricted Judge Container"]
        J["Execution Supervisor"]
        P["Python"]
        V["Java"]
        N["JavaScript"]
    end
    G["Google Gemini"]
    S["Browser Storage"]
    U --> W --> F
    F <-->|REST API| A
    A --> T
    T --> M --> G
    T --> O
    A <-->|Unix Socket| J
    J --> P
    J --> V
    J --> N
    F <--> S
    style F fill:#4c1d95,color:#fff
    style T fill:#7c3aed,color:#fff
    style J fill:#065f46,color:#fff
<div align="center">

One application port · Two isolated services · No host Docker socket

</div>
<details>
<summary><b>📁 Explore the project structure</b></summary>
<br/>
bolke-debug/
├── Frontend/
│   └── src/
│       ├── components/
│       ├── data/
│       ├── hooks/
│       └── services/
├── Backend/
│   ├── data/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── main.py
│   └── judge_main.py
├── Dockerfile
├── Dockerfile.judge
├── docker-compose.yml
└── .env.example
</details>
<details>
<summary><b>📡 API endpoints</b></summary>
<br/>

Method	Endpoint	Purpose
GET	/api/health	Application health
POST	/api/explain	Evaluate reasoning
POST	/api/judge	Run or submit code

</details>

⸻

💻 Problem Library

Problem	Concept	Test Cases
Find Maximum	Array Traversal	10
Find Minimum	Array Traversal	10
Find Target	Linear Search	10
Reverse Array	Array Manipulation	10
Find Duplicates	Duplicate Detection	10
Sort Array	Sorting	10
Move Zeroes	Array Manipulation	10
Binary Search	Searching	10

Run: 3 visible test cases.

Submit: All 10 test cases.

⸻

🛠️ Built With

<div align="center">
<img src="https://skillicons.dev/icons?i=react,vite,tailwind,js,python,java,nodejs,fastapi,docker,git,github&perline=11" alt="Technology stack"/>

React · Monaco Editor · FastAPI · Gemini · Wispr Flow · Docker

</div>

⸻

🌍 Built for Inclusive Education

Bolke Debug explores a world where students are not restricted by formal English, typing speed or traditional assessment methods.

Designed for programming beginners, computer science students, multilingual learners and educators.

Our mission: Make understanding more important than memorization.

⸻

🛡️ Reliability, Privacy & Limitations

<details>
<summary><b>🔒 How is student code executed?</b></summary>
<br/>

A dedicated judge container runs student submissions with:

* Disabled external network access
* Restricted CPU, memory and processes
* Read-only container filesystem
* Execution and output limits
* Unprivileged student processes
* No host Docker socket or Gemini credentials

This is a controlled local prototype, not a production-hardened public sandbox. Hidden tests are not tamper-proof.

</details>
<details>
<summary><b>⚡ What happens when external services fail?</b></summary>
<br/>

Dependency	Alternative or mitigation
Gemini quota exhausted	Configured model failover
No Gemini credentials	Limited rule-based evaluation
Wispr Flow unavailable	Typed explanations
Speech synthesis unavailable	Written tutor feedback

If all configured Gemini models fail, the application reports the failure rather than silently presenting a misleading AI verdict.

Code execution remains independent of Gemini.

</details>
<details>
<summary><b>💰 What does it cost?</b></summary>
<br/>

Local execution requires no paid hosting, database or execution API.

Gemini usage and Wispr Flow may incur costs depending on the selected models, usage and subscription plans.

</details>
<details>
<summary><b>⚠️ Current limitations and privacy</b></summary>
<br/>

* AI reasoning evaluation is not infallible.
* Offline evaluation has limited accuracy.
* Speech quality depends on system voices.
* Progress and conversations are stored in the browser.
* With Gemini enabled, explanations are sent to the configured AI service.
* Browser storage is not a secure assessment record.
* Production deployment requires additional security hardening.

</details>

⸻

🗺️ What’s Next?

* Voice-first learning workflow
* Multilingual AI tutoring
* Reasoning-based editor unlocking
* Three-language code execution
* Persistent student progress
* One-command Docker startup
* Adaptive learning paths
* Regional language expansion
* Educator dashboards
* Cross-device synchronization
* Production-grade execution isolation

⸻

👥 The Team

<div align="center">
<table>
<tr>
<td align="center" width="250">
<img src="https://github.com/Krishnapandey-07.png?size=120" width="90" alt="Krishna's GitHub avatar"/>

Krishna Pandey

Co-Creator

</td>
<td align="center" width="250">

Nikunj Sachdeva

Co-Creator

Bolke Debug

</td>
</tr>
</table>

Built for the Wispr Flow × Scaler Hackathon 2026

⸻

The future of coding education shouldn’t just ask:

“Does your code work?”

It should also ask:

“Do you understand why?”

<br/>
<img src="Frontend/public/bolke.svg" width="45" alt="Bolke Debug"/>

Think. Speak. Code.

</div>