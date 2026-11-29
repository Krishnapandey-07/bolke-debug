<div align="center">

🎙️ BOLKE DEBUG

Think. Speak. Code.

What if coding platforms evaluated your thinking before evaluating your code?

A voice-first AI programming tutor that transforms how students learn, understand and implement algorithms.

<br/>

Built for the Wispr Flow × Scaler Hackathon 2026

Inclusive Education · Artificial Intelligence · Voice-First Learning

Getting Started • Features • Architecture • Roadmap

</div>

⸻

💭 The Question That Started Everything

A student submits a solution.

All test cases pass.

But does the student actually understand the algorithm?

Most programming platforms cannot answer that question.

They evaluate what students write, not what students understand.

With AI-generated solutions, memorized algorithms and increasingly accessible coding assistants, producing correct code does not necessarily demonstrate genuine understanding.

Bolke Debug introduces a different approach.

Before you write the code, explain the logic.

⸻

🎯 The Problem

Traditional programming education has three fundamental gaps.

Problem	Consequence
Memorization over understanding	Students reproduce solutions without understanding them.
Output-based evaluation	Correct answers can hide incorrect reasoning.
Language barriers	Students struggle to communicate technical concepts in unfamiliar languages.

Students can often explain their thoughts more naturally through speech than through formal written responses.

Yet most coding platforms are designed primarily around typing, submitting and scoring.

Understanding deserves to be evaluated, too.

⸻

💡 Our Solution

Bolke Debug is a voice-first programming education platform that combines conversational AI tutoring with interactive coding assessments.

Instead of immediately providing access to a code editor, Bolke Debug asks students to verbally explain their intended solution.

The AI tutor:

* Evaluates the student’s algorithmic reasoning.
* Identifies conceptual mistakes.
* Understands contextual explanations.
* Asks meaningful follow-up questions.
* Provides teacher-style feedback.
* Approves valid approaches.
* Unlocks the coding environment.

Students then implement their solution and validate it against programming test cases.

The result is a learning experience that encourages both conceptual understanding and practical implementation.

⸻

🔄 The Learning Experience

flowchart TD
    A["🎯 Choose a problem"] --> B["🎙️ Explain your logic"]
    B --> C["🧠 AI evaluates reasoning"]
    C --> D{"Logic understood?"}
    D -->|Not yet| E["💡 Feedback and follow-up"]
    E --> B
    D -->|Approved| F["🔓 Unlock code editor"]
    F --> G["💻 Implement solution"]
    G --> H["🧪 Run test cases"]
    H --> I["📤 Submit solution"]
    I --> J{"All tests passed?"}
    J -->|No| G
    J -->|Yes| K["✅ Problem solved"]

A different way to learn

Traditional platform:
Problem → Code → Test → Score
Bolke Debug:
Problem → Think → Speak → Understand → Code → Test → Improve

⸻

✨ Features

🎙️ Voice-First Interaction

Express algorithmic thinking naturally using Wispr Flow.

Students can focus on their reasoning instead of worrying about typing speed, spelling or formal sentence construction.

🧠 Context-Aware AI Tutor

Powered by Google Gemini, the tutor evaluates the meaning of an explanation rather than relying exclusively on predefined keywords.

It provides conversational feedback, identifies reasoning gaps and encourages students to correct misconceptions.

🌐 Multilingual Learning

Explain programming concepts in:

* English
* Hindi
* Hinglish

Students can communicate technical reasoning in the language they are most comfortable using.

🔐 Reasoning-Based IDE Unlocking

The coding environment remains locked until the student’s explanation is approved by the tutor.

Understanding becomes part of the learning workflow rather than an optional activity.

💬 Conversational Memory

The tutor remembers previous messages within a problem’s conversation, allowing students to refine their answers without repeatedly explaining the entire approach.

🔊 Teacher-Style Voice Feedback

Browser-based speech synthesis allows students to listen to AI-generated explanations, creating a more conversational tutoring experience.

💻 Integrated Coding Environment

Powered by Monaco Editor, the same editor technology used by Visual Studio Code.

Supports syntax highlighting and coding in three programming languages.

Language	Supported
Java	✅
Python	✅
JavaScript	✅

🧪 Automated Code Evaluation

Eight programming problems, each with ten test cases.

Evaluation	Test cases
Run Code	3 visible cases
Submit Code	10 total cases
Complete problem library	80 cases

The judge distinguishes between accepted solutions, incorrect outputs and execution failures.

⚡ Automatic AI Model Failover

