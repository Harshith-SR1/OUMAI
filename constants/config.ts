/**
 * OUMAI Main Configuration and Integrations File
 * Defines Agent identities, logic paths, and Third-Party API settings.
 */

export const OUMAI_CONFIG = {
    projectName: "OUMAI",
    version: "2.0.0",
    primaryTheme: {
        sentinelIndigo: "#4F46E5",
        cyberEmerald: "#10B981"
    },

    // Agent Logic Core Definitions
    agents: {
        security: {
            id: "agent_sentinel",
            name: "Aegis Sentinel",
            role: "The Security Core",
            description: "Proactive threat analysis and scam detection network."
        },
        growth: {
            id: "agent_architect",
            name: "Aegis Architect",
            role: "The Growth Core",
            description: "Career and structural growth planning intelligence."
        },
        resilience: {
            id: "agent_harvest",
            name: "Aegis Harvest",
            role: "The Resilience Core",
            description: "Farming, local sustainability, and asset management assistant."
        },
        wellness: {
            id: "agent_vitality",
            name: "Aegis Vitality",
            role: "The Wellness Core",
            description: "Biological tracking, health, and vitality monitoring."
        }
    },

    // Developer Credentials & Third-Party Platforms Planner
    integrations: {
        openAI: {
            provider: "OpenAI",
            useCase: "Agent cognitive intelligence and conversational processing",
            apiKeyIdentifier: "process.env.OPENAI_API_KEY"
        },
        firebase: {
            provider: "Firebase",
            useCase: "Real-time user authentication and live agent datastream.",
            config: {
                apiKey: "process.env.NEXT_PUBLIC_FIREBASE_API_KEY",
                authDomain: "process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
                projectId: "process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID"
            }
        },
        aws: {
            provider: "Amazon Web Services",
            useCase: "Scalable hosting for agent operations and heavy data processing.",
            region: "process.env.AWS_REGION"
        }
    }
};
