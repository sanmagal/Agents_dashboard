import Link from "next/link";
import { Sparkles, Plus, List } from "lucide-react";

export default function Home() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
            <div className="container mx-auto px-4 py-16">
                {/* Header */}
                <header className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <Sparkles className="w-12 h-12 text-purple-400" />
                        <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            LiveKit Agents Dashboard
                        </h1>
                    </div>
                    <p className="text-gray-400 text-lg">
                        Create and manage AI voice agents with ease
                    </p>
                </header>

                {/* Main Actions */}
                <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {/* Create New Agent Card */}
                    <Link href="/agents/new">
                        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-900/50 to-pink-900/50 p-8 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:scale-105 cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4 group-hover:bg-purple-500/30 transition-colors">
                                    <Plus className="w-8 h-8 text-purple-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-2">Create New Agent</h2>
                                <p className="text-gray-400">
                                    Configure a new AI voice agent with custom models and settings
                                </p>
                            </div>
                        </div>
                    </Link>

                    {/* Manage Agents Card */}
                    <Link href="/agents">
                        <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-900/50 to-cyan-900/50 p-8 border border-blue-500/20 hover:border-blue-500/40 transition-all duration-300 hover:scale-105 cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-500/30 transition-colors">
                                    <List className="w-8 h-8 text-blue-400" />
                                </div>
                                <h2 className="text-2xl font-bold text-white mb-2">Manage Agents</h2>
                                <p className="text-gray-400">
                                    View and manage your existing AI agents
                                </p>
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Features Grid */}
                <div className="mt-16 max-w-6xl mx-auto">
                    <h3 className="text-2xl font-bold text-center mb-8 text-white">Features</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            { title: "Multiple AI Providers", desc: "OpenAI, Anthropic, Deepgram, ElevenLabs & more" },
                            { title: "Turn Detection", desc: "Advanced conversation flow control" },
                            { title: "Docker Ready", desc: "Deploy to Coolify with one click" },
                            { title: "Custom Tools", desc: "Define custom functions for your agents" },
                            { title: "Multi-Agent Handoff", desc: "Build complex workflows" },
                            { title: "Real-time Voice", desc: "Low-latency WebRTC communication" },
                        ].map((feature, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-xl bg-slate-900/50 border border-slate-700/50 hover:border-slate-600 transition-colors"
                            >
                                <h4 className="font-semibold text-white mb-2">{feature.title}</h4>
                                <p className="text-sm text-gray-400">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
