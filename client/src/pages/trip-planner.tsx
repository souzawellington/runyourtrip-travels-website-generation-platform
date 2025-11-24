import { useRoute, Link } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { type Trip } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar, Plane, Hotel, FileText, Share2, Settings, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import Map from "@/components/Map";
import PlaceSearch from "@/components/PlaceSearch";
import { APIProvider } from "@vis.gl/react-google-maps";
import { queryClient } from "@/lib/queryClient";
import { toast } from "sonner";

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "";

export default function TripPlanner() {
    const [_match, params] = useRoute("/trip/:id");
    const tripId = params?.id;
    const [activeTab, setActiveTab] = useState("map");

    const { data: trip, isLoading } = useQuery<Trip>({
        queryKey: [`/api/trips/${tripId}`],
        enabled: !!tripId,
    });

    const addPlaceMutation = useMutation({
        mutationFn: async (place: google.maps.places.PlaceResult) => {
            const res = await fetch(`/api/trips/${tripId}/places`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    placeId: place.place_id,
                    name: place.name,
                    address: place.formatted_address,
                    lat: place.geometry?.location?.lat(),
                    lng: place.geometry?.location?.lng(),
                    notes: "",
                    order: 0,
                }),
            });
            if (!res.ok) throw new Error(await res.text());
            return await res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [`/api/trips/${tripId}/places`] });
            toast.success("Place added to itinerary");
        },
        onError: (error) => {
            toast.error(`Failed to add place: ${error.message}`);
        },
    });

    if (isLoading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    if (!trip) {
        return <div className="flex items-center justify-center min-h-screen">Trip not found</div>;
    }

    if (!GOOGLE_MAPS_API_KEY) {
        return (
            <div className="flex items-center justify-center min-h-screen flex-col gap-4">
                <h1 className="text-xl font-bold">Configuration Required</h1>
                <p>Please add VITE_GOOGLE_MAPS_API_KEY to your .env file.</p>
                <Link href="/dashboard"><Button>Back to Dashboard</Button></Link>
            </div>
        );
    }

    return (
        <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
            <div className="flex h-screen bg-background overflow-hidden">
                {/* Sidebar */}
                <aside className="w-80 border-r bg-card flex flex-col z-10 shadow-lg">
                    <div className="p-4 border-b space-y-4">
                        <div>
                            <Link href="/dashboard">
                                <Button variant="ghost" size="sm" className="mb-2 -ml-2 text-muted-foreground">
                                    <ArrowLeft className="h-4 w-4 mr-1" /> Back
                                </Button>
                            </Link>
                            <h1 className="font-bold truncate text-lg" title={trip.title}>{trip.title}</h1>
                            <p className="text-xs text-muted-foreground">
                                {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : "No dates set"}
                            </p>
                        </div>

                        <PlaceSearch onPlaceSelect={(place) => addPlaceMutation.mutate(place)} />
                    </div>

                    <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
                        <NavItem
                            icon={<MapPin className="h-4 w-4" />}
                            label="Map & Route"
                            active={activeTab === "map"}
                            onClick={() => setActiveTab("map")}
                        />
                        <NavItem
                            icon={<Calendar className="h-4 w-4" />}
                            label="Itinerary"
                            active={activeTab === "itinerary"}
                            onClick={() => setActiveTab("itinerary")}
                        />
                        <NavItem
                            icon={<Plane className="h-4 w-4" />}
                            label="Flights"
                            active={activeTab === "flights"}
                            onClick={() => setActiveTab("flights")}
                        />
                        <NavItem
                            icon={<Hotel className="h-4 w-4" />}
                            label="Stays"
                            active={activeTab === "stays"}
                            onClick={() => setActiveTab("stays")}
                        />
                        <NavItem
                            icon={<FileText className="h-4 w-4" />}
                            label="Notes"
                            active={activeTab === "notes"}
                            onClick={() => setActiveTab("notes")}
                        />
                    </nav>

                    <div className="p-2 border-t space-y-1">
                        <NavItem
                            icon={<Share2 className="h-4 w-4" />}
                            label="Share & Export"
                            active={activeTab === "share"}
                            onClick={() => setActiveTab("share")}
                        />
                        <NavItem
                            icon={<Settings className="h-4 w-4" />}
                            label="Settings"
                            active={activeTab === "settings"}
                            onClick={() => setActiveTab("settings")}
                        />
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden relative">
                    {activeTab === "map" && <Map trip={trip} />}
                    {activeTab !== "map" && (
                        <div className="flex-1 p-8 overflow-y-auto">
                            <h2 className="text-2xl font-bold mb-4 capitalize">{activeTab}</h2>
                            <p className="text-muted-foreground">This module is under construction.</p>
                        </div>
                    )}
                </main>
            </div>
        </APIProvider>
    );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "w-full flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
        >
            {icon}
            {label}
        </button>
    );
}
