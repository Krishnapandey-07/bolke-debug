cat > README.md <<'EOF'
# 🎙️ Bolke Debug

### Think. Speak. Code.

A voice-first programming education platform that helps
students understand algorithms before writing code.

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?logo=fastapi)
![Gemini](https://img.shields.io/badge/Gemini-AI_Tutor-4285F4?logo=google)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker)
![Wispr Flow](https://img.shields.io/badge/Wispr_Flow-Voice_First-8B5CF6)

## The Problem

Students often memorize programming solutions without
understanding the underlying logic.

Traditional coding platforms evaluate whether the final
code passes test cases, but rarely evaluate whether the
student understands why the algorithm works.

Language barriers can make explaining technical concepts
even more difficult.

## Our Solution

Bolke Debug introduces a reasoning-first learning experience.

Instead of immediately opening a code editor, students
explain their approach in their own words using voice input.

An AI tutor evaluates their reasoning, identifies gaps,
provides contextual feedback and unlocks the coding
environment when the explanation is approved.

Students can then implement their solution and validate it
against programming test cases.

## How It Works

1. Select a programming problem.
2. Explain your approach using Wispr Flow.
3. Receive contextual AI feedback.
4. Address mistakes and answer follow-up questions.
5. Unlock the coding environment.
6. Implement your solution.
7. Run visible test cases.
8. Submit against the complete test suite.
9. Track your learning progress.

## Features

- Voice-first programming education using Wispr Flow.
- English, Hindi and Hinglish AI conversations.
- Teacher-style contextual feedback.
- Multi-turn conversational memory.
- Logic-based code editor unlocking.
- Intelligent hints and follow-up questions.
- Automatic Gemini model failover.
- Monaco code editor.
- Java, Python and JavaScript support.
- Eight curated algorithmic problems.
- 80 programming test cases.
- Visible and hidden test-case evaluation.
- Automatic code draft saving.
- Persistent learning progress.
- Persistent tutor conversations.
- Docker-based installation.
- Limited offline practice without API credentials.

## Quick Start

### Prerequisites

- Docker Desktop or Docker Engine with Docker Compose.
- A modern web browser.
- Wispr Flow installed and configured for voice dictation.

### Installation

Clone the repository:

```bash
git clone https://github.com/Krishnapandey-07/bolke-debug.git
cd bolke-debug
```

Start the application:

```bash
docker compose up --build
```

Open:

http://localhost:3000

No API key or environment file is required to launch
the application and use its limited offline practice mode.

To stop the application:

```bash
docker compose down
```

## Voice Input with Wispr Flow

1. Install and configure Wispr Flow.
2. Open Bolke Debug.
3. Select a programming problem.
4. Click the tutor's microphone interface to focus
   the explanation input.
5. Activate Wispr Flow using your configured shortcut.
6. Explain your algorithm naturally.
7. Submit the transcribed explanation.

Wispr Flow operates as system-level dictation software.
Bolke Debug accepts its transcribed text rather than
directly controlling the microphone or Wispr Flow service.

## Optional Gemini AI Configuration

The application can launch without Gemini credentials.

For full semantic AI evaluation and contextual tutoring,
configure a supported Gemini API model.

Copy the example environment file:

```bash
cp .env.example .env
```

Configure the following variables:

```env
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=your_supported_model
GEMINI_FALLBACK_MODELS=comma_separated_backup_models
```

Restart the application:

```bash
docker compose up -d --build --force-recreate
```

API keys remain server-side and are not included
in the frontend bundle.

Available models, quotas and pricing depend on the
Google API project and its configuration.

## Architecture

```mermaid
flowchart TD
    A[Student] --> B[Wispr Flow Dictation]
    B --> C[React Frontend]
    C --> D[FastAPI Backend]
    D --> E[Gemini AI Tutor]
    E --> F[Reasoning Evaluation]
    F --> C
    C --> G[Unlocked Monaco Editor]
    G --> D
    D --> H[Private Unix Socket]
    H --> I[Isolated Judge Container]
    I --> J[Java]
    I --> K[Python]
    I --> L[JavaScript]
    I --> D
    C --> M[Local Browser Storage]
```

The application exposes a single local HTTP port.

The execution service communicates with the application
through a private Unix socket and has no external
network access.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | Tailwind CSS |
| Icons | Lucide React |
| Animations | Framer Motion |
| Code Editor | Monaco Editor |
| Backend | FastAPI, Python |
| AI Evaluation | Google Gemini |
| Voice Input | Wispr Flow |
| Voice Output | Browser Speech Synthesis |
| Code Execution | Python, Java, Node.js |
| Persistence | Browser localStorage |
| Packaging | Docker Compose |

## Available Programming Problems

| Problem | Topic |
|---|---|
| Find Maximum | Array Traversal |
| Find Minimum | Array Traversal |
| Find Target | Linear Search |
| Reverse Array | Arrays |
| Find Duplicates | Arrays |
| Sort Array | Sorting |
| Move Zeroes | Array Manipulation |
| Binary Search | Searching |

## Project Structure

```text
bolke-debug/
├── Frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
├── Backend/
│   ├── data/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── main.py
│   ├── judge_main.py
│   └── requirements.txt
├── Dockerfile
├── Dockerfile.judge
├── docker-compose.yml
├── .env.example
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Application health |
| POST | /api/explain | Evaluate student reasoning |
| POST | /api/judge | Run or submit code |

## Execution and Security

The packaged execution environment includes:

- A separate judge container.
- Disabled external network access.
- Read-only container filesystem.
- Restricted CPU, memory and process usage.
- Execution time limits.
- Output size limits.
- Unprivileged student processes.
- No host Docker socket access.
- No Gemini credentials inside the judge container.
- Localhost-only application exposure.

This is a controlled hackathon prototype, not a
production-hardened sandbox for arbitrary public submissions.

## Offline Mode

When Gemini credentials are unavailable, the application
supports limited rule-based reasoning evaluation.

The offline evaluator is not equivalent to semantic AI
evaluation and may misunderstand valid explanations.

Code execution remains independent of the Gemini API.

## Known Limitations

- Gemini responses depend on external service availability
  and API quotas.
- Automatic model failover cannot guarantee unlimited usage.
- Offline reasoning evaluation has limited accuracy.
- Browser speech quality depends on installed system voices.
- Wispr Flow requires separate installation and configuration.
- Progress is stored locally and does not sync across devices.
- Local progress is not a secure assessment record.
- Hidden tests are not tamper-proof against adversarial code.
- The execution service requires further security hardening
  before unrestricted public deployment.

## Future Roadmap

- Adaptive learning paths.
- Additional programming problems.
- Algorithm visualization.
- Personalized learning analytics.
- Educator dashboards.
- Account-based progress synchronization.
- Expanded multilingual support.
- Production-grade code execution isolation.

## Hackathon

Built for the Wispr Flow × Scaler Hackathon.

Theme: Inclusive Education

Bolke Debug aims to make programming education more
accessible by allowing students to express technical
reasoning naturally, without being restricted to
formal English or immediate code implementation.

## Team

- Nikunj Sachdeva
- Krishna Pandey

## Vision

Programming education should measure understanding,
not just the ability to produce a correct output.

**Think. Speak. Code.**

EOF
