function IntakeForm({ formData, updateFormData, onNext, onBack, loading }) {
    const conditions = [
        "leg injury",
        "knee recovery",
        "fracture recovery",
        "joint pain",
        "muscle pull",
        "shoulder recovery",
        "post surgery",
        "back pain",
        "chronic condition",
        "other",
    ];

    const goals = [
        "reduce pain",
        "recover mobility",
        "return to sport",
        "daily movement",
        "improve strength",
        "faster recovery",
    ];

    const symptomList = [
        "swelling",
        "stiffness",
        "mobility difficulty",
        "sharp pain",
        "dull pain",
    ];

    const toggleSymptom = (sym) => {
        const current = formData.symptoms || [];

        if (current.includes(sym)) {
            updateFormData({
                symptoms: current.filter((s) => s !== sym),
            });
        } else {
            updateFormData({
                symptoms: [...current, sym],
            });
        }
    };

    const handleContinue = () => {
        if (!formData.condition) {
            alert("Please select your condition");
            return;
        }

        if (!formData.goal) {
            alert("Please select a recovery goal");
            return;
        }

        onNext();
    };

    return (
        <div className="phone">
            <div className="intake-screen">
                <div className="header">
                    <span className="back" onClick={onBack}>
                        ←
                    </span>
                    <p className="step">Step 2 of 5</p>
                </div>

                <h1>
                    What are you
                    <br />
                    recovering from?
                </h1>

                <p className="subtitle">
                    Select your primary injury or condition
                </p>

                <div className="chips">
                    {conditions.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => updateFormData({ condition: item })}
                            className={
                                formData.condition === item ? "chip active" : "chip"
                            }
                        >
                            {item}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">
                    Pain Level: <span>{formData.pain_level || 1}/10</span>
                </h2>

                <input
                    type="range"
                    min="1"
                    max="10"
                    value={formData.pain_level || 1}
                    onChange={(e) =>
                        updateFormData({ pain_level: Number(e.target.value) })
                    }
                    style={{
                        background: `linear-gradient(to right, #D94E25 ${((formData.pain_level || 1) / 10) * 100
                            }%, #333 ${((formData.pain_level || 1) / 10) * 100}%)`,
                    }}
                />

                <div className="pain-labels">
                    <span>No pain</span>
                    <span>Severe</span>
                </div>

                <h2 className="section-label">Symptoms</h2>

                <div className="chips">
                    {symptomList.map((sym) => (
                        <button
                            key={sym}
                            type="button"
                            onClick={() => toggleSymptom(sym)}
                            className={
                                formData.symptoms?.includes(sym)
                                    ? "chip active"
                                    : "chip"
                            }
                        >
                            {sym}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">Describe the injury</h2>

                <textarea
                    className="specify-input"
                    placeholder="Describe what happened, how long ago, and what movements feel difficult..."
                    value={formData.past_incident || ""}
                    onChange={(e) =>
                        updateFormData({ past_incident: e.target.value })
                    }
                    rows={4}
                />

                <h2 className="section-label">Recovery Goal</h2>

                <div className="chips">
                    {goals.map((goal) => (
                        <button
                            key={goal}
                            type="button"
                            onClick={() => updateFormData({ goal })}
                            className={formData.goal === goal ? "chip active" : "chip"}
                        >
                            {goal}
                        </button>
                    ))}
                </div>

                <div className="ai-card">
                    <p className="ai-title">AI Companion</p>
                    <p className="ai-text">
                        I’ll use your recovery context to identify safe limits and
                        help build a tailored recovery plan.
                    </p>
                </div>

                <button
                    type="button"
                    className="continue-btn"
                    onClick={handleContinue}
                    disabled={loading}
                >
                    {loading ? "Generating..." : "Continue"}
                </button>
            </div>
        </div>
    );
}

export default IntakeForm;