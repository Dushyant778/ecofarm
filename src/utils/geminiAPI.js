/**
 * Google Gemini AI & Agricultural Intelligence Service for EcoFarm
 * Handles agricultural Q&A, Multimodal Plant Disease Vision Analysis, and Offline Agronomy Knowledge Base
 */

// Read the default key from environment variables (must use direct process.env.VAR_NAME for Parcel 2 static inlining).
const ENV_GEMINI_API_KEY =
    process.env.REACT_APP_GEMINI_API_KEY ||
    process.env.GEMINI_API_KEY ||
    "";

const GEMINI_STORAGE_KEY = "ecofarm_gemini_api_key";

export function getStoredGeminiApiKey() {
    try {
        if (typeof window !== "undefined" && window.localStorage) {
            return (window.localStorage.getItem(GEMINI_STORAGE_KEY) || "").trim();
        }
    } catch {
        // ignore storage errors
    }
    return "";
}

export function setStoredGeminiApiKey(key) {
    try {
        if (typeof window !== "undefined" && window.localStorage) {
            const cleaned = (key || "").trim();
            if (cleaned) {
                window.localStorage.setItem(GEMINI_STORAGE_KEY, cleaned);
            } else {
                window.localStorage.removeItem(GEMINI_STORAGE_KEY);
            }
        }
    } catch {
        // ignore storage errors
    }
}

export function clearStoredGeminiApiKey() {
    setStoredGeminiApiKey("");
}

export function getActiveGeminiApiKey(overrideKey = "") {
    return (overrideKey || getStoredGeminiApiKey() || ENV_GEMINI_API_KEY || "").trim();
}

export function getGeminiKeySource() {
    if (getStoredGeminiApiKey()) return "browser";
    if (ENV_GEMINI_API_KEY) return "env";
    return "none";
}

