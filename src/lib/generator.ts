import { AgentConfig } from "./types";

export function generatePythonAgent(config: AgentConfig): Record<string, string> {
    const files: Record<string, string> = {};

    // Generate main agent file
    files["agent.py"] = generateAgentPy(config);

    // Generate requirements.txt
    files["requirements.txt"] = generateRequirements(config);

    // Generate Dockerfile
    files["Dockerfile"] = generateDockerfile();

    // Generate .env.example
    files[".env.example"] = generateEnvExample(config);

    // Generate README.md
    files["README.md"] = generateReadme(config);

    return files;
}

function generateAgentPy(config: AgentConfig): string {
    const llmImport = getLLMImport(config.llm.provider);
    const sttImport = getSTTImport(config.stt.provider);
    const ttsImport = getTTSImport(config.tts.provider);
    const avatarImport = getAvatarImport(config);
    const mcpImport = getMCPImport(config);
    const telephonyImport = getTelephonyImport(config);

    return `import asyncio
import os
import base64
from livekit import agents
from livekit.agents import JobContext, WorkerOptions, cli
${llmImport}
${sttImport}
${ttsImport}
${avatarImport}
${mcpImport}
${telephonyImport}

async def entrypoint(ctx: JobContext):
    """Main entrypoint for the agent."""
    
    # Initialize the agent session
    initial_ctx = agents.llm.ChatContext().append(
        role="system",
        text="""${config.llm.systemPrompt}"""
    )
    
    # Connect to the room
    await ctx.connect()
    ${getToolsDefinition(config)}
    # Create the voice agent
    agent = agents.VoiceAgent(
        llm=${getLLMConfig(config)},
        stt=${getSTTConfig(config)},
        tts=${getTTSConfig(config)},
        chat_ctx=initial_ctx,
        ${getAdvancedConfig(config)}
    )
    ${getAvatarSetup(config)}
    # Start the agent
    agent.start(ctx.room)
    
    # Keep the agent running
    await agent.say("${config.description || 'Hello! How can I help you today?'}", allow_interruptions=True)


if __name__ == "__main__":
    cli.run_app(
        WorkerOptions(
            entrypoint_fnc=entrypoint,
        )
    )
`;
}

function getLLMImport(provider: string): string {
    const imports: Record<string, string> = {
        openai: "from livekit.plugins import openai",
        anthropic: "from livekit.plugins import anthropic",
        groq: "from livekit.plugins import groq",
        google: "from livekit.plugins import google",
        together: "from livekit.plugins import together",
        cerebras: "from livekit.plugins import cerebras",
        ollama: "from livekit.plugins import ollama",
        mistral: "from livekit.plugins import mistral",
        aws: "from livekit.plugins import aws",
        azure: "from livekit.plugins import azure",
        baseten: "from livekit.plugins import baseten",
        clova: "from livekit.plugins import clova",
        nvidia: "from livekit.plugins import nvidia",
        sarvam: "from livekit.plugins import sarvam",
        smallest: "from livekit.plugins import smallest",
        spitch: "from livekit.plugins import spitch",
        ultravox: "from livekit.plugins import ultravox",
        portkey: "from livekit.plugins import portkey",
        deepseek: "from livekit.plugins import deepseek",
        fireworks: "from livekit.plugins import fireworks",
        letta: "from livekit.plugins import letta",
        openrouter: "from livekit.plugins import openrouter",
        perplexity: "from livekit.plugins import perplexity",
        telnyx: "from livekit.plugins import telnyx",
        xai: "from livekit.plugins import xai",
    };
    return imports[provider] || imports.openai;
}