When a configured Gemini model becomes unavailable or reaches its quota, Bolke Debug attempts alternative configured models.

This reduces dependence on a single model and improves resilience to temporary API failures.

💾 Persistent Learning Progress

Bolke Debug automatically preserves:

* Unlocked problems
* Solved problems
* Language-specific code drafts
* Tutor conversations
* Selected problems
* Learning progress

Progress is stored locally in the student’s browser without requiring an account or database.

📴 Limited Offline Practice

Bolke Debug can start and execute programming submissions without Gemini credentials.

A limited rule-based evaluator provides basic reasoning practice when AI configuration is absent.

⸻

🏆 Why Bolke Debug?

Capability	Typical coding judge	General AI chatbot	Bolke Debug
Code execution	✅	Varies	✅
Automated test cases	✅	Varies	✅
Conversational tutoring	Varies	✅	✅
Natural voice input	Varies	Varies	✅
Multilingual reasoning	Varies	✅	✅
Reasoning-gated coding	Rare	❌	✅
Integrated learning progression	Varies	Varies	✅
No-key application startup	Varies	Varies	✅

Bolke Debug brings tutoring, reasoning evaluation and programming practice into a single structured learning workflow.

⸻

🏗️ System Architecture

flowchart TB
    Student["👤 Student"]
    subgraph Interaction["Voice and Interaction Layer"]
        Wispr["🎙️ Wispr Flow"]
        Speech["🔊 Browser Speech Synthesis"]
    end
    subgraph Frontend["React Frontend"]
        Problems["Problem Library"]
        Tutor["Conversational Tutor"]
        Gate["Reasoning Gate"]
        Editor["Monaco Editor"]
        Progress["Progress Tracker"]
        Storage["Browser localStorage"]
    end
    subgraph Application["Application Container"]
        API["FastAPI"]
        Evaluator["Reasoning Evaluator"]
        Failover["Model Failover"]
        Offline["Offline Evaluator"]
        Router["Judge Router"]
    end
    subgraph AI["External AI Service"]
        Gemini["Google Gemini"]
    end
    subgraph Judge["Restricted Judge Container"]
        Runner["Execution Supervisor"]
        Java["Java"]
        Python["Python"]
        JS["JavaScript"]
        Tests["Test Case Evaluation"]
    end
    Student --> Wispr
    Wispr --> Tutor
    Tutor --> API
    API --> Evaluator
    Evaluator --> Failover
    Failover --> Gemini
    Evaluator --> Offline
    Evaluator --> Tutor
    Tutor --> Speech
    Tutor --> Gate
    Gate --> Editor
    Problems --> Editor
    Editor --> API
    API --> Router
    Router -->|"Private Unix Socket"| Runner
    Runner --> Java
    Runner --> Python
    Runner --> JS
    Java --> Tests
    Python --> Tests
    JS --> Tests
    Tests --> API
    API --> Progress
    Progress --> Storage
    Editor --> Storage
    Tutor --> Storage

Architectural principles

Modularity: Independent frontend components, backend services and execution responsibilities.

Resilience: Configurable Gemini model failover and bounded execution.

Accessibility: Natural language input and multilingual conversational tutoring.

Reproducibility: Docker-based setup with one-command startup.

Isolation: Separate application and execution containers without exposing the host Docker socket.

⸻

🛠️ Technology Stack

<div align="center">

Layer	Technologies
Frontend	React · Vite
UI and Styling	Tailwind CSS · Lucide React
Animations	Framer Motion
Code Editor	Monaco Editor
Backend	Python · FastAPI · Uvicorn
AI	Google Gemini
Voice Input	Wispr Flow
Voice Output	Web Speech API
HTTP Communication	HTTPX
Execution	Java · Python · Node.js
Persistence	Browser localStorage
Infrastructure	Docker · Docker Compose
Inter-service Communication	Unix Domain Socket

</div>

⸻

🚀 Getting Started

Prerequisites

* Git
* Docker Desktop or Docker Engine with Docker Compose
* A modern web browser

Wispr Flow is required for the intended voice dictation experience. The application can also accept typed explanations.

1. Clone the repository

git clone https://github.com/Krishnapandey-07/bolke-debug.git
cd bolke-debug

2. Start the application

docker compose up --build

3. Open Bolke Debug

Navigate to:

http://localhost:3000

That’s it.

No manual npm installation.

No manual Python installation.

No mandatory API key.

No mandatory environment file.

Docker automatically builds the frontend, installs backend dependencies and starts the application and execution services.

Stop the application

docker compose down

Run in detached mode

