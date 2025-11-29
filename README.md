# LiveKit Agents Dashboard

A modern, feature-rich dashboard for creating and configuring LiveKit voice agents with advanced options.

## Features

### Core Configuration
- **LLM Providers**: OpenAI, Anthropic, Groq, Google, Together AI, Cerebras, Ollama, Mistral AI, AWS Bedrock, Azure OpenAI, DeepSeek, Fireworks, Perplexity, xAI, and more
- **STT Providers**: Deepgram, OpenAI Whisper, Google Cloud, Azure Speech, AssemblyAI, AWS Transcribe, fal.ai, Gladia, Speechmatics, and more
- **TTS Providers**: ElevenLabs, OpenAI TTS, Google Cloud, Azure Speech, Cartesia, AWS Polly, Hume, Inworld, Deepgram TTS, and more

### Advanced Features
- **Tools & MCP Servers**: Configure custom function calling tools and connect to external MCP servers with authentication support (Bearer Token, Basic Auth)
- **Telephony**: Enable SIP trunking for inbound/outbound calls
- **Virtual Avatar**: Integrate with avatar providers like Hedra, Simli, Tavus, and Anam
- **Advanced Settings**: Turn detection, interruptions, and voice activity detection (VAD)

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+ (for running generated agents)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/sanmagal/Agents_dashboard.git
cd Agents_dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

1. Navigate to "Create New Agent"
2. Configure your agent:
   - Set general information (name, description)
   - Choose LLM, STT, and TTS providers
   - Configure advanced settings
   - Add tools, MCP servers, telephony, or avatar support
3. Click "Generate Agent" to download your configured agent files
4. Extract the files and run:
```bash
pip install -r requirements.txt
python agent.py
```

## Generated Files

The dashboard generates a complete agent package:
- `agent.py` - Main agent code
- `requirements.txt` - Python dependencies
- `Dockerfile` - Container configuration
- `.env.example` - Environment variable template
- `README.md` - Setup instructions

## Technology Stack

- **Frontend**: Next.js 15, React, TypeScript, Tailwind CSS
- **Code Generation**: Dynamic Python code generation based on configuration
- **LiveKit**: Voice agent framework with extensive plugin support

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