function getSTTImport(provider: string): string {
    const imports: Record<string, string> = {
        deepgram: "from livekit.plugins import deepgram",
        openai: "from livekit.plugins import openai",
        google: "from livekit.plugins import google",
        azure: "from livekit.plugins import azure",
        assembly: "from livekit.plugins import assemblyai",
        aws: "from livekit.plugins import aws",
        soniox: "from livekit.plugins import soniox",
        speechmatics: "from livekit.plugins import speechmatics",
        fal: "from livekit.plugins import fal",
        gladia: "from livekit.plugins import gladia",
        mistral: "from livekit.plugins import mistral",
        sarvam: "from livekit.plugins import sarvam",
        spitch: "from livekit.plugins import spitch",
    };
    return imports[provider] || imports.deepgram;
}

function getTTSImport(provider: string): string {
    const imports: Record<string, string> = {
        elevenlabs: "from livekit.plugins import elevenlabs",
        openai: "from livekit.plugins import openai",
        google: "from livekit.plugins import google",
        azure: "from livekit.plugins import azure",
        cartesia: "from livekit.plugins import cartesia",
        aws: "from livekit.plugins import aws",
        neuphonic: "from livekit.plugins import neuphonic",
        resemble: "from livekit.plugins import resemble",
        rime: "from livekit.plugins import rime",
        speechify: "from livekit.plugins import speechify",
        ultravox: "from livekit.plugins import ultravox",
        baseten: "from livekit.plugins import baseten",
        deepgram: "from livekit.plugins import deepgram",
        groq: "from livekit.plugins import groq",
        hume: "from livekit.plugins import hume",
        inworld: "from livekit.plugins import inworld",
    };
    return imports[provider] || imports.openai;
}

function getLLMConfig(config: AgentConfig): string {
    const provider = config.llm.provider;
    const model = config.llm.model;
    const temp = config.llm.temperature || 0.7;

    const configs: Record<string, string> = {
        openai: `openai.LLM(model="${model}", temperature=${temp})`,
        anthropic: `anthropic.LLM(model="${model}", temperature=${temp})`,
        groq: `groq.LLM(model="${model}", temperature=${temp})`,
        google: `google.LLM(model="${model}", temperature=${temp})`,
        together: `together.LLM(model="${model}", temperature=${temp})`,
        cerebras: `cerebras.LLM(model="${model}", temperature=${temp})`,
        ollama: `ollama.LLM(model="${model}", temperature=${temp})`,
        mistral: `mistral.LLM(model="${model}", temperature=${temp})`,
        aws: `aws.LLM(model="${model}", temperature=${temp})`,
        azure: `azure.LLM(model="${model}", temperature=${temp})`,
        baseten: `baseten.LLM(model="${model}", temperature=${temp})`,
        clova: `clova.LLM(model="${model}", temperature=${temp})`,
        nvidia: `nvidia.LLM(model="${model}", temperature=${temp})`,
        sarvam: `sarvam.LLM(model="${model}", temperature=${temp})`,
        smallest: `smallest.LLM(model="${model}", temperature=${temp})`,
        spitch: `spitch.LLM(model="${model}", temperature=${temp})`,
        ultravox: `ultravox.LLM(model="${model}", temperature=${temp})`,
        portkey: `portkey.LLM(model="${model}", temperature=${temp})`,
        deepseek: `deepseek.LLM(model="${model}", temperature=${temp})`,
        fireworks: `fireworks.LLM(model="${model}", temperature=${temp})`,
        letta: `letta.LLM(model="${model}", temperature=${temp})`,
        openrouter: `openrouter.LLM(model="${model}", temperature=${temp})`,
        perplexity: `perplexity.LLM(model="${model}", temperature=${temp})`,
        telnyx: `telnyx.LLM(model="${model}", temperature=${temp})`,
        xai: `xai.LLM(model="${model}", temperature=${temp})`,
    };

    return configs[provider] || configs.openai;
}