// Pre-compiled comprehensive plant pathology knowledge base for offline resilience
export const OFFLINE_DISEASE_DATABASE = {
    "tomato_early_blight": {
        name: "Early Blight (Alternaria solani)",
        hindiName: "अगेती झुलसा (टमाटर)",
        crop: "Tomato",
        confidence: 96,
        severity: "Moderate",
        symptoms: [
            "Concentric dark brown rings ('target board' pattern) on older lower leaves.",
            "Yellowing (chlorosis) halo around brown spots.",
            "Premature defoliation starting from the base of the plant.",
            "Dark sunken lesions near fruit stems."
        ],
        organicRemedies: [
            "Spray Neem Seed Kernel Extract (NSKE 5%) or cold-pressed Neem Oil (5ml/L) with soap emulsifier every 7 days.",
            "Apply bio-fungicide *Trichoderma viride* or *Pseudomonas fluorescens* @ 5g/L on foliage and soil drench.",
            "Prune infected bottom leaves and burn/destroy them away from the field (do not compost).",
            "Mulch soil around plants with straw to prevent fungal spores from splashing up during rain or irrigation."
        ],
        chemicalTreatments: [
            "Preventive: Spray Mancozeb 75% WP @ 2.5 g/L or Chlorothalonil 75% WP @ 2 g/L.",
            "Curative: Spray Azoxystrobin 18.2% + Difenoconazole 11.4% SC (Amistar Top) @ 1 ml/L or Hexaconazole 5% SC @ 2 ml/L.",
            "Withholding Period: Wait 7 days after spraying before harvesting tomatoes."
        ],
        prevention: [
            "Follow 3-year crop rotation avoiding Solanaceae family (potato, eggplant, pepper).",
            "Maintain wide plant spacing (60cm x 45cm) for air circulation.",
            "Use drip irrigation rather than overhead sprinklers to keep foliage dry."
        ]
    },
    "tomato_late_blight": {
        name: "Late Blight (Phytophthora infestans)",
        hindiName: "पछेती झुलसा (टमाटर/आलू)",
        crop: "Tomato / Potato",
        confidence: 97,
        severity: "Severe",
        symptoms: [
            "Water-soaked dark lesions on leaves that rapidly enlarge into dark brown papery spots.",
            "White velvety fungal growth on the underside of leaves during humid/foggy mornings.",
            "Firm brown rot on green or ripening tomatoes.",
            "Rapid collapse and browning of entire plant canopy ('burnt' field appearance)."
        ],
        organicRemedies: [
            "Apply Bordeaux Mixture (1% copper sulfate + 1% slaked lime) immediately.",
            "Foliar spray of sour buttermilk (Chhach/Lassi @ 50ml/L fermented with copper wire for 4 days).",
            "Destroy severely infected plants to halt airborne spore spread to neighboring rows."
        ],
        chemicalTreatments: [
            "Prophylactic/Early: Cymoxanil 8% + Mancozeb 64% WP (Curzate) @ 2.5 g/L.",
            "Systemic Curative: Metalaxyl-M 4% + Mancozeb 64% WP (Ridomil Gold) @ 2.5 g/L or Dimethomorph 50% WP @ 1 g/L.",
            "Safety: Spray in early morning with proper PPE mask; avoid spraying during rain."
        ],
        prevention: [
            "Plant certified disease-resistant hybrid seeds.",
            "Avoid planting adjacent to potato fields.",
            "Ensure excellent field drainage to prevent standing water."
        ]
    },
    "potato_early_blight": {
        name: "Early Blight of Potato",
        hindiName: "आलू का अगेती झुलसा",
        crop: "Potato",
        confidence: 95,
        severity: "Moderate",
        symptoms: [
            "Brown angular spots with concentric target-like rings on lower foliage.",
            "Yellowing and drying of leaf margins."
        ],
        organicRemedies: [
            "Spray *Trichoderma harzianum* @ 5g/L water.",
            "Neem oil spray (3000 ppm) @ 3-5 ml/L of water."
        ],
        chemicalTreatments: [
            "Spray Mancozeb 75% WP @ 2.5 kg/ha or Propineb 70% WP @ 2 g/L."
        ],
        prevention: ["Healthy certified seed tubers", "Adequate potassium fertilization"]
    },
    "rice_blast": {
        name: "Rice Blast (Magnaporthe oryzae)",
        hindiName: "धान का झोंका रोग (ब्लास्ट)",
        crop: "Rice / Paddy",
        confidence: 98,
        severity: "Severe",
        symptoms: [
            "Spindle/diamond-shaped lesions with greyish center and reddish-brown borders on leaf blades.",
            "Neck blast: Blackened rotten node at base of panicle causing empty white heads (chaffy grain).",
            "Collapsing nodes with dark brown necrotic rings."
        ],
        organicRemedies: [
            "Seed treatment with *Pseudomonas fluorescens* @ 10g/kg seed before nursery sowing.",
            "Foliar spray with cow urine (10%) + neem leaf extract (5%) at tillering stage."
        ],
        chemicalTreatments: [
            "Spray Tricyclazole 75% WP (Beam) @ 0.6 g/L or Isoprothiolane 40% EC @ 1.5 ml/L.",
            "Alternate with Kasugamycin 3% SL @ 2.5 ml/L at first sign of leaf lesions."
        ],
        prevention: [
            "Avoid excessive split doses of urea (high nitrogen increases blast susceptibility).",
            "Maintain standing water layer in paddy field during vulnerable tillering stages."
        ]
    },
    "wheat_rust": {
        name: "Yellow / Brown Stripe Rust (Puccinia striiformis)",
        hindiName: "गेहूं का पीला / भूरा रतुआ",
        crop: "Wheat",
        confidence: 95,
        severity: "Moderate to Severe",
        symptoms: [
            "Bright yellow/orange powdery pustules arranged in parallel stripes along leaf veins.",
            "Yellow powder stains clothes/hands when walking through the field.",
            "Premature leaf drying leading to shriveled grains."
        ],
        organicRemedies: [
            "Foliar spray of 5% raw cow milk dilution (forms natural biofilm against powdery spores).",
            "Remove alternate host weeds (*Berberis* species) from borders."
        ],
        chemicalTreatments: [
            "Spray Propiconazole 25% EC (Tilt) @ 1 ml/L or Tebuconazole 25.9% EC @ 1.25 ml/L at initial appearance.",
            "Single timely spray saves 20-30% grain weight loss."
        ],
        prevention: [
            "Sow rust-resistant recommended wheat varieties (e.g., HD-2967, HD-3086, DBW-187, DBW-222).",
            "Timely sowing in November before winter fog peaks."
        ]
    },
    "cotton_leaf_curl": {
        name: "Cotton Leaf Curl Virus (CLCuV)",
        hindiName: "कपास का पत्ता मरोड़ रोग",
        crop: "Cotton",
        confidence: 94,
        severity: "Severe",
        symptoms: [
            "Upward or downward curling and thickening of young leaves.",
            "Thickening of leaf veins with leaf-like enations on undersides.",
            "Stunted plant growth with reduced boll formation."
        ],
        organicRemedies: [
            "Install yellow sticky traps (25 traps/acre) to monitor and catch Whitefly vector.",
            "Spray Neem oil (10,000 ppm) @ 2 ml/L to deter whiteflies.",
            "Spray Verticillium lecanii (bio-insecticide) @ 5g/L."
        ],
        chemicalTreatments: [
            "Control Whitefly vector: Spray Diafenthiuron 50% WP @ 1.2 g/L or Pyriproxyfen 10% EC @ 2 ml/L or Dinotefuran 20% SG @ 0.5 g/L."
        ],
        prevention: [
            "Sow CLCuV tolerant hybrid varieties.",
            "Eradicate weed hosts (*Parthenium*, *Abutilon*) around field boundaries."
        ]
    },
    "sugarcane_red_rot": {
        name: "Red Rot of Sugarcane (Colletotrichum falcatum)",
        hindiName: "गन्ने का लाल सड़न रोग (कैंसर)",
        crop: "Sugarcane",
        confidence: 97,
        severity: "Severe",
        symptoms: [
            "Third or fourth leaf from top shows yellowing and wilting of crown.",
            "Splitting cane reveals longitudinal red discoloration with white cross-wise patches.",
            "Acidic alcoholic/fermentation smell from affected split cane."
        ],
        organicRemedies: [
            "Sett treatment with *Trichoderma viride* @ 10g/L for 30 minutes before planting.",
            "Up-root and burn affected clumps immediately."
        ],
        chemicalTreatments: [
            "Sett dip treatment with Carbendazim 50% WP @ 2g/L or Thiophanate Methyl 70% WP @ 1.5 g/L for 15 minutes before sowing."
        ],
        prevention: [
            "Use certified disease-free setts from hot-water treated nurseries.",
            "Avoid ratoon cropping in infected fields; practice 2-year paddy rotation."
        ]
    },
    "general_healthy": {
        name: "Healthy Foliage (No Significant Disease Detected)",
        hindiName: "पौधा स्वस्थ है (कोई मुख्य रोग नहीं मिला)",
        crop: "Crops General",
        confidence: 98,
        severity: "None",
        symptoms: [
            "Vibrant green leaf coloration with uniform turgidity.",
            "No necrotic spots, powdery mildew, or insect damage observed.",
            "Active healthy vascular structure."
        ],
        organicRemedies: [
            "Maintain regular growth by foliar spray of Panchagavya (3%) or Seaweed extract (2 ml/L) once every 15 days.",
            "Apply vermicompost / well-rotted FYM to soil root zone."
        ],
        chemicalTreatments: [
            "No chemical fungicides or bactericides required.",
            "Foliar spray of water-soluble 19:19:19 (NPK) @ 5g/L if vegetative growth is slow."
        ],
        prevention: [
            "Maintain optimal moisture and weed-free field conditions."
        ]
    }
};

