import { useEffect, useState } from "react";

function AnalysisScreen() {
    const [progress, setProgress] = useState(51);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => (prev < 92 ? prev + 3 : prev));
        }, 450);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="screen mobile-screen analysis-screen-v3">
            <div className="screen-scroll analysis-scroll">
                <div className="step-row step-row-analysis">
                    <span className="step-text">Step 6 of 6</span>
                    <div className="step-bars">
                        {[1, 2, 3, 4, 5, 6].map((item) => (
                            <span key={item} className="step-bar active" />
                        ))}
                    </div>
                </div>

                <div className="divider-line" />

                <div className="analysis-core">
                    <div className="analysis-orb-v2 analysis-pulse">✦</div>

                    <div className="analysis-mini-row">
                        <span className="analysis-mini-icon active">∿</span>
                        <span className="analysis-mini-icon active">⛨</span>
                        <span className="analysis-mini-icon active">↗</span>
                        <span className="analysis-mini-icon analysis-mini-pulse">✦</span>
                    </div>

                    <h2 className="analysis-heading-v2">Creating recovery timeline...</h2>
                    <p className="analysis-copy-v2">This will only take a moment</p>

                    <div className="progress-track-v2">
                        <div
                            className="progress-fill-v2"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <p className="progress-text-v2">{progress}% complete</p>

                    <div className="loader-dots-v2">
                        <span />
                        <span />
                        <span />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AnalysisScreen;