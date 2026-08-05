function LessonText() {
  return (
    <div>
      <h1>NeuroOrbit AI</h1>

      <h2>What lesson are you working on?</h2>

      <p>
        Paste the text of your lesson below and let NeuroOrbit AI
        transform it into a personalized learning path.
      </p>

      <textarea
        placeholder="Paste your lesson text here..."
        rows="10"
        cols="60"
      ></textarea>

      <br />
      <br />

      <button>
        Build My Mission Path
      </button>
    </div>
  );
}

export default LessonText;