/**
 * Direct Gemini REST generator with fallback models and structured error reporting
 */
async function callGeminiREST(contents, generationConfig = {}, options = {}) {
    const apiKey = getActiveGeminiApiKey(options.apiKey);
    if (!apiKey) {
        const err = new Error("AI service is temporarily unavailable.");
        err.status = 401;
        throw err;
    }

    const models = options.models || [
        "gemini-3.5-flash",
        "gemini-3.5-flash-lite",
        "gemini-3-flash-preview",
        "gemini-flash-latest"
    ];

    let lastError = null;

    for (const model of models) {
        try {
            const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
            const res = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    contents: contents,
                    generationConfig: {
                        temperature: 0.4,
                        maxOutputTokens: 2048,
                        ...generationConfig
                    }
                })
            });

            if (res.ok) {
                const data = await res.json();
                const parts = data.candidates?.[0]?.content?.parts || [];
                const textPart = parts.find((p) => p.text && !p.thought) || parts.find((p) => p.text);
                const text = textPart?.text;
                if (text) {
                    if (options.returnMeta) {
                        return { text, modelUsed: data.modelVersion || model, rawApiResponse: data };
                    }
                    return text;
                }
                const blockReason = data.candidates?.[0]?.finishReason || data.promptFeedback?.blockReason;
                lastError = new Error(`Model ${model} returned empty output${blockReason ? ` (${blockReason})` : ""}.`);
            } else {
                const errData = await res.json().catch(() => ({}));
                const apiMsg = errData?.error?.message || `HTTP ${res.status} ${res.statusText}`;
                const err = new Error(`Gemini API (${res.status}): ${apiMsg}`);
                err.status = res.status;
                err.model = model;
                lastError = err;
                console.warn(`Model ${model} returned:`, errData);

                // Stop retrying other models if the API key itself is unauthorized/invalid
                if (res.status === 401 || res.status === 403 || apiMsg.toLowerCase().includes("api key")) {
                    throw err;
                }
            }
        } catch (e) {
            console.warn(`Gemini call for ${model} failed:`, e);
            lastError = e;
            if (e?.status === 401 || e?.status === 403 || (e?.message && e.message.toLowerCase().includes("api key"))) {
                throw e;
            }
        }
    }

    throw lastError || new Error("All Gemini models were unavailable");
}

