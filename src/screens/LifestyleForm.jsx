function LifestyleForm({ formData, updateFormData, onNext, onBack, loading }) {
    const activityLevels = [
        { label: "Sedentary", value: "sedentary" },
        { label: "Lightly Active", value: "lightly active" },
        { label: "Moderately Active", value: "moderately active" },
        { label: "Very Active", value: "very active" },
    ];

    const fitnessLevels = [
        { label: "Beginner", value: "beginner" },
        { label: "Intermediate", value: "intermediate" },
        { label: "Advanced", value: "advanced" },
    ];

    const equipmentOptions = [
        { label: "None", value: "none" },
        { label: "Basic", value: "basic" },
        { label: "Full Gym", value: "full gym" },
    ];

    const workoutDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const sessionOptions = [
        { label: "15-30 min", value: 20 },
        { label: "30-45 min", value: 35 },
        { label: "45-60 min", value: 50 },
        { label: "60+ min", value: 65 },
    ];

    const locationOptions = [
        { label: "Home", value: "home" },
        { label: "Gym", value: "gym" },
        { label: "Clinic", value: "clinic" },
        { label: "Outdoors", value: "outdoors" },
    ];

    const toggleWorkoutDay = (day) => {
        const current = formData.selected_days || [];

        if (current.includes(day)) {
            const updated = current.filter((d) => d !== day);
            updateFormData({
                selected_days: updated,
                available_days: updated.length,
            });
        } else {
            const updated = [...current, day];
            updateFormData({
                selected_days: updated,
                available_days: updated.length,
            });
        }
    };

    const handleContinue = () => {
        if (!formData.age) {
            alert("Please enter your age");
            return;
        }

        if (!formData.activity_level) {
            alert("Please select your activity level");
            return;
        }

        if (!formData.fitness_level) {
            alert("Please select your fitness level");
            return;
        }

        if (!formData.environment_available?.length) {
            alert("Please select equipment available");
            return;
        }

        if (!formData.selected_days?.length) {
            alert("Please select at least one workout day");
            return;
        }

        if (!formData.session_duration) {
            alert("Please select a session duration");
            return;
        }

        if (!formData.workout_location) {
            alert("Please select a workout location");
            return;
        }

        onNext();
    };

    return (
        <div className="phone">
            <div className="intake-screen">
                <div className="header">
                    <span className="back" onClick={onBack}>←</span>
                    <p className="step">Step 4 of 5</p>
                </div>

                <h1>
                    Health &
                    <br />
                    Lifestyle Data
                </h1>
                <p className="subtitle">Help us personalize your recovery plan</p>

                <h2 className="section-label">Age</h2>
                <input
                    className="specify-input"
                    type="number"
                    placeholder="Enter your age"
                    value={formData.age || ""}
                    onChange={(e) =>
                        updateFormData({
                            age: e.target.value ? Number(e.target.value) : "",
                        })
                    }
                />

                <h2 className="section-label">Current Activity Level</h2>
                <div className="chips">
                    {activityLevels.map((item) => (
                        <button
                            key={item.value}
                            className={formData.activity_level === item.value ? "chip active" : "chip"}
                            onClick={() => updateFormData({ activity_level: item.value })}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">Fitness Level</h2>
                <div className="chips">
                    {fitnessLevels.map((item) => (
                        <button
                            key={item.value}
                            className={formData.fitness_level === item.value ? "chip active" : "chip"}
                            onClick={() => updateFormData({ fitness_level: item.value })}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">Equipment Available</h2>
                <div className="chips">
                    {equipmentOptions.map((item) => (
                        <button
                            key={item.value}
                            className={
                                formData.environment_available?.includes(item.value)
                                    ? "chip active"
                                    : "chip"
                            }
                            onClick={() =>
                                updateFormData({ environment_available: [item.value] })
                            }
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">Available Workout Days</h2>
                <div className="chips">
                    {workoutDays.map((day) => (
                        <button
                            key={day}
                            className={
                                formData.selected_days?.includes(day) ? "chip active" : "chip"
                            }
                            onClick={() => toggleWorkoutDay(day)}
                        >
                            {day}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">Time Per Session</h2>
                <div className="chips">
                    {sessionOptions.map((item) => (
                        <button
                            key={item.label}
                            className={formData.session_label === item.label ? "chip active" : "chip"}
                            onClick={() =>
                                updateFormData({
                                    session_label: item.label,
                                    session_duration: item.value,
                                })
                            }
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <h2 className="section-label">Workout Location</h2>
                <div className="chips">
                    {locationOptions.map((item) => (
                        <button
                            key={item.value}
                            className={formData.workout_location === item.value ? "chip active" : "chip"}
                            onClick={() => updateFormData({ workout_location: item.value })}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                <button className="continue-btn" onClick={handleContinue} disabled={loading}>
                    {loading ? "Generating..." : "Continue"}
                </button>
            </div>
        </div>
    );
}

export default LifestyleForm;