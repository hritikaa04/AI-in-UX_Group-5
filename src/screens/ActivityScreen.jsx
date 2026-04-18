const activityLevels = [
    "Sedentary",
    "Lightly active",
    "Moderately active",
    "Very active",
];

const times = [
    { label: "15 min/day", value: 15 },
    { label: "30 min/day", value: 30 },
    { label: "45 min/day", value: 45 },
    { label: "60+ min/day", value: 60 },
];

function ActivityScreen({ formData, updateFormData, onNext, onBack, loading }) {
    const handleContinue = () => {
        if (!formData.activity_level) {
            alert("Please select your activity level.");
            return;
        }
        if (!formData.session_duration) {
            alert("Please select time available.");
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
                    <span className="step-text">Step 5 of 6</span>
                    <div className="step-bars">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <span
                                key={item}
                                className={item <= 5 ? "step-bar active" : "step-bar"}
                            />
                        ))}
                    </div>
                </div>

                <div className="divider-line" />

                <div className="screen-section">
                    <div className="companion-card-v2">
                        <div className="companion-badge">✦</div>
                        <div>
                            <p className="companion-label">AI Companion</p>
                            <p className="companion-text">
                                Let me tailor the intensity and duration to fit your lifestyle.
                            </p>
                        </div>
                    </div>

                    <h1 className="screen-heading">Current activity level</h1>
                    <p className="screen-subheading">Before injury</p>

                    <div className="pill-wrap">
                        {activityLevels.map((item) => {
                            const active = formData.activity_level === item;
                            return (
                                <button
                                    key={item}
                                    className={active ? "selection-pill active" : "selection-pill"}
                                    onClick={() => updateFormData({ activity_level: item })}
                                    type="button"
                                >
                                    {active && <span className="pill-selected-mark">◉</span>}
                                    {item}
                                </button>
                            );
                        })}
                    </div>

                    <h2 className="sub-block-title">Time available</h2>
                    <p className="screen-subheading">For recovery exercises</p>

                    <div className="pill-wrap">
                        {times.map((item) => {
                            const active = formData.session_duration === item.value;
                            return (
                                <button
                                    key={item.label}
                                    className={active ? "selection-pill active" : "selection-pill"}
                                    onClick={() =>
                                        updateFormData({
                                            session_duration: item.value,
                                            time_available: item.label,
                                        })
                                    }
                                    type="button"
                                >
                                    {active && <span className="pill-selected-mark">◉</span>}
                                    {item.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="bottom-cta-shell">
                <button
                    className="primary-button primary-glow"
                    onClick={handleContinue}
                    disabled={loading}
                    type="button"
                >
                    {loading ? "Generating..." : "Continue"}
                </button>
            </div>
        </div>
    );
}

export default ActivityScreen;