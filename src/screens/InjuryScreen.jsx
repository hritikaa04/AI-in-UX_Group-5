const injuries = [
    "Knee pain",
    "Back pain",
    "Shoulder injury",
    "Ankle sprain",
    "Hip pain",
    "Wrist injury",
    "Other",
];

function getPainMeta(level) {
    if (level <= 3) {
        return {
            title: "Low pain level",
            text: "We'll begin with a gentle plan and safe movement-focused progression.",
        };
    }

    if (level <= 7) {
        return {
            title: "Moderate pain level",
            text: "We’ll create a balanced plan with gradual progression and careful monitoring.",
        };
    }

    return {
        title: "High pain level",
        text: "We’ll prioritize safety, lower intensity, and a more conservative recovery path.",
    };
}

function InjuryScreen({ formData, updateFormData, onNext, onBack }) {
    const hasSelectedInjury = Boolean(formData.condition);
    const painLevel = formData.pain_level || 5;
    const painMeta = getPainMeta(painLevel);

    const handleContinue = () => {
        if (!formData.condition) {
            alert("Please select your injury.");
            return;
        }
        onNext();
    };

    return (
        <div className="screen mobile-screen">
            <div className="screen-scroll">
                <div className="screen-header-v2">
                    <button className="back-icon-btn" onClick={onBack}>
                        ‹
                    </button>
                </div>

                <div className="step-row">
                    <span className="step-text">Step 1 of 6</span>
                    <div className="step-bars">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <span
                                key={item}
                                className={item <= 1 ? "step-bar active" : "step-bar"}
                            />
                        ))}
                    </div>
                </div>

                <div className="divider-line" />

                <div className="screen-section">
                    <h1 className="screen-heading">Select your injury</h1>

                    <div className="pill-wrap">
                        {injuries.map((injury) => {
                            const active = formData.condition === injury;

                            return (
                                <button
                                    key={injury}
                                    className={active ? "selection-pill active" : "selection-pill"}
                                    onClick={() => updateFormData({ condition: injury })}
                                    type="button"
                                >
                                    {active && <span className="pill-selected-mark">◉</span>}
                                    {injury}
                                </button>
                            );
                        })}
                    </div>

                    {hasSelectedInjury && (
                        <>
                            <div className="pain-section">
                                <div className="pain-top">
                                    <h2 className="pain-label">Pain Level</h2>
                                    <span className="pain-number">{painLevel}/10</span>
                                </div>

                                <div className="pain-dots-grid">
                                    {Array.from({ length: 10 }).map((_, index) => {
                                        const value = index + 1;
                                        return (
                                            <button
                                                key={value}
                                                className={
                                                    value <= painLevel
                                                        ? "pain-circle active"
                                                        : "pain-circle"
                                                }
                                                onClick={() => updateFormData({ pain_level: value })}
                                                aria-label={`Pain level ${value}`}
                                                type="button"
                                            />
                                        );
                                    })}
                                </div>

                                <div className="pain-scale">
                                    <span>No pain</span>
                                    <span>Severe</span>
                                </div>
                            </div>

                            <div className="meta-card warn-card">
                                <p className="meta-title">⚡ {painMeta.title}</p>
                                <p className="meta-copy">{painMeta.text}</p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="bottom-cta-shell">
                <button
                    className="primary-button"
                    onClick={handleContinue}
                    disabled={!hasSelectedInjury}
                    type="button"
                >
                    Continue
                </button>
            </div>
        </div>
    );
}

export default InjuryScreen;