function getSTTConfig(config: AgentConfig): string {
    const provider = config.stt.provider;
    const model = config.stt.model || "default";
    const language = config.stt.language || "en";

    const configs: Record<string, string> = {
        deepgram: `deepgram.STT(model="${model}", language="${language}")`,
        openai: `openai.STT(model="${model}")`,
        google: `google.STT(language="${language}")`,
        azure: `azure.STT(language="${language}", speech_region=os.getenv("AZURE_SPEECH_REGION"))`,
        assembly: `assemblyai.STT()`,
        aws: `aws.STT(language="${language}")`,
        soniox: `soniox.STT(model="${model}")`,
        speechmatics: `speechmatics.STT(language="${language}")`,
        fal: `fal.STT(model="${model}")`,
        gladia: `gladia.STT(model="${model}")`,
        mistral: `mistral.STT(model="${model}")`,
        sarvam: `sarvam.STT(language="${language}")`,
        spitch: `spitch.STT(language="${language}")`,
    };

    return configs[provider] || configs.deepgram;
}

function getTTSConfig(config: AgentConfig): string {
    const provider = config.tts.provider;
    const voice = config.tts.voice;
    const model = config.tts.model;
    const speed = config.tts.speed || 1.0;

    const configs: Record<string, string> = {
        elevenlabs: `elevenlabs.TTS(voice="${voice}")`,
        openai: `openai.TTS(voice="${voice}", speed=${speed})`,
        google: `google.TTS(voice="${voice}")`,
        azure: `azure.TTS(voice="${voice}", speech_region=os.getenv("AZURE_SPEECH_REGION"))`,
        cartesia: `cartesia.TTS(voice="${voice}")`,
        aws: `aws.TTS(voice="${voice}")`,
        neuphonic: `neuphonic.TTS(voice="${voice}")`,
        resemble: `resemble.TTS(voice="${voice}")`,
        rime: `rime.TTS(voice="${voice}")`,
        speechify: `speechify.TTS(voice="${voice}")`,
        ultravox: `ultravox.TTS(voice="${voice}")`,
        baseten: `baseten.TTS(voice="${voice}")`,
        deepgram: `deepgram.TTS(model="${model || 'aura-asteria-en'}")`,
        groq: `groq.TTS(voice="${voice}")`,
        hume: `hume.TTS(voice="${voice}")`,
        inworld: `inworld.TTS(voice="${voice}")`,
    };

    return configs[provider] || configs.openai;
}

function getAdvancedConfig(config: AgentConfig): string {
    const parts: string[] = [];

    if (config.advanced.turnDetection.enabled) {
        parts.push(`turn_detection=agents.TurnDetection(threshold=${config.advanced.turnDetection.threshold})`);
    }

    if (config.advanced.interruptions.enabled) {
        parts.push(`allow_interruptions=True`);
    }

    if (config.advanced.vad.enabled) {
        parts.push(`vad_threshold=${config.advanced.vad.threshold}`);
    }

    // Add tools if configured
    if (config.tools && config.tools.length > 0) {
        parts.push(`tools=[${config.tools.map(t => t.name).join(", ")}]`);
    }

    // Add MCP servers if configured
    if (config.mcpServers && config.mcpServers.length > 0) {
        const mcpServers = config.mcpServers.map(s => {
            let serverCode = `agents.mcp.MCPServerHTTP("${s.url}")`;

            if (s.authentication) {
                if (s.authentication.type === 'bearer' && s.authentication.token) {
                    serverCode = `agents.mcp.MCPServerHTTP("${s.url}", headers={"Authorization": "Bearer ${s.authentication.token}"})`;
                } else if (s.authentication.type === 'basic' && s.authentication.username && s.authentication.password) {
                    serverCode = `agents.mcp.MCPServerHTTP("${s.url}", headers={"Authorization": f"Basic {base64.b64encode(b'${s.authentication.username}:${s.authentication.password}').decode()}"})`;
                }
            }
            return serverCode;
        }).join(", ");
        parts.push(`mcp_servers=[${mcpServers}]`);
    }

    return parts.join(",\n        ");
}