/**
 * Validate a Gemini API key by making a lightweight generateContent call
 */
export async function testGeminiApiKey(apiKey = "") {
    const key = getActiveGeminiApiKey(apiKey);
    if (!key) {
        return { ok: false, status: 400, message: "API key is empty." };
    }
    try {
        const res = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": key
                },
                body: JSON.stringify({
                    contents: [{ role: "user", parts: [{ text: "OK" }] }],
                    generationConfig: { maxOutputTokens: 4 }
                })
            }
        );
        if (res.ok) {
            return { ok: true, status: 200, message: "Gemini API key verified and ready (gemini-3.5-flash-lite)." };
        }
        const errData = await res.json().catch(() => ({}));
        return {
            ok: false,
            status: res.status,
            message: errData?.error?.message || `API rejected key (HTTP ${res.status})`
        };
    } catch (err) {
        return { ok: false, status: 0, message: err.message || "Network error while verifying key." };
    }
}

/**
 * Extract mimeType and base64 payload from a data URL (or fetch remote URL to base64)
 */
async function resolveImagePayload(imageInput) {
    if (!imageInput || typeof imageInput !== "string") {
        throw new Error("No image provided for diagnosis.");
    }

    const dataUrlMatch = imageInput.match(/^data:([^;]+);base64,(.+)$/s);
    if (dataUrlMatch) {
        return {
            mimeType: dataUrlMatch[1] || "image/jpeg",
            base64Data: dataUrlMatch[2]
        };
    }

    if (imageInput.startsWith("http://") || imageInput.startsWith("https://")) {
        const res = await fetch(imageInput);
        if (!res.ok) {
            throw new Error(`Failed to load image URL for API analysis (HTTP ${res.status}).`);
        }
        const blob = await res.blob();
        const mimeType = blob.type && blob.type.startsWith("image/") ? blob.type : "image/jpeg";
        const base64Data = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = String(reader.result || "");
                const idx = result.indexOf(",");
                resolve(idx >= 0 ? result.slice(idx + 1) : result);
            };
            reader.onerror = () => reject(new Error("Failed to read image bytes."));
            reader.readAsDataURL(blob);
        });
        return { mimeType, base64Data };
    }

    // Raw base64 fallback
    return {
        mimeType: "image/jpeg",
        base64Data: imageInput
    };
}

