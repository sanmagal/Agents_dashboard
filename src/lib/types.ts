// Agent Configuration Types
export interface AgentConfig {
    // General
    name: string;
    description: string;

    // LiveKit Connection
    livekitUrl: string;
    livekitApiKey: string;
    livekitApiSecret: string;

    // LLM Configuration
    llm: LLMConfig;

    // STT Configuration
    stt: STTConfig;

    // TTS Configuration
    tts: TTSConfig;

    // Advanced Settings
    advanced: AdvancedConfig;

    // Tools & MCP (optional)
    tools?: ToolConfig[];
    mcpServers?: MCPServerConfig[];

    // Telephony (optional)
    telephony?: TelephonyConfig;

    // Avatar (optional)
    avatar?: AvatarConfig;
}

export interface LLMConfig {
    provider: 'openai' | 'anthropic' | 'groq' | 'google' | 'together' | 'cerebras' | 'ollama' | 'mistral' | 'aws' | 'azure' | 'baseten' | 'clova' | 'nvidia' | 'sarvam' | 'smallest' | 'spitch' | 'ultravox' | 'portkey' | 'deepseek' | 'fireworks' | 'letta' | 'openrouter' | 'perplexity' | 'telnyx' | 'xai';
    model: string;
    systemPrompt: string;
    temperature?: number;
    maxTokens?: number;
    apiKey?: string;
}

export interface STTConfig {
    provider: 'deepgram' | 'openai' | 'google' | 'azure' | 'assembly' | 'aws' | 'soniox' | 'speechmatics' | 'fal' | 'gladia' | 'mistral' | 'sarvam' | 'spitch';
    language?: string;
    model?: string;
    apiKey?: string;
    region?: string;
}

export interface TTSConfig {
    provider: 'elevenlabs' | 'openai' | 'google' | 'azure' | 'cartesia' | 'aws' | 'neuphonic' | 'resemble' | 'rime' | 'speechify' | 'ultravox' | 'baseten' | 'deepgram' | 'groq' | 'hume' | 'inworld';
    voice: string;
    model?: string;
    speed?: number;
    apiKey?: string;
    region?: string;
}

export interface AdvancedConfig {
    turnDetection: {
        enabled: boolean;
        threshold?: number;
        silenceDuration?: number;
    };
    interruptions: {
        enabled: boolean;
        sensitivity?: number;
    };
    vad: {
        enabled: boolean;
        threshold?: number;
    };
}

export interface ToolConfig {
    name: string;
    description: string;
    parameters: Record<string, any>;
}

export interface MCPServerConfig {
    url: string;
    name?: string;
    authentication?: {
        type: 'bearer' | 'basic' | 'none';
        token?: string;
        username?: string;
        password?: string;
    };
}

export interface TelephonyConfig {
    enabled: boolean;
    sipTrunk?: {
        type: 'inbound' | 'outbound' | 'both';
        provider: string;
        address?: string;
        allowedAddresses?: string[];
        allowedNumbers?: string[];
    };
    dispatchRules?: {
        roomNamePattern: string;
        pin?: string;
        participantAttributes?: Record<string, string>;
    }[];
    phoneNumber?: string;
}

export interface AvatarConfig {
    enabled: boolean;
    provider: 'hedra' | 'simli' | 'tavus' | 'anam' | 'beyondpresence' | 'bithuman' | 'none';
    avatarId?: string;
    apiKey?: string;
    providerConfig?: Record<string, any>;
}

