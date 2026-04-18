const goals = [
    "Reduce pain",
    "Regain mobility",
    "Return to sport",
    "Daily activities",
    "Prevent re-injury",
    "Other",
];

function GoalScreen({ formData, updateFormData, onNext, onBack }) {
    const selectedGoals = Array.isArray(formData.goal)
        ? formData.goal
        : formData.goal
            ? [formData.goal]
            : [];

    const toggleGoal = (goal) => {
        const exists = selectedGoals.includes(goal);

        if (exists) {
            updateFormData({
                goal: selectedGoals.filter((g) => g !== goal),
            });
        } else {
            updateFormData({
                goal: [...selectedGoals, goal],
            });
        }
    };

    const handleContinue = () => {
        if (!selectedGoals.length) {
            alert("Please select at least one goal.");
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
                    <span className="step-text">Step 4 of 6</span>
                    <div className="step-bars">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <span
                                key={item}
                                className={item <= 4 ? "step-bar active" : "step-bar"}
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
                                Understanding your goals helps me create the perfect recovery
                                timeline.
                            </p>
                        </div>
                    </div>

                    <h1 className="screen-heading">What&apos;s your main goal?</h1>
                    <p className="screen-subheading">Select all that apply</p>

                    <div className="pill-wrap">
                        {goals.map((goal) => {
                            const active = selectedGoals.includes(goal);

                            return (
                                <button
                                    key={goal}
                                    className={active ? "selection-pill active" : "selection-pill"}
                                    onClick={() => toggleGoal(goal)}
                                    type="button"
                                >
                                    {active && <span className="pill-selected-mark">◉</span>}
                                    {goal}
                                </button>
                            );
                        })}
                    </div>

                    <div className="meta-card">
                        <p className="meta-title optimize-title">AI will optimize for:</p>
                        <div className="goal-list-preview">
                            {selectedGoals.length ? (
                                selectedGoals.map((goal) => (
                                    <p key={goal} className="meta-copy">
                                        ✓ {goal}
                                    </p>
                                ))
                            ) : (
                                <p className="meta-copy">Select one or more goals</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="bottom-cta-shell">
                <button className="primary-button" onClick={handleContinue} type="button">
                    Continue
                </button>
            </div>
        </div>
    );
}

export default GoalScreen;