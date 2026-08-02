```markdown
# NeuroOrbit AI — Software Architecture

## 1. System Overview

NeuroOrbit AI is an accessibility-first AI learning workspace designed to help neurodivergent students transform overwhelming assignments and educational material into personalized, predictable learning paths.

The initial architecture follows a three-layer model:

1. **Frontend** — React / Vite  
2. **Backend** — Python / FastAPI  
3. **AI Provider** — external AI model accessed securely through the backend  

The frontend communicates only with the FastAPI backend. The backend is responsible for validating requests, applying the application logic, communicating with the AI provider, validating the AI response, and returning structured data to the frontend.

The AI provider does not communicate directly with the browser.

---

## 2. Initial Architecture

```text
                         NeuroOrbit AI
                              │
                              ▼
                       React / Vite
                         Frontend
                              │
                              │ HTTP
                              ▼
                         FastAPI
                         Backend
                              │
                 ┌────────────┴────────────┐
                 │                         │
                 ▼                         ▼
             /api/adapt               /api/refine
                 │                         │
                 └────────────┬────────────┘
                              ▼
                         AI Provider
                              │
                              ▼
                      Structured JSON
                              │
                              ▼
                         FastAPI
                              │
                              ▼
                        Mission Path
                              │
                              ▼
                       React / Vite
                         Frontend
```

The AI provider is accessed through the FastAPI backend. API credentials must never be exposed to the frontend.

---

## 3. Frontend

### Technology

- React  
- Vite  
- HTML  
- CSS  
- JavaScript / TypeScript (depending on implementation)

### Responsibilities

The frontend is responsible for:

- Collecting assignment or lesson text  
- Collecting user preferences  
- Sending requests to the FastAPI backend  
- Displaying loading and error states  
- Rendering the structured Mission Path  
- Providing accessibility controls  
- Allowing the student to request refinement  
- Presenting the AI-generated result in a predictable and accessible format  

### Initial Frontend Flow

```text
Student
   │
   ▼
Paste Assignment
   │
   ▼
Select Preferences
   │
   ▼
Build My Mission Path
   │
   ▼
POST /api/adapt
   │
   ▼
Receive Structured Response
   │
   ▼
Render Mission Path
   │
   ▼
Student Requests Refinement
   │
   ▼
POST /api/refine
   │
   ▼
Render Updated Mission Path
```

---

## 4. Backend

### Technology

- Python  
- FastAPI  
- Pydantic  
- Uvicorn  

### Responsibilities

The FastAPI backend is the central application layer. It is responsible for:

- Receiving requests from the frontend  
- Validating incoming data  
- Validating user preferences  
- Preparing structured prompts for the AI provider  
- Sending requests to the AI provider  
- Validating AI responses  
- Returning structured JSON to the frontend  
- Protecting API credentials  
- Handling errors and invalid AI responses  

The backend should contain application logic rather than allowing the frontend to communicate directly with the AI provider.

---

## 5. Initial API Endpoints

### GET `/health`

**Purpose:** Verify that the backend is running.

**Expected response:**

```json
{
  "status": "ok"
}
```

### POST `/api/adapt`

**Purpose:** Transform an assignment, lesson, or educational text into a personalized Mission Path according to the user's selected preferences.

**Initial request concept:**

```json
{
  "assignment": "...",
  "preferences": {
    "fewer_words": true,
    "smaller_steps": true,
    "visual_explanation": false,
    "more_examples": true,
    "preserve_detail": false
  }
}
```

The backend validates the request, sends the relevant information to the AI provider, validates the returned structured response, and returns it to the frontend.

### POST `/api/refine`

**Purpose:** Modify an existing Mission Path based on the student's feedback.

**Examples of refinement requests:**

- Make the first step smaller  
- Use fewer words  
- Show an example  
- Explain visually  
- Make the instructions more detailed  

**Initial request concept:**

```json
{
  "mission_path": {
    "objective": "...",
    "first_action": "...",
    "steps": []
  },
  "refinement": "Make the first step smaller"
}
```

The backend sends the refinement request to the AI provider and returns an updated structured Mission Path.

---

## 6. Structured JSON Principle

The most important architectural decision in NeuroOrbit AI is that the AI should return structured JSON rather than an uncontrolled block of natural-language text.

The backend should eventually receive a structured request similar to:

```json
{
  "assignment": "...",
  "preferences": {
    "fewer_words": true,
    "smaller_steps": true,
    "visual_explanation": false,
    "more_examples": true,
    "preserve_detail": false
  }
}
```

The AI provider should return structured information similar to:

```json
{
  "objective": "...",
  "first_action": "...",
  "steps": [],
  "estimated_time": [],
  "materials": [],
  "key_vocabulary": [],
  "checklist": []
}
```

This structure allows the frontend to consistently render the Mission Path.

Instead of receiving an unpredictable paragraph such as:

```text
You should probably start by reading the assignment...
```

the frontend receives defined fields such as:

- `objective`  
- `first_action`  
- `steps`  
- `estimated_time`  
- `materials`  
- `key_vocabulary`  
- `checklist`  

The frontend can therefore decide exactly where each piece of information appears. This also makes the system easier to validate, test, refine, and extend.

---

## 7. Mission Path Data Model

The initial Mission Path should contain the following conceptual components:

```text
Mission Path
├── Objective
├── First Action
├── Ordered Steps
├── Estimated Time
├── Required Materials
├── Key Vocabulary
└── Completion Checklist
```

The **First Action** field is particularly important because NeuroOrbit AI is intended to help students who may become overwhelmed when deciding how to begin a complex assignment.

The system should prioritize helping the student understand:

> “What do I do first?”

before presenting secondary information.

---

## 8. AI Integration

The AI provider is accessed only by the FastAPI backend.

The intended flow is:

```text
Frontend
   │
   │ HTTPS request
   ▼