docker compose up -d --build

View application logs

docker compose logs -f

⸻

🤖 Enable the Full AI Experience

Gemini configuration is optional.

Without credentials, Bolke Debug launches in limited offline practice mode.

To enable semantic reasoning evaluation and conversational AI tutoring:

1. Create an environment file

cp .env.example .env

2. Configure Gemini

GEMINI_API_KEY=your_private_api_key
GEMINI_MODEL=your_supported_model
GEMINI_FALLBACK_MODELS=comma_separated_backup_models

Use models available to your Google AI Studio project.

3. Restart the application

docker compose up -d --build --force-recreate

4. Verify the backend

curl http://localhost:3000/api/health

API credentials are passed to the application container at runtime and are not embedded in the frontend bundle.

Never commit your .env file or share your API key publicly.

⸻

🎙️ Using Wispr Flow

Bolke Debug is designed around natural voice-based explanations.

1. Install and configure Wispr Flow.
2. Open Bolke Debug.
3. Select a programming problem.
4. Click the tutor’s microphone interface to focus the explanation field.
5. Activate Wispr Flow using your configured shortcut.
6. Explain your algorithm naturally.
7. Submit the transcribed explanation.
8. Listen to or read the AI tutor’s feedback.
9. Refine your reasoning until the editor unlocks.

Wispr Flow handles system-level speech-to-text. Bolke Debug receives the transcribed explanation through its input interface.

Example explanation

Problem: Find Maximum Element in an Array

Student:

Main maximum variable ko array ke first element se initialize karunga. Phir loop se har element ko compare karunga. Agar koi element maximum se bada hai, toh maximum update karunga. Finally maximum return karunga.

Illustrative tutor response:

बिल्कुल सही! आपने maximum को पहले element से initialize किया है, इसलिए आपका approach negative numbers के लिए भी सही काम करेगा। अब आप अपना solution implement कर सकते हैं।

Logic Approved ✓
Code Editor Unlocked 🔓

The student can now implement the algorithm in their preferred programming language.

⸻

📚 Problem Library

#	Problem	Core Concept
01	Find Maximum	Array Traversal
02	Find Minimum	Array Traversal
03	Find Target	Linear Search
04	Reverse Array	Array Manipulation
05	Find Duplicates	Duplicate Detection
06	Sort Array	Sorting
07	Move Zeroes	In-place Array Manipulation
08	Binary Search	Searching

Each problem follows a structured learning cycle:

Understand → Explain → Receive Feedback → Implement → Validate

⸻

📁 Project Structure

bolke-debug/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── Backend/
│   ├── data/
│   ├── models/
│   ├── routes/
│   ├── services/
│   │   ├── evaluator.py
│   │   ├── fallback.py
│   │   ├── executor.py
│   │   └── packaged_runner.py
│   │
│   ├── main.py
│   ├── judge_main.py
│   └── requirements.txt
│
├── Dockerfile
├── Dockerfile.judge
├── docker-compose.yml
├── .dockerignore
├── .gitignore
├── .env.example
└── README.md

⸻

🔌 API Reference

Application Health

GET /api/health

Returns application health and configured evaluation information.

Reasoning Evaluation

POST /api/explain

Example request:

{
  "problem_id": "max",
  "transcript": "Initialize maximum with the first element and compare it with every element.",
  "history": []
}

Evaluates the student’s explanation and returns feedback and approval information.

Code Evaluation

POST /api/judge

Example request:

{
  "problem_id": "max",
  "language": "python",
  "code": "class Solution:\n    def findMax(self, arr):\n        return max(arr)",
  "action": "submit"
}

Executes a submission against the appropriate test suite and returns execution results.

⸻

🛡️ Execution Architecture and Security

Student submissions execute within a dedicated judge container.

The execution environment includes:

Protection	Implementation
External network access	Disabled for judge
Host Docker socket	Not exposed
Student process permissions	Unprivileged user
Container filesystem	Read-only
Temporary storage	Size restricted
CPU usage	Restricted
Memory usage	Restricted
Process creation	Restricted
Execution duration	Time limited
Program output	Size limited
AI credentials	Not provided to judge
Application exposure	Localhost only

These controls reduce the risks associated with executing student-written programs.

However, Bolke Debug is currently a controlled hackathon prototype. Its execution environment is not a production-hardened sandbox and should not be exposed to unrestricted public submissions without additional isolation and security review.

⸻

⚙️ External Dependencies

