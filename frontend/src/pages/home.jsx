import { useState } from "react";

function App() {
    const [formData, setFormData] = useState({
        cropType: "",
        soilType: "",
        ph: "",
        potassium: "",
        phosphorus: "",
        sunlight: "",
        temperature: "",
        humidity: "",
    });

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validateForm = () => {
        for (let key in formData) {
            if (formData[key] === "") {
                return false;
            }
        }
        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setResult(null);

        if (!validateForm()) {
            setError("⚠️ Please fill all fields before submitting.");
            return;
        }

        setLoading(true);

        const payload = {
            "Crop type": formData.cropType,
            "PH Value": Number(formData.ph),
            "Potassium (ppm)": Number(formData.potassium),
            "Phosphorus (ppm)": Number(formData.phosphorus),
            "Soil Type": formData.soilType,
            "Sunlight Hours": Number(formData.sunlight),
            "Temperature (°C)": Number(formData.temperature),
            "Humidity (%)": Number(formData.humidity),
        };

        try {
            const res = await fetch("http://127.0.0.1:5000/predict", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || "Prediction failed.");
            } else {
                setResult(data);
            }

        } catch (err) {
            setError("Server connection error.");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-green-400 to-lime-300 flex items-center justify-center p-6">

            <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-4xl border border-white/40">

                <h1 className="text-4xl font-bold text-center text-emerald-700 mb-2">
                    🌿 Smart Plant Growth Predictor
                </h1>

                <p className="text-center text-gray-600 mb-8">
                    Enter soil and climate data to predict plant growth performance
                </p>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-xl text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">

                    <Select label="Crop Type" name="cropType" value={formData.cropType} onChange={handleChange}
                        options={["Bean", "Tomato", "Brinjal", "Cabbage"]} />

                    <Input label="Phosphorus (ppm)" name="phosphorus"  value={formData.phosphorus} onChange={handleChange} placeholder="e.g. 92.9" />

                    <Select label="Soil Type" name="soilType" value={formData.soilType} onChange={handleChange}
                        options={["Well-drained", "Loamy soil", "Sandy clay loam", "Clay", "Clay loam", "Sandy"]} />

                    

                    <Input label="PH Value" name="ph" value={formData.ph} onChange={handleChange} placeholder="e.g. 6.5"/>

                    <Input label="Temperature (°C)" name="temperature" value={formData.temperature} onChange={handleChange} placeholder="e.g. 25"/>

                    <Input label="Potassium (ppm)" name="potassium" value={formData.potassium} onChange={handleChange} placeholder="e.g. 250" />

                    <Input label="Humidity (%)" name="humidity" value={formData.humidity} onChange={handleChange} placeholder="e.g. 20"/>

                    <Input label="Sunlight Hours" name="sunlight" value={formData.sunlight} onChange={handleChange} placeholder="e.g. 8"/>

                    <button
                        type="submit"
                        className="col-span-2 bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                        {loading ? "Analyzing..." : "🚀 Predict Growth"}
                    </button>
                </form>
{result && (
    <div
        className={`mt-10 p-6 rounded-2xl shadow-inner transition-all duration-500
        ${result.prediction === "Good Growth"
                ? "bg-gradient-to-r from-emerald-100 to-green-200"
                : "bg-gradient-to-r from-red-100 to-rose-200"
            }`}
    >
        <h2
            className={`text-2xl font-bold mb-2
            ${result.prediction === "Good Growth"
                    ? "text-emerald-800"
                    : "text-red-700"
                }`}
        >
            🌾 Prediction: {result.prediction}
        </h2>

        {result.confidence !== "N/A" && (
            <>
                <div className="w-full bg-white rounded-full h-4 mt-4">
                    <div
                        className={`h-4 rounded-full transition-all duration-500
                        ${result.prediction === "Good Growth"
                                ? "bg-emerald-600"
                                : "bg-red-600"
                            }`}
                        style={{ width: `${parseFloat(result.confidence) * 100}%` }}
                    ></div>
                </div>

                <p
                    className={`mt-2 text-sm
                    ${result.prediction === "Good Growth"
                            ? "text-gray-700"
                            : "text-red-700 font-semibold"
                        }`}
                >
                    Confidence Score: {result.confidence}
                </p>
            </>
        )}
    </div>
)}
            </div>
        </div>
    );
}

function Input({ label, name, value, onChange,placeholder }) {
    return (
        <div>
            <label className="block text-sm mb-1">{label}</label>
            <input
                type="number"
                name={name}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                required
                className="w-full border rounded-md p-2"
            />
        </div>
    );
}

function Select({ label, name, value, onChange, options }) {
    return (
        <div>
            <label className="block text-sm mb-1">{label}</label>
            <select
                name={name}
                value={value}
                onChange={onChange}
                required
                className="w-full border rounded-md p-2"
            >
                <option value="">Select {label}</option>
                {options.map((opt, i) => (
                    <option key={i} value={opt}>{opt}</option>
                ))}
            </select>
        </div>
    );
}

export default App;