FastAPI
   │
   │ Validate request
   ▼
Prompt / Structured AI request
   │
   ▼
AI Provider
   │
   │ Structured JSON response
   ▼
FastAPI
   │
   │ Validate response
   ▼
Frontend
```

The API key for the AI provider must remain in the backend environment. The frontend must never contain:

- AI API keys  
- Secret tokens  
- Private credentials  

Environment variables should be used for sensitive configuration.

**Example:**

```text
AI_API_KEY=...
```

The actual `.env` file must not be committed to GitHub.

---

## 9. Security

Initial security requirements:

- AI API keys remain server-side  
- `.env` is excluded from Git  
- Sensitive credentials are never sent to the browser  
- Backend validates all incoming requests  
- AI output is validated before being returned to the frontend  
- Invalid or incomplete AI responses should produce controlled errors rather than breaking the application  

---

## 10. Initial Project Structure

```text
neuroorbit-ai/
│
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── health.py
│   │   │   ├── adapt.py
│   │   │   └── refine.py
│   │   │
│   │   ├── schemas/
│   │   │   ├── adaptation.py
│   │   │   └── refinement.py
│   │   │
│   │   ├── services/
│   │   │   └── ai_service.py
│   │   │
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│
├── docs/
│   ├── problem-statement.md
│   ├── user-research.md
│   ├── mvp-scope.md
│   ├── architecture.md
│   └── submission-checklist.md
│
├── assets/
│
├── tests/
│
├── README.md
├── LICENSE
└── .gitignore
```

This structure is an initial architecture. The exact files may change as implementation develops.

---

## 11. Initial Data Flow

### Adaptation Flow

```text
Student
  │
  ▼
Assignment + Preferences
  │
  ▼
React / Vite
  │
  │ POST /api/adapt
  ▼
FastAPI
  │
  │ Validate request
  ▼
AI Service
  │
  ▼
AI Provider
  │
  │ Structured JSON
  ▼
AI Service
  │
  │ Validate response
  ▼
FastAPI
  │
  │ JSON response
  ▼
React / Vite
  │
  ▼
Mission Path
```

### Refinement Flow

```text
Student
  │
  ▼
Refinement Request
  │
  ▼
React / Vite
  │
  │ POST /api/refine
  ▼
FastAPI
  │
  │ Validate request
  ▼
AI Service
  │
  ▼
AI Provider
  │
  │ Updated Structured JSON
  ▼
FastAPI
  │
  ▼
React / Vite
  │
  ▼
Updated Mission Path
```

---

## 12. Initial Scope

The initial architecture is intentionally small.

The system does **not** initially require:

- User accounts  
- Authentication  
- Database persistence  
- WebSockets  
- Chrome extension  
- Teacher dashboard  
- Analytics platform  
- Multi-user collaboration  
- Hardware integration  

The architecture should remain simple enough to produce a reliable working MVP during the hackathon.

---

## 13. Future Expansion

Potential future components may include:

- User preference persistence  
- Saved Mission Paths  
- Teacher or guardian interfaces  
- Browser extension  
- Additional accessibility features  
- Additional AI providers  
- Educational content integrations  
- NASA Earth-observation educational datasets  
- More advanced visual explanations  

These features are outside the initial hackathon MVP unless the core system is already stable and tested.

---

## 14. Architecture Principle

The core architectural principle of NeuroOrbit AI is:

> **The AI generates structured learning data; the application controls how that data is presented.**

- The **AI** is responsible for understanding and adapting the educational content.  
- The **backend** is responsible for validation, security, orchestration, and structured communication.  
- The **frontend** is responsible for accessibility, interaction, and presentation.  

This separation allows NeuroOrbit AI to evolve without making the AI model responsible for the entire user interface.
```