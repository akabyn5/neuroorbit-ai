import { useState } from "react";
import "./App.css";
import AccessibilityControls from "./AccessibilityControls";

// SAMPLE LESSONS (Task 10)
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
  const [preferences, setPreferences] = useState([]);
  const [refinement, setRefinement] = useState("");

  // ACCESSIBILITY STATES
  const [fontSize, setFontSize] = useState(16);
  const [lineSpacing, setLineSpacing] = useState(1.5);
  const [lowDistraction, setLowDistraction] = useState(false);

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

  // PASOS DE LA MISSION PATH
  const steps = [
    { id: 1, text: "Read the lesson instructions.", done: true },
    { id: 2, text: "Identify the four stages.", done: false },
    { id: 3, text: "Write a short explanation.", done: false },
    { id: 4, text: "Add examples or a diagram.", done: false }
  ];

  const completedSteps = steps.filter(s => s.done).length;
  const progressPercent = Math.round((completedSteps / steps.length) * 100);

  const handlePreference = (option) => {
    if (preferences.includes(option)) {
      setPreferences(preferences.filter(item => item !== option));
    } else {
      setPreferences([...preferences, option]);
    }
  };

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
              onChange={(e) => setLessonText(e.target.value)}
            />

            {/* SAMPLE LESSONS - Task 10 */}
            <div className="sample-lessons">
              <p className="samples-label">Or try a sample lesson:</p>
              {sampleLessons.map(sample => (
                <button
                  key={sample.id}
                  type="button"
                  className="sample-button"
                  onClick={() => setLessonText(sample.text)}
                >
                  {sample.label}
                </button>
              ))}
            </div>

            <button onClick={() => setScreen(2)}>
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
            <button onClick={() => setScreen(3)}>
              Create My Mission Path
            </button>
          </>
        )}

        {screen === 3 && (
          <>
            <h1>Mission Path</h1>

            {/* BARRA DE PROGRESO */}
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
              <p>Understand how the water cycle works and explain its main stages.</p>
            </section>

            <section className="mission-card">
              <h3>🚀 FIRST ACTION</h3>
              <p>Open the lesson and identify the four stages of the water cycle.</p>
            </section>

            <section className="mission-card">
              <h3>STEPS</h3>
              {steps.map(step => (
                <p key={step.id}>
                  {step.done ? "✓" : "○"} Step {step.id}: {step.text}
                </p>
              ))}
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