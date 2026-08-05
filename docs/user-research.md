# NeuroOrbit AI — User Research Synthesis and MVP Decision

## 1. Research objective

The purpose of this research was to understand what makes educational assignments difficult to begin or complete for neurodivergent learners.

The team did not begin by presenting the NeuroOrbit AI solution. Participants were asked about their actual experiences with difficult assignments, long instructions, task initiation, focus, and organization.

The responses are being used anonymously to determine which problem NeuroOrbit AI should prioritize during the IncludAI Hackathon.

---

# 2. Participant insights

## Participant A

### Main difficulties

* Delaying the start of an assignment.
* Not knowing what to do first.
* Breaking a task into smaller steps.
* Staying focused.
* Feeling overwhelmed by many instructions.

### Evidence

The participant explained that they often postponed difficult assignments and completed them at the last minute.

They identified the hardest parts as:

* Knowing what to do first.
* Breaking the task into smaller steps.
* Staying focused.

They also said that assignments with many instructions can feel overwhelming.

### Design implication

NeuroOrbit AI should help the learner begin the assignment by:

1. Identifying the assignment objective.
2. Showing one clear first action.
3. Dividing the task into smaller steps.
4. Presenting only a manageable amount of information at one time.

---

## Participant B

### Main difficulties

* Understanding unfamiliar material.
* Understanding instructions.
* Knowing what to do first.
* Breaking the task into smaller steps.
* Managing too much information.
* Staying focused.
* Organizing work.
* Estimating time.
* Knowing when the task is complete.

### Evidence

The participant described receiving a task in an unfamiliar area. Before producing the final analysis and recommendations, they studied the subject step by step using Claude and ChatGPT.

They selected several difficulties, including instruction comprehension, task initiation, task breakdown, information overload, focus, organization, time estimation, and completion awareness.

They explained that when instructions contain too much information, the main idea can become lost.

### Design implication

NeuroOrbit AI should restructure dense or unfamiliar assignments into:

1. A clear objective.
2. A simplified explanation of what the assignment requires.
3. A specific first action.
4. Ordered and manageable steps.
5. A clear indication of when the task is complete.

Time estimates may be useful, but they should not be the primary MVP function.

---

## Participant C

### Main difficulties

* Understanding the instructions.
* Understanding the learning material.

### Evidence

The participant identified instruction comprehension and material comprehension as the hardest parts of an assignment.

The participant did not provide responses about starting a recent assignment or handling many instructions.

### Design implication

NeuroOrbit AI should not only divide a task into steps. It should also clearly explain:

* What the assignment is asking.
* What the expected result is.
* What important information the learner needs to understand before starting.

Because some responses were not provided, no additional conclusions should be assumed for this participant.

---

## Participant D

### Main difficulties

* Avoiding an assignment because it appears too long.
* Managing too much information at once.
* Staying focused.

### Evidence

The participant said they did not feel motivated to begin because the assignment was very long.

They identified too much information and difficulty focusing as the hardest parts.

When an assignment contains many instructions, the length can create avoidance before the learner begins.

### Design implication

NeuroOrbit AI should reduce the initial appearance of complexity by:

1. Presenting a short overview.
2. Showing only the first necessary action.
3. Dividing long instructions into smaller sections.
4. Using a simple and low-distraction presentation.

---

# 3. Repeated patterns across participants

The responses show several repeated problems.

## Pattern 1 — Cognitive overload

Participants A, B, and D described being overwhelmed by long instructions, excessive information, or the apparent length of an assignment.

This is one of the strongest patterns in the current research.

## Pattern 2 — Difficulty starting

Participants A and B specifically identified difficulty knowing what to do first.

Participants A and D also described postponing or avoiding assignments.

This suggests that task initiation is not an isolated problem. It is often connected to the assignment appearing unclear, long, or overwhelming.

## Pattern 3 — Difficulty breaking tasks into steps

Participants A and B identified task breakdown as a major difficulty.

A single large assignment may feel less manageable when the learner cannot identify its smaller components.

## Pattern 4 — Difficulty maintaining focus

Participants A, B, and D identified staying focused as a difficulty.

NeuroOrbit AI cannot completely solve attention or concentration challenges. However, it can reduce avoidable cognitive load by presenting fewer instructions at one time and establishing a predictable sequence.

## Pattern 5 — Difficulty understanding instructions

Participants B and C identified problems understanding instructions or learning material.

