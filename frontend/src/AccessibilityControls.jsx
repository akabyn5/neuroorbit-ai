function AccessibilityControls({
  fontSize,
  setFontSize,
  lineSpacing,
  setLineSpacing,
  lowDistraction,
  setLowDistraction
}) {
  const readText = () => {
    const content = document.querySelector(".app-content");
    if (!content) return;
    const speech = new SpeechSynthesisUtterance(content.innerText);
    speech.lang = "en-US";
    window.speechSynthesis.speak(speech);
  };

  const stopReading = () => {
    window.speechSynthesis.cancel();
  };

  const increaseFont = () => setFontSize(Math.min(fontSize + 1, 28));
  const decreaseFont = () => setFontSize(Math.max(fontSize - 1, 12));
  const resetFont = () => setFontSize(16);

  return (
    <div className="accessibility-panel">
      <h4>Accessibility</h4>

      <div className="access-buttons">
        <button onClick={decreaseFont}>A−</button>
        <button onClick={resetFont}>A</button>
        <button onClick={increaseFont}>A+</button>
      </div>

      <div className="access-buttons">
        <button onClick={() => setLineSpacing(1.3)}>Normal spacing</button>
        <button onClick={() => setLineSpacing(2)}>More spacing</button>
      </div>

      <div className="access-buttons">
        <button onClick={readText}>🔊 Read</button>
        <button onClick={stopReading}>⏹ Stop</button>
      </div>

      <button onClick={() => setLowDistraction(!lowDistraction)}>
        {lowDistraction ? "Exit focus mode" : "Low distraction"}
      </button>
    </div>
  );
}

export default AccessibilityControls;