function getAvatarImport(config: AgentConfig): string {
    if (!config.avatar?.enabled || config.avatar.provider === 'none') return '';

    const imports: Record<string, string> = {
        hedra: 'from livekit.plugins import hedra',
        simli: 'from livekit.plugins import simli',
        tavus: 'from livekit.plugins import tavus',
        anam: 'from livekit.plugins import anam',
        beyondpresence: 'from livekit.plugins import beyondpresence',
        bithuman: 'from livekit.plugins import bithuman',
    };

    return imports[config.avatar.provider] || '';
}

function getMCPImport(config: AgentConfig): string {
    if (!config.mcpServers || config.mcpServers.length === 0) return '';
    return 'from livekit.agents import mcp';
}

function getTelephonyImport(config: AgentConfig): string {
    if (!config.telephony?.enabled) return '';
    return 'from livekit import sip';
}

function getToolsDefinition(config: AgentConfig): string {
    if (!config.tools || config.tools.length === 0) return '';

    const toolDefs = config.tools.map(tool => {
        const params = JSON.stringify(tool.parameters, null, 8).replace(/\n/g, '\n    ');
        return `
    @agents.llm.function_tool()
    async def ${tool.name}(${Object.keys(tool.parameters).map(p => `${p}: str`).join(', ')}):
        """${tool.description}"""
        # TODO: Implement ${tool.name} logic
        return {"result": "Not implemented yet"}
`;
    }).join('\n');

    return toolDefs;
}

function getAvatarSetup(config: AgentConfig): string {
    if (!config.avatar?.enabled || config.avatar.provider === 'none') return '';

    const provider = config.avatar.provider;
    const avatarId = config.avatar.avatarId || 'default';

    return `
    # Setup avatar
    avatar = ${provider}.AvatarSession(
        avatar_id="${avatarId}"
    )
    await avatar.start(agent, room=ctx.room)
`;
}

function generateRequirements(config: AgentConfig): string {
    const deps = new Set([
        "livekit",
        "livekit-agents",
    ]);

    // Add provider-specific dependencies
    const providerDeps: Record<string, string> = {
        openai: "livekit-plugins-openai",
        anthropic: "livekit-plugins-anthropic",
        groq: "livekit-plugins-groq",
        google: "livekit-plugins-google",
        together: "livekit-plugins-together",
        cerebras: "livekit-plugins-cerebras",
        ollama: "livekit-plugins-ollama",
        deepgram: "livekit-plugins-deepgram",
        elevenlabs: "livekit-plugins-elevenlabs",
        azure: "livekit-plugins-azure",
        assembly: "livekit-plugins-assemblyai",
        cartesia: "livekit-plugins-cartesia",
        hedra: "livekit-plugins-hedra",
        simli: "livekit-plugins-simli",
        tavus: "livekit-plugins-tavus",
        anam: "livekit-plugins-anam",
        beyondpresence: "livekit-plugins-beyondpresence",
        bithuman: "livekit-plugins-bithuman",
        mistral: "livekit-plugins-mistral",
        aws: "livekit-plugins-aws",
        baseten: "livekit-plugins-baseten",
        clova: "livekit-plugins-clova",
        nvidia: "livekit-plugins-nvidia",
        sarvam: "livekit-plugins-sarvam",
        smallest: "livekit-plugins-smallest",
        spitch: "livekit-plugins-spitch",
        ultravox: "livekit-plugins-ultravox",
        portkey: "livekit-plugins-portkey",
        soniox: "livekit-plugins-soniox",
        speechmatics: "livekit-plugins-speechmatics",
        neuphonic: "livekit-plugins-neuphonic",
        resemble: "livekit-plugins-resemble",
        rime: "livekit-plugins-rime",
        speechify: "livekit-plugins-speechify",
        deepseek: "livekit-plugins-deepseek",
        fireworks: "livekit-plugins-fireworks",
        letta: "livekit-plugins-letta",
        openrouter: "livekit-plugins-openrouter",
        perplexity: "livekit-plugins-perplexity",
        telnyx: "livekit-plugins-telnyx",
        xai: "livekit-plugins-xai",
        fal: "livekit-plugins-fal",
        gladia: "livekit-plugins-gladia",
        hume: "livekit-plugins-hume",
        inworld: "livekit-plugins-inworld",
    };

    deps.add(providerDeps[config.llm.provider]);
    deps.add(providerDeps[config.stt.provider]);
    deps.add(providerDeps[config.tts.provider]);

    // Add MCP support if configured
    if (config.mcpServers && config.mcpServers.length > 0) {
        deps.add("livekit-agents[mcp]");
    }

    // Add avatar provider if configured
    if (config.avatar?.enabled && config.avatar.provider !== 'none') {
        deps.add(providerDeps[config.avatar.provider]);
    }

    // Add telephony support if configured
    if (config.telephony?.enabled) {
        deps.add("livekit-sip");
    }

    return Array.from(deps).filter(Boolean).join("\n");
}

