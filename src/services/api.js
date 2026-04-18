export async function generatePlan(data) {
    console.log("FRONTEND PAYLOAD SENT TO BACKEND:", data);

    const response = await fetch("http://127.0.0.1:8000/generate-plan", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const responseText = await response.text();
    console.log("RAW BACKEND RESPONSE:", responseText);

    if (!response.ok) {
        throw new Error(`Failed to generate plan: ${response.status} ${responseText}`);
    }

    return JSON.parse(responseText);
}