/**
 * Analyze crop disease from an image (data URL, remote URL, or base64) via Gemini Vision API.
 * When strictApi is true (default), throws real API errors instead of returning mocked offline data.
 */
export async function analyzeCropDisease(imageInput, cropName = "", additionalNotes = "", options = {}) {
    const { strictApi = true, apiKey = "" } = options;

    try {
        if (imageInput && !imageInput.startsWith("sample_")) {
            const { mimeType, base64Data } = await resolveImagePayload(imageInput);

            const prompt = `You are a Chief Agricultural Scientist and Crop Pathologist specialized in Indian and global farming.
Analyze this crop leaf/plant image carefully and diagnose any disease, nutrient deficiency, or pest infection visible in the image.

Provide a structured JSON response ONLY (no markdown backticks, no text outside JSON) matching this exact format:
{
  "name": "Disease English Name with (Scientific Name)",
  "hindiName": "रोग का नाम (हिंदी में)",
  "crop": "Detected crop name (e.g. Tomato, Wheat, Rice, Cotton, Potato, Chilli, Maize)",
  "confidence": 95,
  "severity": "Mild" | "Moderate" | "Severe" | "None",
  "symptoms": [
    "Symptom bullet 1 describing visual cues seen in the image",
    "Symptom bullet 2"
  ],
  "organicRemedies": [
    "Organic remedy 1 with preparation details (e.g., Neem oil 5ml/L, Trichoderma, Buttermilk)",
    "Cultural field practice 2"
  ],
  "chemicalTreatments": [
    "Chemical active ingredient 1 with exact dosage per liter/acre (e.g., Mancozeb 75% WP @ 2.5g/L)",
    "Safety instructions & withholding period"
  ],
  "prevention": [
    "Seed treatment, spacing, or crop rotation preventative tip 1",
    "Field hygiene tip 2"
  ]
}

Crop Hint / Farmer Note: ${cropName || "Detect from image"} - ${additionalNotes || "None"}.
If the plant appears completely healthy, set severity to "None" and provide maintenance tips. If the image does not show a plant/leaf, clearly state that in "name" and "symptoms" and set severity to "None".`;

            const contents = [
                {
                    role: "user",
                    parts: [
                        { text: prompt },
                        {
                            inline_data: {
                                mime_type: mimeType,
                                data: base64Data
                            }
                        }
                    ]
                }
            ];

            const { text: rawResponse, modelUsed } = await callGeminiREST(
                contents,
                {
                    temperature: 0.3,
                    maxOutputTokens: 2048,
                    responseMimeType: "application/json"
                },
                { apiKey, returnMeta: true }
            );

            const cleaned = rawResponse.replace(/```json/gi, "").replace(/```/g, "").trim();
            const parsed = JSON.parse(cleaned);

            return {
                name: parsed.name || "Diagnosis Completed",
                hindiName: parsed.hindiName || "",
                crop: parsed.crop || cropName || "Detected Crop",
                confidence: typeof parsed.confidence === "number" ? parsed.confidence : 90,
                severity: parsed.severity || "Moderate",
                symptoms: Array.isArray(parsed.symptoms) ? parsed.symptoms : [],
                organicRemedies: Array.isArray(parsed.organicRemedies) ? parsed.organicRemedies : [],
                chemicalTreatments: Array.isArray(parsed.chemicalTreatments) ? parsed.chemicalTreatments : [],
                prevention: Array.isArray(parsed.prevention) ? parsed.prevention : [],
                source: "gemini_ai",
                modelUsed,
                rawJson: parsed,
                timestamp: new Date().toISOString()
            };
        }
    } catch (err) {
        console.warn("Gemini vision analysis failed:", err);
        if (strictApi) {
            throw err;
        }
    }

    if (strictApi) {
        throw new Error("A valid leaf image is required for diagnosis.");
    }

    // Intelligent Fallback Matcher (only used when strictApi is explicitly false)
    let matchedKey = "general_healthy";
    const lookupStr = (cropName + " " + additionalNotes + " " + imageInput).toLowerCase();

    if (lookupStr.includes("tomato") && (lookupStr.includes("late") || lookupStr.includes("blight"))) {
        matchedKey = "tomato_late_blight";
    } else if (lookupStr.includes("tomato") || lookupStr.includes("early")) {
        matchedKey = "tomato_early_blight";
    } else if (lookupStr.includes("potato") || lookupStr.includes("aaloo")) {
        matchedKey = "potato_early_blight";
    } else if (lookupStr.includes("rice") || lookupStr.includes("paddy") || lookupStr.includes("dhan") || lookupStr.includes("blast")) {
        matchedKey = "rice_blast";
    } else if (lookupStr.includes("wheat") || lookupStr.includes("gehun") || lookupStr.includes("rust")) {
        matchedKey = "wheat_rust";
    } else if (lookupStr.includes("cotton") || lookupStr.includes("kapas") || lookupStr.includes("curl")) {
        matchedKey = "cotton_leaf_curl";
    } else if (lookupStr.includes("sugar") || lookupStr.includes("ganna") || lookupStr.includes("rot")) {
        matchedKey = "sugarcane_red_rot";
    } else {
        matchedKey = "tomato_early_blight";
    }

    const fallbackData = OFFLINE_DISEASE_DATABASE[matchedKey] || OFFLINE_DISEASE_DATABASE["tomato_early_blight"];
    return {
        ...fallbackData,
        source: "offline_expert_engine",
        timestamp: new Date().toISOString()
    };
}

