import { useState } from "react";
import "./App.css";
import AccessibilityControls from "./AccessibilityControls";

// Ajusta esto según dónde corra el backend mock de José
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

// SAMPLE LESSONS (Task 10) - solo para rellenar el textarea rápido
const sampleLessons = [
  {
    id: "sample1",
    label: "Sample 1 — General education",
    text: `Write a short report explaining the water cycle.
Describe the four main stages, include at least two sources,
and add a diagram.`
  },
  {
    id: "sample2",
    label: "Sample 2 — Space Dogs demonstration",
    text: `Explain how satellite images can be used to identify urban heat islands.
Describe the main factors involved and summarize the expected findings.`
  }
];

function App() {
  const [screen, setScreen] = useState(1);
  const [lessonText, setLessonText] = useState("");
  const [selectedSample, setSelectedSample] = useState(null);
  const [preferences, setPreferences] = useState([]);
  const [refinement, setRefinement] = useState("");

  // ACCESSIBILITY STATES
  const [fontSize, setFontSize] = useState(16);
  const [lineSpacing, setLineSpacing] = useState(1.5);
  const [lowDistraction, setLowDistraction] = useState(false);

  // TASK 11 - MOCK BACKEND INTEGRATION
  const [missionPath, setMissionPath] = useState(null);
  const [doneSteps, setDoneSteps] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [fetchError, setFetchError] = useState(null);

  const options = [
    "Less words",
    "Smaller steps",
    "More examples",
    "Visual explanation",
    "Keep technical details",
    "Read aloud"
  ];

  const refinementOptions = [
    "Make the first step smaller",
    "Use fewer words",
    "Show an example",
    "Explain visually"
  ];

  const handlePreference = (option) => {
    if (preferences.includes(option)) {
      setPreferences(preferences.filter(item => item !== option));
    } else {
      setPreferences([...preferences, option]);
    }
  };

  const handleLessonChange = (e) => {
    setLessonText(e.target.value);
    setSelectedSample(null);
  };

  const handleSampleClick = (sample) => {
    setLessonText(sample.text);
    setSelectedSample(sample.id);
  };

  // TASK 11 - Frontend -> POST /api/adapt -> FastAPI
  const fetchMissionPath = async () => {
    setIsLoading(true);
    setFetchError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/api/adapt`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          lesson_text: lessonText,

          preferences: {
            fewer_words: preferences.includes("Less words"),
            smaller_steps: preferences.includes("Smaller steps"),
            more_examples: preferences.includes("More examples"),
            visual_explanation: preferences.includes("Visual explanation"),
          },
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        console.error("FastAPI error:", error);

        throw new Error(
          `Backend respondió con estado ${response.status}`
        );
      }

      const data = await response.json();

      console.log("Respuesta del backend:", data);

      setMissionPath(data);

      setDoneSteps(
        new Array((data.steps || []).length).fill(false)
      );

      setScreen(3);

    } catch (err) {

      console.error(err);

      setFetchError(
        err.message ||
        "No se pudo conectar con el backend"
      );

    } finally {

      setIsLoading(false);

    }
  };

  const toggleStepDone = (index) => {
    setDoneSteps(prev => prev.map((val, i) => (i === index ? !val : val)));
  };

  const steps = missionPath?.steps || [];
  const completedSteps = doneSteps.filter(Boolean).length;
  const progressPercent =
    steps.length > 0 ? Math.round((completedSteps / steps.length) * 100) : 0;

  // Checklist de verificación de la tarea 11
  const qaChecklist = [
    { label: "Objective", present: Boolean(missionPath?.objective) },
    {
      label: "Simplified Requirements",
      present:
        Array.isArray(missionPath?.simplified_requirements) &&
        missionPath.simplified_requirements.length > 0
    },
    { label: "First Action", present: Boolean(missionPath?.first_action) },
    {
      label: "Steps",
      present: Array.isArray(missionPath?.steps) && missionPath.steps.length > 0
    },
    {
      label: "Checklist",
      present: Array.isArray(missionPath?.checklist) && missionPath.checklist.length > 0
    }
  ];

  return (
    <div
      className={lowDistraction ? "container focus-mode" : "container"}
      style={{
        "--font-scale": fontSize / 16,
        lineHeight: lineSpacing
      }}
    >
      <AccessibilityControls
        fontSize={fontSize}
        setFontSize={setFontSize}
        lineSpacing={lineSpacing}
        setLineSpacing={setLineSpacing}
        lowDistraction={lowDistraction}
        setLowDistraction={setLowDistraction}
      />

      <div className="app-content">
        {screen === 1 && (
          <>
            <h1>NeuroOrbit AI</h1>
            <h2>What lesson are you working on?</h2>
            <p className="description">
              Paste your lesson and we will transform it into a personalized Mission Path.
            </p>

            <textarea
              placeholder="Paste your lesson text here..."
              value={lessonText}
              onChange={handleLessonChange}
            />

            <div className="sample-lessons">
              <p className="samples-label">Or try a sample lesson:</p>
              {sampleLessons.map(sample => (
                <button
                  key={sample.id}
                  type="button"
                  className={
                    selectedSample === sample.id
                      ? "sample-button sample-button-active"
                      : "sample-button"
                  }
                  onClick={() => handleSampleClick(sample)}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <button onClick={() => setScreen(2)} disabled={!lessonText.trim()}>
              Build My Mission Path
            </button>
          </>
        )}

        {screen === 2 && (
          <>
            <h1>How do you prefer to learn?</h1>
            <div className="preferences">
              {options.map(option => (
                <label key={option}>
                  <input
                    type="checkbox"
                    checked={preferences.includes(option)}
                    onChange={() => handlePreference(option)}
                  />
                  {option}
                </label>
              ))}
            </div>

            {fetchError && (
              <div className="error-box">
                <p>⚠ {fetchError}</p>
                <button onClick={fetchMissionPath}>Try again</button>
              </div>
            )}

            <button onClick={fetchMissionPath} disabled={isLoading}>
              {isLoading ? "Loading..." : "Create My Mission Path"}
            </button>
          </>
        )}

        {screen === 3 && missionPath && (
          <>
            <h1>Mission Path</h1>

            {/* PANEL DE VERIFICACIÓN - Task 11 */}
            <details className="qa-checklist">
              <summary>QA: verify backend fields</summary>
              <ul>
                {qaChecklist.map(item => (
                  <li
                    key={item.label}
                    className={item.present ? "qa-ok" : "qa-missing"}
                  >
                    {item.present ? "✓" : "✗"} {item.label}
                  </li>
                ))}
              </ul>
            </details>

            <div
              className="progress"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Mission progress: ${progressPercent}%`}
            >
              <div
                className="progress-bar"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="progress-label">
              {completedSteps} of {steps.length} steps completed ({progressPercent}%)
            </p>

            <section className="mission-card">
              <h3>🎯 OBJECTIVE</h3>
              <p>{missionPath.objective || "—"}</p>
            </section>

            <section className="mission-card">
              <h3>📋 SIMPLIFIED REQUIREMENTS</h3>
              <ul className="requirements-list">
                {(missionPath.simplified_requirements || []).map((req, i) => (
                  <li key={i}>{req}</li>
                ))}
              </ul>
            </section>

            <section className="mission-card">
              <h3>🚀 FIRST ACTION</h3>
              <p>{missionPath.first_action || "—"}</p>
            </section>

            <section className="mission-card">
              <h3>STEPS</h3>
              {steps.map((stepText, i) => (
                <label key={i} className="step-item">
                  <input
                    type="checkbox"
                    checked={doneSteps[i] || false}
                    onChange={() => toggleStepDone(i)}
                  />
                  Step {i + 1}: {stepText}
                </label>
              ))}
            </section>

            <section className="mission-card">
              <h3>✅ CHECKLIST</h3>
              <ul className="checklist-list">
                {(missionPath.checklist || []).map((item, i) => (
                  <li key={i}>✓ {item}</li>
                ))}
              </ul>
            </section>

            <button onClick={() => setScreen(4)}>
              This is still too difficult
            </button>
          </>
        )}

        {screen === 4 && (
          <>
            <h1>What should we change?</h1>
            {refinementOptions.map(option => (
              <button key={option} onClick={() => setRefinement(option)}>
                {option}
              </button>
            ))}
            <button disabled={!refinement}>
              Regenerate Mission Path
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;