This means the product should clarify the assignment before generating steps. Breaking misunderstood instructions into steps would not solve the underlying problem.

---

# 4. Main research conclusion

The strongest combined problem is not only task initiation, visual learning, vocabulary, focus, or time estimation.

The central problem is:

> When an assignment is long, dense, unfamiliar, or contains many instructions, the learner may become overwhelmed, lose the main idea, and struggle to identify what to do first.

This can lead to:

* Delaying the assignment.
* Avoiding the assignment.
* Losing focus.
* Misunderstanding the instructions.
* Difficulty organizing the work.
* Uncertainty about when the task is complete.

---

# 5. Frozen problem statement

> Neurodivergent learners may struggle to begin long, dense, or unfamiliar assignments because the objective, first action, and sequence of steps are not immediately clear.

NeuroOrbit AI will focus on reducing this initial cognitive overload.

---

# 6. User need statement

> When I receive a long or confusing assignment, I need help understanding what it requires and identifying one clear first action so that I can begin without feeling overwhelmed.

---

# 7. Frozen MVP focus

The NeuroOrbit AI MVP will transform a difficult assignment into a clear and manageable Mission Path.

The primary flow will be:

```text
Assignment text
      ↓
Identify what the assignment requires
      ↓
Extract the main objective
      ↓
Show one clear first action
      ↓
Break the assignment into manageable steps
      ↓
Show completion criteria
      ↓
Help the learner begin
```

The MVP should primarily solve:

1. Understanding what the assignment requires.
2. Knowing what to do first.
3. Breaking the assignment into manageable steps.
4. Reducing the amount of information shown at one time.
5. Knowing when the task is complete.

---

# 8. MVP features

## P0 — Required for the hackathon MVP

### Assignment input

The student pastes assignment instructions or educational text.

### Clear objective

The system explains the main result the student is expected to produce.

### Simplified assignment requirements

The system restructures dense instructions into shorter and clearer sections without removing essential requirements.

### First action

The system provides one specific and immediately actionable first step.

The first action must be smaller and more specific than the complete assignment.

### Manageable steps

The system divides the assignment into an ordered sequence of smaller actions.

### Completion checklist

The system shows how the learner can determine whether the assignment is complete.

### Refinement actions

The learner can request:

* Make the first step smaller.
* Use fewer words.
* Show an example.
* Explain this differently.

---

## P1 — Add only after P0 works

* Basic time estimates.
* More examples.
* Adjustable amount of detail.
* Visual hierarchy improvements.
* Low-distraction presentation controls.
* Read-aloud using browser accessibility capabilities.

---

## P2 — Future development

* Concept maps.
* Advanced visual explanations.
* Vocabulary generation.
* Comprehension checks.
* Personalized learning profiles.
* User accounts.
* Saved assignment history.
* Progress analytics.
* Advanced time planning.

---

# 9. Features not supported as the primary problem

The current participant responses do not provide enough evidence to make the following features the central MVP:

* Concept maps.
* Vocabulary lists.
* Read-aloud.
* Advanced visual learning.
* Comprehension quizzes.
* Detailed time estimation.

These features may still be useful in the future, but they should not distract the team from the validated problem.

---

# 10. Recommended Mission Path output

The first version of the API response should prioritize:

```text
Objective
Simplified Requirements
First Action
Steps
Completion Checklist
```

A possible structured response is:

```json
{
  "objective": "Write a short report explaining the water cycle.",
  "simplified_requirements": [
    "Explain the four main stages.",
    "Include one diagram.",
    "Use at least two sources."
  ],
  "first_action": "Open a document and write the title: The Water Cycle.",
  "steps": [
    "Review the assignment instructions.",
    "Find the four main stages of the water cycle.",
    "Write one short section about each stage.",
    "Add a diagram.",
    "Add the sources.",
    "Review the report."
  ],
  "checklist": [
    "The four stages are explained.",
    "A diagram is included.",
    "Two sources are included.",
    "The report has been reviewed."
  ]
}
```

---

# 11. Final MVP decision

NeuroOrbit AI will not attempt to solve every learning difficulty during the hackathon.

The project will focus on this validated transformation:

```text
Long or confusing assignment
              ↓
Clear objective
              ↓
Simplified requirements
              ↓
One concrete first action
              ↓
Manageable sequence of steps
              ↓
Clear completion checklist
```

This decision is based on the repeated experiences reported by Participants A, B, C, and D.

The MVP is designed around the shared pattern found in the research, rather than creating a separate product for every participant.
