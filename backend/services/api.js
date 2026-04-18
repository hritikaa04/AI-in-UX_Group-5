export async function generatePlan(payload) {
    try {
        const response = await fetch("http://127.0.0.1:8000/generate-plan", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
        });

        const text = await response.text();

        if (!response.ok) {
            console.error("❌ BACKEND ERROR STATUS:", response.status);
            console.error("❌ BACKEND ERROR BODY:", text);
            throw new Error(text);
        }

        return JSON.parse(text);
    } catch (err) {
        console.error("🔥 FETCH FAILED:", err);
        throw err;
    }
}