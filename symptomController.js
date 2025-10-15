// controllers/symptomController.js

export const analyzeSymptoms = async (req, res) => {
  try {
    let { symptoms } = req.body;

    if (!symptoms) {
      return res.status(400).json({ error: "No symptoms provided" });
    }

    // Convert text to an array
    if (typeof symptoms === "string") {
      symptoms = symptoms
        .toLowerCase()
        .replace(/[^\w\s,]/g, "")
        .split(/[\s,]+/)
        .filter(Boolean);
    }

    const symptomData = {
      fever: ["Flu", "COVID-19", "Typhoid"],
      cough: ["Common Cold", "Bronchitis", "Asthma"],
      headache: ["Migraine", "Tension Headache", "Sinusitis"],
      fatigue: ["Anemia", "Thyroid Disorder", "Depression"],
      sore_throat: ["Tonsillitis", "Strep Throat", "Cold"],
      cold: ["Flu", "Common Cold", "Sinusitis"],
      nausea: ["Food Poisoning", "Gastritis", "Migraine"],
      chest_pain: ["Heart Disease", "Anxiety", "GERD"],
      dizziness: ["Low Blood Pressure", "Vertigo", "Dehydration"]
    };

    let possibleDiseases = [];

    symptoms.forEach(symptom => {
      const key = symptom.replace(" ", "_").toLowerCase();
      const diseases = symptomData[key];
      if (diseases) possibleDiseases.push(...diseases);
    });

    if (possibleDiseases.length === 0) {
      return res.json({ message: "No clear diagnosis. Please consult a doctor." });
    }

    possibleDiseases = [...new Set(possibleDiseases)];

    res.json({
      symptoms,
      possibleDiseases,
      note: "Offline analysis - this is a basic prediction. Consult a healthcare professional."
    });

  } catch (error) {
    console.error("Offline mode error:", error);
    res.status(500).json({ error: "Something went wrong in offline mode." });
  }
};