// Provider Options
export const LLM_PROVIDERS = [
    { value: 'openai', label: 'OpenAI', models: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo'] },
    { value: 'anthropic', label: 'Anthropic', models: ['claude-3-5-sonnet-20241022', 'claude-3-opus-20240229'] },
    { value: 'groq', label: 'Groq', models: ['llama-3.3-70b-versatile', 'mixtral-8x7b-32768'] },
    { value: 'google', label: 'Google', models: ['gemini-2.0-flash-exp', 'gemini-1.5-pro'] },
    { value: 'together', label: 'Together AI', models: ['meta-llama/Llama-3.3-70B-Instruct-Turbo'] },
    { value: 'cerebras', label: 'Cerebras', models: ['llama3.1-8b', 'llama3.1-70b'] },
    { value: 'ollama', label: 'Ollama (Local)', models: ['llama3.2', 'mistral'] },
    { value: 'mistral', label: 'Mistral AI', models: ['mistral-large-latest', 'mistral-small-latest'] },
    { value: 'aws', label: 'AWS Bedrock', models: ['anthropic.claude-3-sonnet-20240229-v1:0', 'meta.llama3-70b-instruct-v1:0'] },
    { value: 'azure', label: 'Azure OpenAI', models: ['gpt-4o', 'gpt-35-turbo'] },
    { value: 'nvidia', label: 'Nvidia NIM', models: ['meta/llama3-70b-instruct'] },
    { value: 'ultravox', label: 'Ultravox', models: ['fixie-ai/ultravox'] },
    { value: 'portkey', label: 'Portkey', models: ['gpt-4o'] },
    { value: 'deepseek', label: 'DeepSeek', models: ['deepseek-chat'] },
    { value: 'fireworks', label: 'Fireworks AI', models: ['accounts/fireworks/models/llama-v3-70b-instruct'] },
    { value: 'letta', label: 'Letta', models: ['default'] },
    { value: 'openrouter', label: 'OpenRouter', models: ['openai/gpt-4o'] },
    { value: 'perplexity', label: 'Perplexity', models: ['llama-3.1-sonar-large-128k-online'] },
    { value: 'telnyx', label: 'Telnyx', models: ['default'] },
    { value: 'xai', label: 'xAI (Grok)', models: ['grok-beta'] },
] as const;

export const STT_PROVIDERS = [
    { value: 'deepgram', label: 'Deepgram', models: ['nova-2', 'nova', 'whisper'] },
    { value: 'openai', label: 'OpenAI Whisper', models: ['whisper-1'] },
    { value: 'google', label: 'Google Cloud', models: ['latest_long', 'latest_short'] },
    { value: 'azure', label: 'Azure Speech', models: ['default'] },
    { value: 'assembly', label: 'AssemblyAI', models: ['best', 'nano'] },
    { value: 'aws', label: 'AWS Transcribe', models: ['default'] },
    { value: 'speechmatics', label: 'Speechmatics', models: ['default'] },
    { value: 'fal', label: 'fal.ai', models: ['wizper'] },
    { value: 'gladia', label: 'Gladia', models: ['default'] },
    { value: 'mistral', label: 'Mistral STT', models: ['mistral-embed'] },
    { value: 'sarvam', label: 'Sarvam', models: ['default'] },
    { value: 'spitch', label: 'Spitch', models: ['default'] },
] as const;

export const TTS_PROVIDERS = [
    { value: 'elevenlabs', label: 'ElevenLabs', voices: ['Rachel', 'Drew', 'Clyde', 'Paul'] },
    { value: 'openai', label: 'OpenAI TTS', voices: ['alloy', 'echo', 'fable', 'onyx', 'nova', 'shimmer'] },
    { value: 'google', label: 'Google Cloud', voices: ['en-US-Neural2-A', 'en-US-Neural2-C'] },
    { value: 'azure', label: 'Azure Speech', voices: ['en-US-JennyNeural', 'en-US-GuyNeural'] },
    { value: 'cartesia', label: 'Cartesia', voices: ['default'] },
    { value: 'aws', label: 'AWS Polly', voices: ['Joanna', 'Matthew'] },
    { value: 'rime', label: 'Rime', voices: ['default'] },
    { value: 'speechify', label: 'Speechify', voices: ['default'] },
    { value: 'ultravox', label: 'Ultravox', voices: ['default'] },
    { value: 'baseten', label: 'Baseten', voices: ['default'] },
    { value: 'deepgram', label: 'Deepgram TTS', voices: ['aura-asteria-en'] },
    { value: 'groq', label: 'Groq TTS', voices: ['default'] },
    { value: 'hume', label: 'Hume', voices: ['default'] },
    { value: 'inworld', label: 'Inworld', voices: ['default'] },
] as const;

export const AVATAR_PROVIDERS = [
    { value: 'none', label: 'None (Audio Only)', description: undefined },
    { value: 'hedra', label: 'Hedra', description: 'Realtime avatar generation' },
    { value: 'simli', label: 'Simli', description: 'Virtual avatar provider' },
    { value: 'tavus', label: 'Tavus', description: 'AI video avatars' },
    { value: 'anam', label: 'Anam', description: 'Conversational AI avatars' },
    { value: 'beyondpresence', label: 'Beyond Presence', description: 'Virtual presence avatars' },
    { value: 'bithuman', label: 'bitHuman', description: 'Digital human avatars' },
] as const;
