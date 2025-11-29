"use client";

import { useState } from "react";
import { ArrowLeft, Download, Sparkles } from "lucide-react";
import Link from "next/link";
import { AgentConfig, LLM_PROVIDERS, STT_PROVIDERS, TTS_PROVIDERS, AVATAR_PROVIDERS } from "@/lib/types";
import { generatePythonAgent, downloadAsZip } from "@/lib/generator";

export default function NewAgentPage() {
    const [config, setConfig] = useState<Partial<AgentConfig>>({
        name: "",
        description: "",
        livekitUrl: "",
        livekitApiKey: "",
        livekitApiSecret: "",
        llm: {
            provider: "openai",
            model: "gpt-4o",
            systemPrompt: "You are a helpful AI assistant.",
            temperature: 0.7,
        },
        stt: {
            provider: "deepgram",
            language: "en",
            model: "nova-2",
        },
        tts: {
            provider: "openai",
            voice: "alloy",
            speed: 1.0,
        },
        advanced: {
            turnDetection: {
                enabled: true,
                threshold: 0.5,
                silenceDuration: 500,
            },
            interruptions: {
                enabled: true,
                sensitivity: 0.5,
            },
            vad: {
                enabled: true,
                threshold: 0.5,
            },
        },
        tools: [],
        mcpServers: [],
        telephony: {
            enabled: false,
        },
        avatar: {
            enabled: false,
            provider: "none",
        },
    });

    const [activeTab, setActiveTab] = useState<"general" | "llm" | "stt" | "tts" | "advanced" | "tools" | "telephony" | "avatar">("general");

    const handleExport = () => {
        if (!config.name) {
            alert("Please enter an agent name first!");
            return;
        }

        const files = generatePythonAgent(config as AgentConfig);
        downloadAsZip(files, config.name);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <button className="p-2 rounded-lg bg-slate-800/50 hover:bg-slate-700/50 transition-colors border border-slate-700">
                                <ArrowLeft className="w-5 h-5 text-gray-400" />
                            </button>
                        </Link>
                        <div>
                            <h1 className="text-3xl font-bold text-white flex items-center gap-2">
                                <Sparkles className="w-8 h-8 text-purple-400" />
                                Create New Agent
                            </h1>
                            <p className="text-gray-400 mt-1">Configure your AI voice agent</p>
                        </div>
                    </div>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg font-semibold transition-all duration-200 hover:scale-105"
                    >
                        <Download className="w-5 h-5" />
                        Export Project
                    </button>
                </div>

                <div className="grid lg:grid-cols-4 gap-6">
                    {/* Sidebar Navigation */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-900/50 rounded-xl border border-slate-700/50 p-4 sticky top-8">
                            <nav className="space-y-2">
                                {[
                                    { id: "general", label: "General", icon: "📋" },
                                    { id: "llm", label: "LLM (Brain)", icon: "🧠" },
                                    { id: "stt", label: "STT (Ears)", icon: "👂" },
                                    { id: "tts", label: "TTS (Mouth)", icon: "🗣️" },
                                    { id: "advanced", label: "Advanced", icon: "⚙️" },
                                    { id: "tools", label: "Tools & MCP", icon: "🔧" },
                                    { id: "telephony", label: "Telephony", icon: "📞" },
                                    { id: "avatar", label: "Avatar", icon: "🎭" },
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id as any)}
                                        className={`w-full text-left px-4 py-3 rounded-lg transition-all ${activeTab === tab.id
                                            ? "bg-purple-600/20 border border-purple-500/50 text-white"
                                            : "hover:bg-slate-800/50 text-gray-400 hover:text-white"
                                            }`}
                                    >
                                        <span className="mr-2">{tab.icon}</span>
                                        {tab.label}
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </div>

                    {/* Main Form */}
                    <div className="lg:col-span-3">
                        <div className="bg-slate-900/50 rounded-xl border border-slate-700/50 p-8">
                            {/* General Tab */}
                            {activeTab === "general" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">General Information</h2>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Agent Name</label>
                                        <input
                                            type="text"
                                            value={config.name}
                                            onChange={(e) => setConfig({ ...config, name: e.target.value })}
                                            placeholder="My Voice Assistant"
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                                        <textarea
                                            value={config.description}
                                            onChange={(e) => setConfig({ ...config, description: e.target.value })}
                                            placeholder="A helpful AI assistant for..."
                                            rows={3}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>

                                    <div className="border-t border-slate-700 pt-6 mt-6">
                                        <h3 className="text-xl font-semibold text-white mb-4">LiveKit Server Connection</h3>

                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">Server URL</label>
                                                <input
                                                    type="text"
                                                    value={config.livekitUrl}
                                                    onChange={(e) => setConfig({ ...config, livekitUrl: e.target.value })}
                                                    placeholder="wss://your-server.livekit.cloud"
                                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">API Key</label>
                                                <input
                                                    type="text"
                                                    value={config.livekitApiKey}
                                                    onChange={(e) => setConfig({ ...config, livekitApiKey: e.target.value })}
                                                    placeholder="APIxxxxxxxxx"
                                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-sm font-medium text-gray-300 mb-2">API Secret</label>
                                                <input
                                                    type="password"
                                                    value={config.livekitApiSecret}
                                                    onChange={(e) => setConfig({ ...config, livekitApiSecret: e.target.value })}
                                                    placeholder="••••••••••••"
                                                    className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* LLM Tab */}
                            {activeTab === "llm" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Language Model Configuration</h2>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Provider</label>
                                        <select
                                            value={config.llm?.provider}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                llm: { ...config.llm!, provider: e.target.value as any }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        >
                                            {LLM_PROVIDERS.map((p) => (
                                                <option key={p.value} value={p.value}>{p.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Model</label>
                                        <select
                                            value={config.llm?.model}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                llm: { ...config.llm!, model: e.target.value }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        >
                                            {LLM_PROVIDERS.find(p => p.value === config.llm?.provider)?.models.map((m) => (
                                                <option key={m} value={m}>{m}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">System Prompt</label>
                                        <textarea
                                            value={config.llm?.systemPrompt}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                llm: { ...config.llm!, systemPrompt: e.target.value }
                                            })}
                                            rows={6}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors font-mono text-sm"
                                        />
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Temperature</label>
                                            <input
                                                type="number"
                                                min="0"
                                                max="2"
                                                step="0.1"
                                                value={config.llm?.temperature}
                                                onChange={(e) => setConfig({
                                                    ...config,
                                                    llm: { ...config.llm!, temperature: parseFloat(e.target.value) }
                                                })}
                                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Max Tokens</label>
                                            <input
                                                type="number"
                                                value={config.llm?.maxTokens || ""}
                                                onChange={(e) => setConfig({
                                                    ...config,
                                                    llm: { ...config.llm!, maxTokens: parseInt(e.target.value) || undefined }
                                                })}
                                                placeholder="Auto"
                                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">API Key (Optional - can be set via env)</label>
                                        <input
                                            type="password"
                                            value={config.llm?.apiKey || ""}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                llm: { ...config.llm!, apiKey: e.target.value }
                                            })}
                                            placeholder="sk-..."
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* STT Tab */}
                            {activeTab === "stt" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Speech-to-Text Configuration</h2>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Provider</label>
                                        <select
                                            value={config.stt?.provider}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                stt: { ...config.stt!, provider: e.target.value as any }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        >
                                            {STT_PROVIDERS.map((p) => (
                                                <option key={p.value} value={p.value}>{p.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Model</label>
                                        <select
                                            value={config.stt?.model}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                stt: { ...config.stt!, model: e.target.value }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        >
                                            {STT_PROVIDERS.find(p => p.value === config.stt?.provider)?.models.map((m) => (
                                                <option key={m} value={m}>{m}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Language</label>
                                        <input
                                            type="text"
                                            value={config.stt?.language}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                stt: { ...config.stt!, language: e.target.value }
                                            })}
                                            placeholder="en"
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">API Key (Optional - can be set via env)</label>
                                        <input
                                            type="password"
                                            value={config.stt?.apiKey || ""}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                stt: { ...config.stt!, apiKey: e.target.value }
                                            })}
                                            placeholder="••••••••••••"
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* TTS Tab */}
                            {activeTab === "tts" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Text-to-Speech Configuration</h2>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Provider</label>
                                        <select
                                            value={config.tts?.provider}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                tts: { ...config.tts!, provider: e.target.value as any }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        >
                                            {TTS_PROVIDERS.map((p) => (
                                                <option key={p.value} value={p.value}>{p.label}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Voice</label>
                                        <select
                                            value={config.tts?.voice}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                tts: { ...config.tts!, voice: e.target.value }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        >
                                            {TTS_PROVIDERS.find(p => p.value === config.tts?.provider)?.voices.map((v) => (
                                                <option key={v} value={v}>{v}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Speed</label>
                                        <input
                                            type="number"
                                            min="0.25"
                                            max="4.0"
                                            step="0.1"
                                            value={config.tts?.speed}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                tts: { ...config.tts!, speed: parseFloat(e.target.value) }
                                            })}
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">API Key (Optional - can be set via env)</label>
                                        <input
                                            type="password"
                                            value={config.tts?.apiKey || ""}
                                            onChange={(e) => setConfig({
                                                ...config,
                                                tts: { ...config.tts!, apiKey: e.target.value }
                                            })}
                                            placeholder="••••••••••••"
                                            className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                                        />
                                    </div>
                                </div>
                            )}

                            {/* Advanced Tab */}
                            {activeTab === "advanced" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Advanced Settings</h2>

                                    <div className="space-y-6">
                                        {/* Turn Detection */}
                                        <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-lg font-semibold text-white">Turn Detection</h3>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={config.advanced?.turnDetection.enabled}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            advanced: {
                                                                ...config.advanced!,
                                                                turnDetection: {
                                                                    ...config.advanced!.turnDetection,
                                                                    enabled: e.target.checked
                                                                }
                                                            }
                                                        })}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                                </label>
                                            </div>
                                            {config.advanced?.turnDetection.enabled && (
                                                <div className="space-y-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-300 mb-2">Threshold</label>
                                                        <input
                                                            type="number"
                                                            min="0"
                                                            max="1"
                                                            step="0.1"
                                                            value={config.advanced?.turnDetection.threshold}
                                                            onChange={(e) => setConfig({
                                                                ...config,
                                                                advanced: {
                                                                    ...config.advanced!,
                                                                    turnDetection: {
                                                                        ...config.advanced!.turnDetection,
                                                                        threshold: parseFloat(e.target.value)
                                                                    }
                                                                }
                                                            })}
                                                            className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-300 mb-2">Silence Duration (ms)</label>
                                                        <input
                                                            type="number"
                                                            value={config.advanced?.turnDetection.silenceDuration}
                                                            onChange={(e) => setConfig({
                                                                ...config,
                                                                advanced: {
                                                                    ...config.advanced!,
                                                                    turnDetection: {
                                                                        ...config.advanced!.turnDetection,
                                                                        silenceDuration: parseInt(e.target.value)
                                                                    }
                                                                }
                                                            })}
                                                            className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Interruptions */}
                                        <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-lg font-semibold text-white">Interruptions</h3>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={config.advanced?.interruptions.enabled}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            advanced: {
                                                                ...config.advanced!,
                                                                interruptions: {
                                                                    ...config.advanced!.interruptions,
                                                                    enabled: e.target.checked
                                                                }
                                                            }
                                                        })}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                                </label>
                                            </div>
                                            {config.advanced?.interruptions.enabled && (
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-300 mb-2">Sensitivity</label>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max="1"
                                                        step="0.1"
                                                        value={config.advanced?.interruptions.sensitivity}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            advanced: {
                                                                ...config.advanced!,
                                                                interruptions: {
                                                                    ...config.advanced!.interruptions,
                                                                    sensitivity: parseFloat(e.target.value)
                                                                }
                                                            }
                                                        })}
                                                        className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    />
                                                </div>
                                            )}
                                        </div>

                                        {/* VAD */}
                                        <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-lg font-semibold text-white">Voice Activity Detection (VAD)</h3>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={config.advanced?.vad.enabled}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            advanced: {
                                                                ...config.advanced!,
                                                                vad: {
                                                                    ...config.advanced!.vad,
                                                                    enabled: e.target.checked
                                                                }
                                                            }
                                                        })}
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                                </label>
                                            </div>
                                            {config.advanced?.vad.enabled && (
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-300 mb-2">Threshold</label>
                                                    <input
                                                        type="number"
                                                        min="0"
                                                        max="1"
                                                        step="0.1"
                                                        value={config.advanced?.vad.threshold}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            advanced: {
                                                                ...config.advanced!,
                                                                vad: {
                                                                    ...config.advanced!.vad,
                                                                    threshold: parseFloat(e.target.value)
                                                                }
                                                            }
                                                        })}
                                                        className="w-full px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Tools & MCP Tab */}
                            {activeTab === "tools" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Tools & MCP Servers</h2>

                                    {/* Custom Tools Section */}
                                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-semibold text-white">Custom Tools</h3>
                                            <button
                                                onClick={() => setConfig({
                                                    ...config,
                                                    tools: [...(config.tools || []), { name: "", description: "", parameters: {} }]
                                                })}
                                                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm font-medium transition-colors"
                                            >
                                                + Add Tool
                                            </button>
                                        </div>
                                        {config.tools && config.tools.length > 0 ? (
                                            <div className="space-y-4">
                                                {config.tools.map((tool, index) => (
                                                    <div key={index} className="p-4 bg-slate-900/50 rounded-lg border border-slate-600">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <h4 className="text-white font-medium">Tool {index + 1}</h4>
                                                            <button
                                                                onClick={() => setConfig({
                                                                    ...config,
                                                                    tools: config.tools?.filter((_, i) => i !== index)
                                                                })}
                                                                className="text-red-400 hover:text-red-300 text-sm"
                                                            >
                                                                Remove
                                                            </button>
                                                        </div>
                                                        <div className="space-y-3">
                                                            <input
                                                                type="text"
                                                                value={tool.name}
                                                                onChange={(e) => {
                                                                    const newTools = [...(config.tools || [])];
                                                                    newTools[index] = { ...newTools[index], name: e.target.value };
                                                                    setConfig({ ...config, tools: newTools });
                                                                }}
                                                                placeholder="Tool name (e.g., get_weather)"
                                                                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                            />
                                                            <textarea
                                                                value={tool.description}
                                                                onChange={(e) => {
                                                                    const newTools = [...(config.tools || [])];
                                                                    newTools[index] = { ...newTools[index], description: e.target.value };
                                                                    setConfig({ ...config, tools: newTools });
                                                                }}
                                                                placeholder="Description of what this tool does"
                                                                rows={2}
                                                                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                            />
                                                            <textarea
                                                                value={JSON.stringify(tool.parameters, null, 2)}
                                                                onChange={(e) => {
                                                                    try {
                                                                        const newTools = [...(config.tools || [])];
                                                                        newTools[index] = { ...newTools[index], parameters: JSON.parse(e.target.value) };
                                                                        setConfig({ ...config, tools: newTools });
                                                                    } catch (err) {
                                                                        // Invalid JSON, don't update
                                                                    }
                                                                }}
                                                                placeholder='{"param1": "type", "param2": "type"}'
                                                                rows={3}
                                                                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm font-mono focus:outline-none focus:border-purple-500"
                                                            />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-400 text-sm">No custom tools defined. Click "Add Tool" to create one.</p>
                                        )}
                                    </div>

                                    {/* MCP Servers Section */}
                                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-semibold text-white">MCP Servers</h3>
                                            <button
                                                onClick={() => setConfig({
                                                    ...config,
                                                    mcpServers: [...(config.mcpServers || []), { url: "", name: "" }]
                                                })}
                                                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-sm font-medium transition-colors"
                                            >
                                                + Add MCP Server
                                            </button>
                                        </div>
                                        {config.mcpServers && config.mcpServers.length > 0 ? (
                                            <div className="space-y-4">
                                                {config.mcpServers.map((server, index) => (
                                                    <div key={index} className="p-4 bg-slate-900/50 rounded-lg border border-slate-600">
                                                        <div className="flex justify-between items-start mb-3">
                                                            <h4 className="text-white font-medium">MCP Server {index + 1}</h4>
                                                            <button
                                                                onClick={() => setConfig({
                                                                    ...config,
                                                                    mcpServers: config.mcpServers?.filter((_, i) => i !== index)
                                                                })}
                                                                className="text-red-400 hover:text-red-300 text-sm"
                                                            >
                                                                Remove
                                                            </button>
                                                        </div>
                                                        <div className="space-y-3">
                                                            <input
                                                                type="text"
                                                                value={server.name || ""}
                                                                onChange={(e) => {
                                                                    const newServers = [...(config.mcpServers || [])];
                                                                    newServers[index] = { ...newServers[index], name: e.target.value };
                                                                    setConfig({ ...config, mcpServers: newServers });
                                                                }}
                                                                placeholder="Server name (optional)"
                                                                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                            />
                                                            <input
                                                                type="text"
                                                                value={server.url}
                                                                onChange={(e) => {
                                                                    const newServers = [...(config.mcpServers || [])];
                                                                    newServers[index] = { ...newServers[index], url: e.target.value };
                                                                    setConfig({ ...config, mcpServers: newServers });
                                                                }}
                                                                placeholder="https://your-mcp-server.com"
                                                                className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                            />

                                                            {/* Authentication Configuration */}
                                                            <div className="pt-2 border-t border-slate-700/50">
                                                                <label className="block text-xs font-medium text-gray-400 mb-1">Authentication</label>
                                                                <select
                                                                    value={server.authentication?.type || 'none'}
                                                                    onChange={(e) => {
                                                                        const newServers = [...(config.mcpServers || [])];
                                                                        newServers[index] = {
                                                                            ...newServers[index],
                                                                            authentication: {
                                                                                ...newServers[index].authentication,
                                                                                type: e.target.value as any
                                                                            }
                                                                        };
                                                                        setConfig({ ...config, mcpServers: newServers });
                                                                    }}
                                                                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white text-sm focus:outline-none focus:border-purple-500 mb-2"
                                                                >
                                                                    <option value="none">None</option>
                                                                    <option value="bearer">Bearer Token</option>
                                                                    <option value="basic">Basic Auth</option>
                                                                </select>

                                                                {server.authentication?.type === 'bearer' && (
                                                                    <input
                                                                        type="password"
                                                                        value={server.authentication?.token || ""}
                                                                        onChange={(e) => {
                                                                            const newServers = [...(config.mcpServers || [])];
                                                                            newServers[index] = {
                                                                                ...newServers[index],
                                                                                authentication: {
                                                                                    ...newServers[index].authentication!,
                                                                                    token: e.target.value
                                                                                }
                                                                            };
                                                                            setConfig({ ...config, mcpServers: newServers });
                                                                        }}
                                                                        placeholder="Bearer Token"
                                                                        className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                                    />
                                                                )}

                                                                {server.authentication?.type === 'basic' && (
                                                                    <div className="grid grid-cols-2 gap-2">
                                                                        <input
                                                                            type="text"
                                                                            value={server.authentication?.username || ""}
                                                                            onChange={(e) => {
                                                                                const newServers = [...(config.mcpServers || [])];
                                                                                newServers[index] = {
                                                                                    ...newServers[index],
                                                                                    authentication: {
                                                                                        ...newServers[index].authentication!,
                                                                                        username: e.target.value
                                                                                    }
                                                                                };
                                                                                setConfig({ ...config, mcpServers: newServers });
                                                                            }}
                                                                            placeholder="Username"
                                                                            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                                        />
                                                                        <input
                                                                            type="password"
                                                                            value={server.authentication?.password || ""}
                                                                            onChange={(e) => {
                                                                                const newServers = [...(config.mcpServers || [])];
                                                                                newServers[index] = {
                                                                                    ...newServers[index],
                                                                                    authentication: {
                                                                                        ...newServers[index].authentication!,
                                                                                        password: e.target.value
                                                                                    }
                                                                                };
                                                                                setConfig({ ...config, mcpServers: newServers });
                                                                            }}
                                                                            placeholder="Password"
                                                                            className="w-full px-3 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:border-purple-500"
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-400 text-sm">No MCP servers configured. Click "Add MCP Server" to add one.</p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Telephony Tab */}
                            {activeTab === "telephony" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Telephony Configuration</h2>

                                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-semibold text-white">Enable Telephony</h3>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={config.telephony?.enabled}
                                                    onChange={(e) => setConfig({
                                                        ...config,
                                                        telephony: {
                                                            ...config.telephony!,
                                                            enabled: e.target.checked
                                                        }
                                                    })}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                            </label>
                                        </div>

                                        {config.telephony?.enabled && (
                                            <div className="space-y-4 mt-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-300 mb-2">Phone Number</label>
                                                    <input
                                                        type="text"
                                                        value={config.telephony?.phoneNumber || ""}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            telephony: {
                                                                ...config.telephony!,
                                                                phoneNumber: e.target.value
                                                            }
                                                        })}
                                                        placeholder="+1234567890"
                                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                                                    />
                                                </div>

                                                <div className="border-t border-slate-700 pt-4">
                                                    <h4 className="text-white font-medium mb-3">SIP Trunk Configuration</h4>
                                                    <div className="space-y-3">
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-300 mb-2">Trunk Type</label>
                                                            <select
                                                                value={config.telephony?.sipTrunk?.type || "both"}
                                                                onChange={(e) => setConfig({
                                                                    ...config,
                                                                    telephony: {
                                                                        ...config.telephony!,
                                                                        sipTrunk: {
                                                                            ...config.telephony?.sipTrunk!,
                                                                            type: e.target.value as any,
                                                                            provider: config.telephony?.sipTrunk?.provider || ""
                                                                        }
                                                                    }
                                                                })}
                                                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                            >
                                                                <option value="inbound">Inbound Only</option>
                                                                <option value="outbound">Outbound Only</option>
                                                                <option value="both">Both</option>
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-300 mb-2">SIP Provider</label>
                                                            <input
                                                                type="text"
                                                                value={config.telephony?.sipTrunk?.provider || ""}
                                                                onChange={(e) => setConfig({
                                                                    ...config,
                                                                    telephony: {
                                                                        ...config.telephony!,
                                                                        sipTrunk: {
                                                                            ...config.telephony?.sipTrunk!,
                                                                            provider: e.target.value,
                                                                            type: config.telephony?.sipTrunk?.type || "both"
                                                                        }
                                                                    }
                                                                })}
                                                                placeholder="e.g., Twilio, Vonage"
                                                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Avatar Tab */}
                            {activeTab === "avatar" && (
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-bold text-white mb-6">Virtual Avatar Configuration</h2>

                                    <div className="p-6 bg-slate-800/30 rounded-lg border border-slate-700">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-lg font-semibold text-white">Enable Avatar</h3>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={config.avatar?.enabled}
                                                    onChange={(e) => setConfig({
                                                        ...config,
                                                        avatar: {
                                                            ...config.avatar!,
                                                            enabled: e.target.checked
                                                        }
                                                    })}
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                                            </label>
                                        </div>

                                        {config.avatar?.enabled && (
                                            <div className="space-y-4 mt-4">
                                                <div>
                                                    <label className="block text-sm font-medium text-gray-300 mb-2">Avatar Provider</label>
                                                    <select
                                                        value={config.avatar?.provider}
                                                        onChange={(e) => setConfig({
                                                            ...config,
                                                            avatar: {
                                                                ...config.avatar!,
                                                                provider: e.target.value as any
                                                            }
                                                        })}
                                                        className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-purple-500"
                                                    >
                                                        {AVATAR_PROVIDERS.map((p) => (
                                                            <option key={p.value} value={p.value}>
                                                                {p.label} {p.description ? `- ${p.description}` : ""}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </div>

                                                {config.avatar?.provider !== "none" && (
                                                    <>
                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-300 mb-2">Avatar ID</label>
                                                            <input
                                                                type="text"
                                                                value={config.avatar?.avatarId || ""}
                                                                onChange={(e) => setConfig({
                                                                    ...config,
                                                                    avatar: {
                                                                        ...config.avatar!,
                                                                        avatarId: e.target.value
                                                                    }
                                                                })}
                                                                placeholder="Avatar ID from provider"
                                                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                                                            />
                                                        </div>

                                                        <div>
                                                            <label className="block text-sm font-medium text-gray-300 mb-2">API Key (Optional - can be set via env)</label>
                                                            <input
                                                                type="password"
                                                                value={config.avatar?.apiKey || ""}
                                                                onChange={(e) => setConfig({
                                                                    ...config,
                                                                    avatar: {
                                                                        ...config.avatar!,
                                                                        apiKey: e.target.value
                                                                    }
                                                                })}
                                                                placeholder="••••••••••••"
                                                                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
                                                            />
                                                        </div>
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
