import { useState } from "react";
import { Head } from "@inertiajs/react";
import axios from "axios";
import UserDashboard from "./UserDashboard/UserDashboard";

const DetectCrop = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const GEMINI_API_KEY = "AIzaSyDkc4FKNaLScmTnC3zEIy4wJ5ygu-T802E"; // Replace with your actual API key

    const detectCrop = async () => {
        setLoading(true);
        setError(null);

        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;

                try {
                    // Step 1: Convert coordinates to a location name
                    const locationResponse = await axios.get(
                        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
                    );

                    const location =
                        locationResponse.data.address.city ||
                        locationResponse.data.address.town ||
                        locationResponse.data.address.village ||
                        locationResponse.data.address.county ||
                        "your location";

                    const month = new Date().toLocaleString("default", {
                        month: "long",
                    });

                    // Step 2: Create the AI prompt
                    const prompt = `I am in ${location}, and it is the month of ${month}. Based on your knowledge of this region, what crops are best suited for planting at this time? Consider climate, soil type, and general agricultural conditions.`;

                    // Step 3: Get AI response from Gemini API
                    const aiResponse = await axios.post(
                        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
                        {
                            contents: [{ parts: [{ text: prompt }] }],
                        },
                        {
                            headers: { "Content-Type": "application/json" },
                        }
                    );

                    // Extract text correctly from AI response
                    const suggestedCrops =
                        aiResponse.data.candidates?.[0]?.content?.parts?.map(
                            (p) => p.text
                        ) || ["No data available"];

                    setData({
                        location,
                        month,
                        suggestedCrops,
                    });
                } catch (err) {
                    setError("Failed to fetch location or AI response.");
                } finally {
                    setLoading(false);
                }
            },
            () => {
                setError("Failed to retrieve location.");
                setLoading(false);
            }
        );
    };
    return (
        <div className="bg-gray-100">
            <Head>
                <title>Join Cooperative</title>
            </Head>
            <UserDashboard>
                <Head title="Crop Detection" />
                <h1 className="text-2xl font-bold mb-4">
                    Detect Best Crop to Plant
                </h1>
                <button
                    onClick={detectCrop}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg"
                    disabled={loading}
                >
                    {loading ? "Detecting..." : "Detect Crop"}
                </button>

                {error && <p className="text-red-500 mt-4">{error}</p>}

                {data && (
                    <div className="mt-6 p-4 bg-white shadow-lg rounded-lg w-2/3">
                        <h2 className="text-xl font-semibold">
                            Crop Suggestion Report
                        </h2>
                        <p>
                            <strong>Location:</strong> {data.location}
                        </p>
                        <p>
                            <strong>Month:</strong> {data.month}
                        </p>
                        <h3 className="text-lg font-semibold mt-4">
                            Suggested Crops:
                        </h3>
                        <ul className="list-disc ml-5">
                            {data.suggestedCrops.map((crop, index) => (
                                <li key={index}>{crop}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </UserDashboard>
        </div>
    );
};

export default DetectCrop;