function generateDockerfile(): string {
    return `FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \\
    build-essential \\
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy agent code
COPY agent.py .

# Run the agent
CMD ["python", "agent.py", "start"]
`;
}

function generateEnvExample(config: AgentConfig): string {
    const envVars = [
        "# LiveKit Server Configuration",
        `LIVEKIT_URL=${config.livekitUrl || "wss://your-server.livekit.cloud"}`,
        `LIVEKIT_API_KEY=${config.livekitApiKey || "your-api-key"}`,
        `LIVEKIT_API_SECRET=${config.livekitApiSecret || "your-api-secret"}`,
        "",
        "# AI Provider API Keys",
    ];

    // Add provider-specific env vars
    const providerEnvVars: Record<string, string> = {
        openai: "OPENAI_API_KEY=sk-...",
        anthropic: "ANTHROPIC_API_KEY=sk-ant-...",
        groq: "GROQ_API_KEY=gsk_...",
        google: "GOOGLE_API_KEY=...",
        together: "TOGETHER_API_KEY=...",
        cerebras: "CEREBRAS_API_KEY=...",
        deepgram: "DEEPGRAM_API_KEY=...",
        elevenlabs: "ELEVENLABS_API_KEY=...",
        azure: "AZURE_SPEECH_KEY=...\nAZURE_SPEECH_REGION=...",
        assembly: "ASSEMBLYAI_API_KEY=...",
        cartesia: "CARTESIA_API_KEY=...",
        hedra: "HEDRA_API_KEY=...",
        simli: "SIMLI_API_KEY=...",
        tavus: "TAVUS_API_KEY=...",
        anam: "ANAM_API_KEY=...",
        mistral: "MISTRAL_API_KEY=...",
        aws: "AWS_ACCESS_KEY_ID=...\nAWS_SECRET_ACCESS_KEY=...\nAWS_REGION=...",
        baseten: "BASETEN_API_KEY=...",
        clova: "CLOVA_API_KEY=...",
        nvidia: "NVIDIA_API_KEY=...",
        sarvam: "SARVAM_API_KEY=...",
        smallest: "SMALLEST_API_KEY=...",
        spitch: "SPITCH_API_KEY=...",
        ultravox: "ULTRAVOX_API_KEY=...",
        portkey: "PORTKEY_API_KEY=...",
        soniox: "SONIOX_API_KEY=...",
        speechmatics: "SPEECHMATICS_API_KEY=...",
        neuphonic: "NEUPHONIC_API_KEY=...",
        resemble: "RESEMBLE_API_KEY=...",
        rime: "RIME_API_KEY=...",
        speechify: "SPEECHIFY_API_KEY=...",
        deepseek: "DEEPSEEK_API_KEY=...",
        fireworks: "FIREWORKS_API_KEY=...",
        letta: "LETTA_API_KEY=...",
        openrouter: "OPENROUTER_API_KEY=...",
        perplexity: "PERPLEXITY_API_KEY=...",
        telnyx: "TELNYX_API_KEY=...",
        xai: "XAI_API_KEY=...",
        fal: "FAL_KEY=...",
        gladia: "GLADIA_API_KEY=...",
        hume: "HUME_API_KEY=...\nHUME_SECRET_KEY=...",
        inworld: "INWORLD_API_KEY=...\nINWORLD_SECRET_KEY=...",
    };

    const providers = new Set<string>([
        config.llm.provider,
        config.stt.provider,
        config.tts.provider,
    ]);

    // Add avatar provider
    if (config.avatar?.enabled && config.avatar.provider !== 'none') {
        providers.add(config.avatar.provider as string);
    }

    providers.forEach(provider => {
        if (providerEnvVars[provider]) {
            envVars.push(providerEnvVars[provider]);
        }
    });

    // Add telephony configuration if enabled
    if (config.telephony?.enabled) {
        envVars.push("", "# Telephony Configuration");
        if (config.telephony.phoneNumber) {
            envVars.push(`PHONE_NUMBER=${config.telephony.phoneNumber}`);
        }
        if (config.telephony.sipTrunk?.provider) {
            envVars.push(`SIP_PROVIDER=${config.telephony.sipTrunk.provider}`);
        }
    }

    return envVars.join("\n");
}

