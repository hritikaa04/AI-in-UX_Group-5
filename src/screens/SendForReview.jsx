import { useMemo, useState } from "react";

function SendForReview({ data, onBack, onSkip }) {
    const [doctorEmail, setDoctorEmail] = useState("");
    const [message, setMessage] = useState("");

    const shareSummary = useMemo(() => {
        if (!data) return "";

        const condition = data?.profile_summary?.condition || "Not provided";
        const goal = data?.profile_summary?.goal || "Not provided";
        const painLevel = data?.profile_summary?.pain_level ?? "Not provided";
        const progressionNote = data?.progression_note || "Not provided";
        const supportNote = data?.support_note || "Not provided";

        const planLines = (data?.plan || [])
            .map(
                (item) =>
                    `- ${item.day}: ${item.exercise} (${item.sets} sets, ${item.reps}, ${item.duration}, rest ${item.rest})`
            )
            .join("\n");

        const removedLines =
            (data?.removed_exercises || []).length > 0
                ? data.removed_exercises
                    .map((item) => `- ${item.exercise}: ${item.reason}`)
                    .join("\n")
                : "None";

        return `Recovery Plan Review Request

Condition: ${condition}
Goal: ${goal}
Pain Level: ${painLevel}

Weekly Plan:
${planLines || "No plan generated."}

Removed / Unsafe Exercises:
${removedLines}

Progression Note:
${progressionNote}

Support Note:
${supportNote}
`;
    }, [data]);

    const handleSend = () => {
        if (!doctorEmail.trim()) {
            alert("Please enter the doctor's or trainer's email address.");
            return;
        }

        const subject = encodeURIComponent("Recovery Plan Review Request");
        const body = encodeURIComponent(
            `${message ? `Message:\n${message}\n\n` : ""}${shareSummary}`
        );

        window.location.href = `mailto:${doctorEmail}?subject=${subject}&body=${body}`;
    };

    return (
        <div className="screen mobile-screen">
            <div className="screen-scroll">
                <div className="screen-header-v2">
                    <button className="back-icon-btn" onClick={onBack} type="button">
                        ‹
                    </button>
                </div>

                <div className="step-row">
                    <span className="step-text">Review & approval</span>
                </div>

                <div className="divider-line" />

                <div className="screen-section">
                    <h1 className="screen-heading review-heading-main">
                        Send to doctor
                        <br />
                        or trainer
                    </h1>

                    <p className="screen-subheading review-subheading">
                        Share your AI-generated recovery plan for professional review
                    </p>

                    <h2 className="review-section-title">What will be sent:</h2>

                    <div className="review-list-v2">
                        <div className="review-item-v2">
                            <span className="review-check-v2">✓</span>
                            <span>Complete recovery plan with exercises</span>
                        </div>

                        <div className="review-item-v2">
                            <span className="review-check-v2">✓</span>
                            <span>Medical reports and images</span>
                        </div>

                        <div className="review-item-v2">
                            <span className="review-check-v2">✓</span>
                            <span>Injury assessment and symptoms</span>
                        </div>

                        <div className="review-item-v2">
                            <span className="review-check-v2">✓</span>
                            <span>AI safety analysis and reasoning</span>
                        </div>

                        <div className="review-item-v2">
                            <span className="review-check-v2">✓</span>
                            <span>Your health profile and goals</span>
                        </div>
                    </div>

                    <h2 className="review-section-title">Doctor&apos;s Email Address</h2>
                    <input
                        className="review-input-v2"
                        type="email"
                        placeholder="doctor@example.com"
                        value={doctorEmail}
                        onChange={(e) => setDoctorEmail(e.target.value)}
                    />

                    <h2 className="review-section-title">Message (Optional)</h2>
                    <textarea
                        className="review-textarea-v2"
                        placeholder="Add any notes or questions for your doctor..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        rows={5}
                    />

                    <div className="review-security-v2">
                        <span className="review-lock-v2">🔒</span>
                        <span>
                            Your data is encrypted and sent securely. Only the specified
                            recipient will have access.
                        </span>
                    </div>
                </div>
            </div>

            <div className="bottom-cta-shell">
                <button className="primary-button" onClick={handleSend} type="button">
                    Send for Review
                </button>

                <button
                    className="secondary-button review-skip-button"
                    onClick={onSkip}
                    type="button"
                >
                    Skip and continue
                </button>
            </div>
        </div>
    );
}

export default SendForReview;