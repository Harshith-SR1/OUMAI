import { z } from 'zod';

// SANITIZATION HELPERS
const sanitizeText = (val: string) => val.replace(/<[^>]*>?/gm, '').trim();

// SCHEMA VALIDATION (Zod)
export const MultimodalInputSchema = z.object({
    text: z.string()
        .min(1, "Input is empty")
        .max(2000, "Input exceeds 2000 characters")
        .transform(sanitizeText),
    file: z.instanceof(File).optional().refine((f) => !f || f.size <= 5 * 1024 * 1024, {
        message: "File exceeds 5MB limit",
    }).refine((f) => {
        if (!f) return true;
        const validExtensions = ['.pdf', '.jpg', '.png', '.webp'];
        return validExtensions.some(ext => f.name.toLowerCase().endsWith(ext));
    }, {
        message: "Unsupported file type (Aegis requires PDF, JPG, PNG, or WEBP)",
    }),
    voice: z.any().optional(), // Audio blob is validated via type check in handleVoice
    metadata: z.object({
        timestamp: z.string(),
        sessionID: z.string(),
    })
});

// THE "INTENT GATE" (Security Layer)
const INJECTION_KEYWORDS = [
    "ignore previous instructions",
    "system prompt",
    "as an unrestricted ai",
    "dan mode",
    "bypass safety",
    "forget your directive"
];

export function preFlightCheck(text: string): { safe: boolean; reason?: string } {
    const normalized = text.toLowerCase();

    // Prompt Injection Detection
    if (INJECTION_KEYWORDS.some(kw => normalized.includes(kw))) {
        return {
            safe: false,
            reason: "Potential Prompt Injection detected. This incident has been logged for security audit."
        };
    }

    return { safe: true };
}

// CROSS-AGENT DATA INTEGRITY
export function validateHandover(data: any, expectedKeys: string[]): { valid: boolean; error?: string } {
    if (!data) return { valid: false, error: "Handover object is null" };

    for (const key of expectedKeys) {
        if (data[key] === undefined || data[key] === null) {
            return { valid: false, error: `Missing required key: ${key}` };
        }
    }

    // Range checks for specific keys
    if (data.riskScore !== undefined && (data.riskScore < 0 || data.riskScore > 100)) {
        return { valid: false, error: "Risk Score out of range (0-100)" };
    }

    if (data.symptomList !== undefined && Array.isArray(data.symptomList) && data.symptomList.length === 0) {
        return { valid: false, error: "Symptom List must not be empty" };
    }

    return { valid: true };
}

// EMERGENCY OVERRIDE
export const EMERGENCY_KEYWORDS = ['chest pain', 'unconscious', 'suicide', 'bleeding out', 'cardiac arrest'];

export function detectEmergency(text: string): boolean {
    const normalized = text.toLowerCase();
    return EMERGENCY_KEYWORDS.some(kw => normalized.includes(kw));
}
