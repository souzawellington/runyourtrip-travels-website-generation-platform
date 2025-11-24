import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Calendar, Plane, Share2 } from "lucide-react";

export default function Home() {
    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Navbar */}
            <header className="border-b">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                        Run Your Trip
                    </div>
                    <nav className="hidden md:flex gap-6">
                        <a href="#features" className="text-sm font-medium hover:text-primary">Features</a>
                        <a href="#pricing" className="text-sm font-medium hover:text-primary">Pricing</a>
                        <a href="#about" className="text-sm font-medium hover:text-primary">About</a>
                    </nav>
                    <div className="flex gap-4">
                        <Link href="/auth">
                            <Button variant="ghost">Log in</Button>
                        </Link>
                        <Link href="/auth">
                            <Button>Get Started</Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <main className="flex-1">
                <section className="py-20 md:py-32 text-center container mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
                        Run Your Trip. <br />
                        <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-gray-900 bg-clip-text text-transparent">
                            Own the Journey.
                        </span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                        The all-in-one travel platform for planning, tracking, and sharing your adventures.
                        From flights to hotels, maps to memories.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/auth">
                            <Button size="lg" className="gap-2">
                                Start Planning <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Button size="lg" variant="outline">
                            View Demo
                        </Button>
                    </div>
                </section>

                {/* Features Grid */}
                <section id="features" className="py-20 bg-muted/50">
                    <div className="container mx-auto px-4">
                        <h2 className="text-3xl font-bold text-center mb-12">Everything you need to travel</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <FeatureCard
                                icon={<MapPin className="h-10 w-10 text-blue-500" />}
                                title="Smart Maps"
                                description="Interactive maps with pins, routes, and local insights."
                            />
                            <FeatureCard
                                icon={<Calendar className="h-10 w-10 text-violet-500" />}
                                title="Itinerary Builder"
                                description="Drag-and-drop scheduling with weather integration."
                            />
                            <FeatureCard
                                icon={<Plane className="h-10 w-10 text-indigo-500" />}
                                title="Travel Logistics"
                                description="Track flights, hotels, and budgets in one place."
                            />
                            <FeatureCard
                                icon={<Share2 className="h-10 w-10 text-pink-500" />}
                                title="Share & Export"
                                description="Generate PDF guides and video bumpers for your trip."
                            />
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t py-12 bg-muted/20">
                <div className="container mx-auto px-4 text-center text-muted-foreground">
                    <p>&copy; 2024 Run Your Trip. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="bg-card p-6 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
            <div className="mb-4">{icon}</div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
        </div>
    );
}