function generateReadme(config: AgentConfig): string {
    const features: string[] = [];

    if (config.tools && config.tools.length > 0) {
        features.push(`- **Tools**: ${config.tools.length} custom tool(s) configured`);
    }
    if (config.mcpServers && config.mcpServers.length > 0) {
        features.push(`- **MCP Servers**: ${config.mcpServers.length} server(s) configured`);
    }
    if (config.telephony?.enabled) {
        features.push(`- **Telephony**: Enabled with ${config.telephony.sipTrunk?.provider || 'SIP'}`);
    }
    if (config.avatar?.enabled && config.avatar.provider !== 'none') {
        features.push(`- **Avatar**: ${config.avatar.provider}`);
    }

    const featuresSection = features.length > 0 ? `\n\n## Features\n\n${features.join('\n')}` : '';

    return `# ${config.name || "LiveKit Agent"}

${config.description || "A voice AI agent built with LiveKit Agents."}

## Configuration

- **LLM**: ${config.llm.provider} (${config.llm.model})
- **STT**: ${config.stt.provider}
- **TTS**: ${config.tts.provider} (${config.tts.voice})${featuresSection}

## Setup

1. Install dependencies:
\`\`\`bash
pip install -r requirements.txt
\`\`\`

2. Copy \`.env.example\` to \`.env\` and fill in your API keys:
\`\`\`bash
cp .env.example .env
\`\`\`

3. Run the agent:
\`\`\`bash
python agent.py dev
\`\`\`

## Docker Deployment

Build and run with Docker:

\`\`\`bash
docker build -t ${(config.name || "livekit-agent").toLowerCase().replace(/\s+/g, "-")} .
docker run --env-file .env ${(config.name || "livekit-agent").toLowerCase().replace(/\s+/g, "-")}
\`\`\`

## Deploy to Coolify

1. Push this repository to GitHub/GitLab
2. In Coolify, create a new application
3. Select "Docker" as the build pack
4. Add environment variables from \`.env.example\`
5. Deploy!

## Learn More

- [LiveKit Agents Documentation](https://docs.livekit.io/agents/)
- [LiveKit Cloud](https://cloud.livekit.io/)
`;
}

export function downloadAsZip(files: Record<string, string>, projectName: string) {
    // This will be implemented with a zip library
    // For now, we'll download files individually
    Object.entries(files).forEach(([filename, content]) => {
        const blob = new Blob([content], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    });
}
