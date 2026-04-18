function Landing({ onStart, onContinue }) {
    return (
        <div className="landing-wrapper">

            {/* Background Image */}
            <img src="/landing.png" alt="bg" className="landing-bg" />

            {/* Overlay */}
            <div className="landing-overlay" />

            {/* Content */}
            <div className="landing-content">

                <div className="landing-icon">✦</div>

                <h1 className="landing-title">
                    Let’s help you <br /> recover safely.
                </h1>

                <p className="landing-subtitle">
                    AI companion helps analyse injury, create safe plans,
                    track recovery, and connect doctors.
                </p>

                <button className="primary-button" onClick={onStart}>
                    Start Recovery Journey
                </button>

                <button className="secondary-button" onClick={onContinue}>
                    Continue Previous Plan
                </button>

                <p className="landing-footer">
                    Powered by AI • Medical-grade insights
                </p>

            </div>
        </div>
    );
}

export default Landing;