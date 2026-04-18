function RecoverySnapshotScreen({ formData, onNext, onBack }) {
    const condition = formData.condition || "Not selected";
    const pain = formData.pain_level || 5;
    const reports = formData.reports?.length || 0;

    return (
        <div className="screen mobile-screen">
            <div className="screen-scroll">
                <div className="screen-header-v2">
                    <button className="back-icon-btn" onClick={onBack}>
                        ‹
                    </button>
                </div>

                <div className="step-row">
                    <span className="step-text">Step 3 of 6</span>
                    <div className="step-bars">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <span
                                key={item}
                                className={item <= 3 ? "step-bar active" : "step-bar"}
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
                                Here’s what I understand so far before we shape your plan.
                            </p>
                        </div>
                    </div>

                    <h1 className="screen-heading">Your recovery snapshot</h1>
                    <p className="screen-subheading">
                        A quick summary of your current recovery context
                    </p>

                    <div className="snapshot-panel">
                        <div className="snapshot-row">
                            <span>Condition</span>
                            <strong>{condition}</strong>
                        </div>
                        <div className="snapshot-row">
                            <span>Pain level</span>
                            <strong>{pain}/10</strong>
                        </div>
                        <div className="snapshot-row">
                            <span>Reports uploaded</span>
                            <strong>{reports}</strong>
                        </div>
                        <div className="snapshot-row">
                            <span>AI confidence</span>
                            <strong>
                                {reports > 0 ? "Good context captured" : "Basic context captured"}
                            </strong>
                        </div>
                    </div>

                    <div className="meta-card">
                        <p className="meta-title next-title">Next</p>
                        <p className="meta-copy">
                            Tell me your main goal so I can optimize the plan around the
                            outcome that matters most to you.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bottom-cta-shell">
                <button className="primary-button" onClick={onNext} type="button">
                    Continue
                </button>
            </div>
        </div>
    );
}

export default RecoverySnapshotScreen;