/**
 * Get AI response for agricultural questions using Google Gemini API
 */
export async function getAIResponse(question, language = "en", options = {}) {
    const { strictApi = false, returnMeta = false, history = [], apiKey = "" } = options;

    const langInstructions = {
        hi: "Reply in simple, helpful Hindi (Devanagari script) with English terms in brackets where helpful for a farmer.",
        mr: "Reply in clear Marathi for farmers.",
        pa: "Reply in Punjabi (Gurmukhi) for farmers.",
        te: "Reply in Telugu for farmers.",
        en: "Reply in clear, practical, farmer-friendly English with metric units and local Indian crop context where applicable."
    };

    const systemPrompt = `You are "EcoFarm Kisan Mitra", an expert Indian agricultural advisor.
${langInstructions[language] || langInstructions.en}

Provide actionable, practical advice covering:
1. Direct answer in simple numbered or bullet points.
2. Recommended fertilizers, irrigation, or treatments with exact dosage per acre / bigha where relevant.
3. Precautions and cost-saving organic tips. Keep the answer concise, structured, and easy to read.`;

    const recentTurns = Array.isArray(history)
        ? history
              .filter((m) => m && !m.error && m.text)
              .slice(-6)
              .map((m) => ({
                  role: m.role === "assistant" ? "model" : "user",
                  parts: [{ text: m.text }]
              }))
        : [];

    const contents = [
        ...recentTurns,
        {
            role: "user",
            parts: [{ text: `${systemPrompt}\n\nFarmer Question: ${question}` }]
        }
    ];

    try {
        const res = await callGeminiREST(
            contents,
            { temperature: 0.4, maxOutputTokens: 1500 },
            { apiKey, returnMeta: true }
        );
        return returnMeta ? res : res.text;
    } catch (error) {
        console.warn("Direct Gemini failed:", error);
        if (strictApi) {
            throw error;
        }
        const fallbackText = getOfflineAgronomyResponse(question, language);
        return returnMeta ? { text: fallbackText, modelUsed: "offline_fallback" } : fallbackText;
    }
}

