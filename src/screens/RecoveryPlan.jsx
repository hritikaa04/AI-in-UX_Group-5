import { useMemo, useState } from "react";

function RecoveryPlan({ data, onSeeReasoning, onSendForApproval }) {
    const [activeTab, setActiveTab] = useState("workout");
    const [openSection, setOpenSection] = useState(0);

    const profile = data?.profile_summary || {};
    const plan = data?.plan || [];

    const grouped = useMemo(() => {
        if (!plan.length) return [];

        const groups = [
            {
                title: "Foundation & Mobility",
                items: plan.slice(0, 2),
            },
            {
                title: "Base Recovery",
                items: plan.slice(2, 4),
            },
            {
                title: "Strength Building",
                items: plan.slice(4),
            },
        ];

        return groups.filter((g) => g.items.length > 0);
    }, [plan]);

    const dietItems = [
        "Prioritize protein in each meal for recovery support.",
        "Stay hydrated throughout the day.",
        "Include anti-inflammatory foods like fruits, vegetables, and omega-3 sources.",
        "Avoid skipping meals during recovery weeks.",
    ];

    const restItems = [
        "Aim for 7–9 hours of sleep each night.",
        "Take rest seriously on high-fatigue days.",
        "Stop exercises if pain sharply increases.",
        "Use light stretching or walking for active recovery when needed.",
    ];

    return (
        <div className="screen mobile-screen plan-reference">
            <div className="screen-scroll scroll-grow">
                <div className="screen-section plan-pad">
                    <h1 className="plan-main-title">Your Recovery Plan</h1>
                    <p className="plan-main-subtitle">
                        Personalized for {profile.condition || "injury"} recovery
                    </p>
                </div>

                <div className="divider-line" />

                <div className="screen-section plan-pad">
                    <div className="tab-row">
                        {["workout", "diet", "rest"].map((tab) => (
                            <button
                                key={tab}
                                className={activeTab === tab ? "tab-pill active" : "tab-pill"}
                                onClick={() => setActiveTab(tab)}
                                type="button"
                            >
                                {tab[0].toUpperCase() + tab.slice(1)}
                            </button>
                        ))}
                    </div>

                    {activeTab === "workout" && (
                        <>
                            <button
                                className="reason-card"
                                onClick={onSeeReasoning}
                                type="button"
                            >
                                <div className="reason-icon">i</div>
                                <div className="reason-copy">
                                    <p className="reason-title">Why this plan works</p>
                                    <p className="reason-subtitle">
                                        View AI reasoning and exercise details
                                    </p>
                                </div>
                                <div className="reason-arrow">›</div>
                            </button>

                            {grouped.map((section, idx) => {
                                const isOpen = openSection === idx;

                                return (
                                    <div key={section.title} className="module-card">
                                        <button
                                            className="module-head"
                                            onClick={() => setOpenSection(isOpen ? -1 : idx)}
                                            type="button"
                                        >
                                            <div className="module-index">{idx + 1}</div>

                                            <div className="module-copy">
                                                <p className="module-title">{section.title}</p>
                                                <p className="module-subtitle">
                                                    {section.items.length}{" "}
                                                    {section.items.length === 1 ? "exercise" : "exercises"}
                                                </p>
                                            </div>

                                            <div className="module-caret">
                                                {isOpen ? "⌃" : "⌄"}
                                            </div>
                                        </button>

                                        {isOpen && (
                                            <div className="exercise-stack">
                                                {section.items.map((exercise, exerciseIdx) => (
                                                    <div
                                                        className="exercise-card"
                                                        key={`${section.title}-${exerciseIdx}`}
                                                    >
                                                        <div className="exercise-top">
                                                            <div className="exercise-copy">
                                                                <p className="exercise-name">{exercise.exercise}</p>
                                                                <p className="exercise-submeta">
                                                                    {exercise.sets} × {exercise.reps}
                                                                </p>
                                                            </div>
                                                            <span className="difficulty-pill">Easy</span>
                                                        </div>

                                                        <div className="exercise-meta">
                                                            <span>⏱ {exercise.duration}</span>
                                                            <span>•</span>
                                                            <span>Rest: {exercise.rest}</span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </>
                    )}

                    {activeTab === "diet" && (
                        <div className="meta-card fixed-plan-card">
                            <p className="meta-title">Diet guidance</p>
                            {dietItems.map((item) => (
                                <p key={item} className="meta-copy">
                                    • {item}
                                </p>
                            ))}
                        </div>
                    )}

                    {activeTab === "rest" && (
                        <div className="meta-card fixed-plan-card">
                            <p className="meta-title">Rest guidance</p>
                            {restItems.map((item) => (
                                <p key={item} className="meta-copy">
                                    • {item}
                                </p>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="plan-footer">
                <button className="primary-button" type="button">
                    Start Day 1
                </button>

                <button
                    className="secondary-button review-link-button"
                    type="button"
                    onClick={onSendForApproval}
                >
                    Send to doctor for approval
                </button>

                <div className="bottom-nav-ref">
                    <div className="bottom-nav-item-ref active">
                        <span>∿</span>
                        <small>Recovery</small>
                    </div>
                    <div className="bottom-nav-item-ref">
                        <span>⌘</span>
                        <small>Workouts</small>
                    </div>
                    <div className="bottom-nav-item-ref">
                        <span>◌</span>
                        <small>Companion</small>
                    </div>
                    <div className="bottom-nav-item-ref">
                        <span>↗</span>
                        <small>Progress</small>
                    </div>
                    <div className="bottom-nav-item-ref">
                        <span>◠</span>
                        <small>Profile</small>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RecoveryPlan;