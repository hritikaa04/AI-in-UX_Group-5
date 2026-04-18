function IntroScreen({ onNext, onBack }) {
    return (
        <div className="phone">
            <div className="intake-screen">
                <div className="header">
                    <span className="back" onClick={onBack}>‹</span>
                    <p className="step">1 of 5</p>
                </div>

                <div className="progress-row">
                    <span className="progress-dot active" />
                    <span className="progress-dot" />
                    <span className="progress-dot" />
                    <span className="progress-dot" />
                    <span className="progress-dot" />
                </div>

                <div className="hero-mini-card">
                    <div className="hero-mini-icon">✦</div>
                    <div>
                        <p className="hero-mini-title">AI Recovery</p>
                        <p className="hero-mini-text">
                            Answer a few questions so we can generate a recovery plan tailored to your injury, routine, and available time.
                        </p>
                    </div>
                </div>

                <h1>
                    Your AI recovery
                    <br />
                    companion
                </h1>

                <p className="subtitle">
                    We’ll guide you step by step, understand your condition, and create a weekly recovery plan designed around your needs.
                </p>

                <div className="intro-points">
                    <div className="intro-point">
                        <span className="intro-check">✓</span>
                        <span>Personalized recovery flow</span>
                    </div>
                    <div className="intro-point">
                        <span className="intro-check">✓</span>
                        <span>Injury-aware recommendations</span>
                    </div>
                    <div className="intro-point">
                        <span className="intro-check">✓</span>
                        <span>Weekly guided plan</span>
                    </div>
                </div>

                <button className="continue-btn" onClick={onNext}>
                    Start your assessment
                </button>
            </div>
        </div>
    );
}

export default IntroScreen;