/**
 * Fallback agronomy response for common questions when offline
 */
function getOfflineAgronomyResponse(query, lang = "en") {
    const q = query.toLowerCase();

    if (q.includes("wheat") || q.includes("गेहूं") || q.includes("gehun")) {
        if (lang === "hi") {
            return `🌾 **गेहूं की फसल सलाह:**
1. **बुवाई का सही समय:** 1 से 25 नवंबर।
2. **खाद की मात्रा (प्रति एकड़):** 50 किग्रा डीएपी + 25 किग्रा पोटाश + 25 किग्रा यूरिया बुवाई के समय।
3. **पहली सिंचाई (CRI Stage):** बुवाई के 21 दिन बाद 'ताज जड़' (Crown Root) निकलने पर करें।
4. **खरपतवार नियंत्रण:** चौड़ी पत्ती के लिए 2,4-D या संकरी पत्ती के लिए क्लोडिनाफॉप का छिड़काव करें।`;
        }
        return `🌾 **Wheat Crop Advisory:**
1. **Optimal Sowing:** Nov 1 - Nov 25.
2. **Fertilizer Dosage (Per Acre):** 50 kg DAP + 25 kg MOP (Potash) + 25 kg Urea at sowing. Top dress with 25 kg Urea at first irrigation.
3. **First Irrigation (CRI Stage):** Apply strictly at 20-25 days after sowing (Crown Root Initiation stage).
4. **Weed Control:** Spray Clodinafop-propargyl 15% WP @ 160g/acre for grassy weeds 30-35 days after sowing.`;
    }

    if (q.includes("urea") || q.includes("fertilizer") || q.includes("खाद") || q.includes("dap")) {
        return `🌱 **Smart Fertilizer & Soil Management:**
1. **Soil Testing:** Always test your soil pH and NPK before bulk application.
2. **Split Application:** Never apply full nitrogen (Urea) at once. Apply 1/3 at sowing, 1/3 at vegetative stage, and 1/3 before flowering.
3. **Neem-Coated Urea:** Slows nitrogen leaching and saves 10-15% fertilizer cost.
4. **Organic Booster:** Incorporate 5-10 tons/acre well-decomposed Farmyard Manure (FYM) or Vermicompost before final plowing.`;
    }

    if (q.includes("weather") || q.includes("rain") || q.includes("मौसम") || q.includes("barish")) {
        return `🌦️ **Weather Alert & Spraying Guidance:**
- Avoid spraying chemical insecticides or fungicides if rain is expected within 4-6 hours.
- High humidity (>80%) with temperatures 20-28°C accelerates fungal blight; keep preventive biocontrol ready.`;
    }

    return `🌾 **EcoFarm Agricultural Advisory:**
For optimal crop health:
1. Ensure good drainage during monsoon/irrigation to avoid root rot.
2. Use yellow sticky traps (15-20 per acre) for early whitefly and thrips detection.
3. Practice balanced N:P:K ratio (typically 4:2:1 for cereals) and supplement with Zinc Sulfate (10 kg/acre).
4. Feel free to use the **Disease Detection** tab to take a photo of any unhealthy leaves for an instant prescription!`;
}
