import Link from "next/link";

export default function AgentsPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
            <div className="container mx-auto px-4 py-16">
                <div className="text-center">
                    <h1 className="text-4xl font-bold text-white mb-4">Manage Agents</h1>
                    <p className="text-gray-400 mb-8">
                        This feature will allow you to view and manage your deployed agents.
                    </p>
                    <Link href="/">
                        <button className="px-6 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-semibold transition-colors">
                            Back to Home
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