Dependency	Purpose	Availability considerations
Google Gemini	Semantic reasoning evaluation	API quotas, pricing and service availability
Wispr Flow	Voice transcription	Separate installation and service availability
Browser Speech Synthesis	Spoken tutor feedback	Browser and operating-system voice support
Docker	Reproducible runtime	Required for packaged execution

When Gemini is unavailable

* Configured backup models are attempted.
* Model cooldowns reduce repeated failed requests.
* API failures are communicated to the student.
* The code judge remains independent of the AI service.

When no Gemini credentials are configured, limited rule-based reasoning evaluation is available.

This offline evaluator is not equivalent to full semantic AI tutoring and may misclassify valid explanations.

When Wispr Flow is unavailable

Students can type their explanations directly into the tutor interface.

Operating costs

The local application does not require a hosted database or paid execution API.

Full AI functionality may incur Gemini API costs depending on model selection, usage and project billing configuration. Wispr Flow availability and pricing depend on the user’s plan.

⸻

🎓 Who Is It For?

Programming Beginners

Build conceptual understanding before developing a habit of copying solutions.

Computer Science Students

Practise explaining algorithmic approaches while preparing for technical assessments.

Students Facing Language Barriers

Communicate programming concepts using familiar languages and natural speech.

Educators

Explore reasoning-first assessment methods that complement conventional test-case-based evaluation.

Interview Preparation

Develop the habit of communicating a solution before implementing it.

⸻

♿ Inclusive Education

Programming is a global skill, but learning environments frequently assume proficiency in formal English and comfortable keyboard interaction.

Bolke Debug explores a more flexible approach.

Students can express their reasoning through natural language and receive feedback in a familiar language.

The project is designed around three ideas:

Language should not become an unnecessary barrier to demonstrating technical understanding.

Incorrect reasoning should become an opportunity for learning rather than simply a failed submission.

Correct output should not be the only measure of programming knowledge.

Voice interaction is optional, preserving access for students who prefer or require typed input.

⸻

📊 Product Philosophy

Bolke Debug separates two important dimensions of learning.

Conceptual understanding	Practical implementation
Can the student explain the approach?	Can the student implement it?
Does the reasoning make sense?	Does the code produce correct results?
Are important cases considered?	Do the test cases pass?

Both matter.

Neither alone guarantees mastery.

⸻

🧭 Future Roadmap

Phase 1 — Improve Learning Quality

* Expanded algorithm library
* Adaptive problem difficulty
* More accurate reasoning evaluation
* Algorithm visualizations
* Personalized hints

Phase 2 — Improve Accessibility

* Additional regional languages
* More natural voice feedback
* Improved keyboard and screen-reader accessibility
* Better low-bandwidth support

Phase 3 — Educational Integration

* Student accounts
* Cross-device progress synchronization
* Educator dashboards
* Classroom assignments
* Learning analytics
* Institution-level pilot programs

Phase 4 — Production Infrastructure

* Hardened per-submission execution isolation
* Scalable execution queues
* Rate limiting and abuse prevention
* Automated regression testing
* Production monitoring

⸻

⚠️ Current Limitations

* The AI tutor can occasionally misunderstand valid reasoning.
* Gemini quotas and outages can affect full AI functionality.
* Offline evaluation is limited and rule-based.
* Speech synthesis quality varies across devices.
* Wispr Flow requires separate configuration.
* Browser-stored progress is not synchronized across devices.
* Local progress is not suitable as a secure academic assessment record.
* Hidden test cases are not tamper-proof against adversarial submissions.
* Production deployment requires additional execution security.

Bolke Debug is a functional prototype exploring a reasoning-first approach to programming education, rather than a finished institutional assessment system.

⸻

👥 Meet the Team

<table>
<tr>
<td align="center">

Krishna Pandey

Co-Creator

GitHub

</td>
<td align="center">

Nikunj Sachdeva

Co-Creator

</td>
</tr>
</table>

Built through collaboration, experimentation and a shared interest in improving how students learn programming.

⸻

🏅 Hackathon

Wispr Flow × Scaler Hackathon 2026

Theme: Inclusive Education

Project: Bolke Debug

Category: AI-powered, voice-first programming education

Our goal is to demonstrate how voice technology and contextual artificial intelligence can create a more accessible and understanding-focused programming experience.

⸻

<div align="center">

The future of programming education should not just ask:

“Does your code work?”

It should also ask:

“Do you understand why?”

<br/>

🎙️ Think. Speak. Code.

BOLKE DEBUG

Made for curious minds, not just correct answers.

⭐ Star this repository if you believe understanding matters more than memorization.

</div>
