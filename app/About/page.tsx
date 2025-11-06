"use client";

export default function About() {
  const diseases = [
    {
      name: "Aeromoniasis",
      category: "Bacterial Disease",
      danger: "⚠️ Dangerous",
      details: {
        what: "Fish develop ulcers, swollen abdomen, fin rot, or internal bleeding.",
        cause: "Caused by Aeromonas hydrophila, a bacteria that infects stressed or injured fish in dirty or overcrowded tanks.",
        risk: "Fast-spreading infection that can be fatal if untreated.",
        prevention: "Keep water clean, avoid overcrowding, prevent injuries, and feed properly.",
        treatment: "Administer antibiotics early and improve overall water quality.",
      },
    },
    {
      name: "Bacterial Gill Disease",
      category: "Bacterial Disease",
      danger: "⚠️ Dangerous",
      details: {
        what: "Gills swell and produce excess mucus, making it difficult for fish to breathe.",
        cause: "Flavobacterium bacteria thrive in poor water quality and low oxygen conditions.",
        risk: "Fish may suffocate quickly if untreated.",
        prevention: "Maintain strong filtration and aeration, and avoid overcrowding.",
        treatment: "Use medicated water baths and correct water parameters.",
      },
    },
    {
      name: "Bacterial Red Disease",
      category: "Bacterial Disease",
      danger: "🟠 Moderately Dangerous",
      details: {
        what: "Red streaks or patches appear on the skin, fins, or mouth.",
        cause: "Stress or injury allows Aeromonas or Pseudomonas bacteria to infect.",
        risk: "Untreated infections can lead to organ failure and death.",
        prevention: "Maintain clean tanks, reduce handling stress, and avoid sharp decorations.",
        treatment: "Apply antibiotics and ensure proper filtration and hygiene.",
      },
    },
    {
      name: "Saprolegniasis",
      category: "Fungal Disease",
      danger: "🟢 Not Immediately Dangerous",
      details: {
        what: "White or grey cotton-like fungal patches appear on the skin or fins.",
        cause: "Saprolegnia fungi infect damaged or weak fish, especially in cold or dirty water.",
        risk: "Progressive infections can weaken or kill stressed fish.",
        prevention: "Maintain warm, clean water and treat injuries promptly.",
        treatment: "Use salt baths, antifungal medications, and clean tanks thoroughly.",
      },
    },
    {
      name: "Parasitic Infections",
      category: "Parasitic Disease",
      danger: "🟠 Moderately Dangerous",
      details: {
        what: "Fish scratch themselves, lose weight, breathe rapidly, or show visible parasites.",
        cause: "Lice, worms, or protozoa invade fish in poor or mixed tanks.",
        risk: "Highly contagious if left untreated.",
        prevention: "Quarantine new fish and maintain high water hygiene.",
        treatment: "Apply anti-parasitic medications, perform salt dips, or manually remove parasites.",
      },
    },
    {
      name: "White Tail Disease",
      category: "Viral Disease",
      danger: "🔴 Extremely Dangerous",
      details: {
        what: "Shrimp tails turn milky white, followed by paralysis and death.",
        cause: "A fast-spreading virus common in shrimp hatcheries and farms.",
        risk: "Can wipe out entire populations; no known cure.",
        prevention: "Use virus-free broodstock, sanitize all equipment, and never reuse infected water.",
        treatment: "No treatment available — only prevention.",
      },
    },
  ];

  return (
    <main className="relative min-h-screen text-white font-inter px-6 py-16 overflow-hidden">
      {/* Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/fish-bg.jpg')" }}
      />
      <div className="fixed inset-0 bg-white/500 backdrop-blur-sm" />

      {/* Header */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-orbitron mb-4 text-blue-400 drop-shadow-lg">
          🧬 Fish Disease Information
        </h1>
        <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
          AI meets aquaculture — learn how to identify, treat, and prevent the most common fish diseases.
          Knowledge is your first line of defense for a healthier, smarter farm.
        </p>
      </div>

      {/* Disease Cards */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col gap-10">
        {diseases.map((disease, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl hover:shadow-blue-500/30 transition-all duration-300 hover:scale-[1.02]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <h2 className="text-3xl font-orbitron text-blue-300 mb-2 sm:mb-0">
                {disease.name}
              </h2>
              <span className="text-sm text-gray-300 italic">
                {disease.category} —{" "}
                <span className="font-semibold">{disease.danger}</span>
              </span>
            </div>

            <div className="text-gray-300 leading-relaxed space-y-2">
              <p>
                <span className="text-blue-400 font-semibold">Symptoms:</span>{" "}
                {disease.details.what}
              </p>
              <p>
                <span className="text-cyan-400 font-semibold">Cause:</span>{" "}
                {disease.details.cause}
              </p>
              <p>
                <span className="text-red-400 font-semibold">Risk:</span>{" "}
                {disease.details.risk}
              </p>
              <p>
                <span className="text-green-400 font-semibold">Treatment:</span>{" "}
                {disease.details.treatment}
              </p>
              <p>
                <span className="text-yellow-400 font-semibold">Prevention:</span>{" "}
                {disease.details.prevention}
              </p>
            </div>
          </div>
        ))}

        {/* 🌊 Global Prevention Tips */}
        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl mt-8 animate-fade-in">
          <h2 className="text-3xl font-orbitron text-green-400 mb-4 text-center">
            🌿 General Prevention Tips
          </h2>
          <ul className="list-disc list-inside text-gray-300 leading-relaxed space-y-2 text-left max-w-3xl mx-auto">
            <li>Maintain consistent water quality and temperature levels.</li>
            <li>Quarantine new fish before introducing them to the main tank.</li>
            <li>Feed a balanced, nutrient-rich diet to strengthen immunity.</li>
            <li>Clean tanks and equipment regularly to prevent pathogen buildup.</li>
            <li>Observe fish behavior daily — early detection saves lives.</li>
            <li>Use AI analysis tools for early diagnosis and data-driven insights.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
