function ExerciseReasoning({ data, onBack, onNext }) {
    return (
        <div className="phone">
            <div className="intake-screen">
                <div className="header">
                    <span className="back" onClick={onBack}>←</span>
                    <p className="step">Exercise Reasoning</p>
                </div>

                <h2>Safe & Recommended</h2>
                {data?.plan?.map((item, index) => (
                    <div key={index} className="result-card">
                        <p><strong>{item.exercise}</strong></p>
                        <p>{item.why_safe}</p>
                    </div>
                ))}

                <h2>Unsafe Exercises Removed</h2>
                {data?.removed_exercises?.map((item, index) => (
                    <div key={index} className="result-card">
                        <p><strong>{item.exercise}</strong></p>
                        <p className="muted">{item.reason}</p>
                    </div>
                ))}

                <h2>AI Findings</h2>
                <p><strong>Report Summary:</strong> {data?.claude_report_summary}</p>
                <p><strong>Constraints:</strong> {data?.claude_derived_constraints?.join(", ")}</p>
                <p><strong>Cautions:</strong> {data?.claude_derived_cautions?.join(", ")}</p>

                <button className="continue-btn" onClick={onNext}>
                    Send to Doctor or Trainer
                </button>
            </div>
        </div>
    );
}

export default ExerciseReasoning;