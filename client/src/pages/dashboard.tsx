import { useQuery, useMutation } from "@tanstack/react-query";
import { type Trip, type NewTrip } from "@shared/schema";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, MapPin, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { queryClient } from "@/lib/queryClient";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export default function Dashboard() {
    const { user, logoutMutation } = useAuth();
    const { data: trips, isLoading } = useQuery<Trip[]>({
        queryKey: ["/api/trips"],
    });

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b bg-card">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/">
                            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent cursor-pointer">
                                Run Your Trip
                            </span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">Welcome, {user?.name || user?.email}</span>
                        <Button variant="outline" size="sm" onClick={() => logoutMutation.mutate()}>
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-3xl font-bold">Your Trips</h1>
                    <CreateTripDialog />
                </div>

                {isLoading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                ) : trips?.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed rounded-xl">
                        <h3 className="text-lg font-medium mb-2">No trips yet</h3>
                        <p className="text-muted-foreground mb-4">Start planning your next adventure!</p>
                        <CreateTripDialog />
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {trips?.map((trip) => (
                            <TripCard key={trip.id} trip={trip} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

function TripCard({ trip }: { trip: Trip }) {
    return (
        <Link href={`/trip/${trip.id}`}>
            <Card className="cursor-pointer hover:shadow-md transition-shadow h-full flex flex-col">
                <div className="h-32 bg-muted rounded-t-xl flex items-center justify-center">
                    <MapPin className="h-10 w-10 text-muted-foreground/50" />
                </div>
                <CardHeader>
                    <CardTitle>{trip.title}</CardTitle>
                    <CardDescription>
                        {trip.startDate ? new Date(trip.startDate).toLocaleDateString() : "No dates set"}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                    <div className="flex gap-2 text-sm text-muted-foreground">
                        <span className="bg-secondary px-2 py-1 rounded-md text-xs">
                            {trip.status}
                        </span>
                        {trip.budget && (
                            <span className="bg-secondary px-2 py-1 rounded-md text-xs">
                                ${trip.budget}
                            </span>
                        )}
                    </div>
                </CardContent>
            </Card>
        </Link>
    );
}

function CreateTripDialog() {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState("");

    const createTripMutation = useMutation({
        mutationFn: async (newTrip: Partial<NewTrip>) => {
            const res = await fetch("/api/trips", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newTrip),
            });
            if (!res.ok) throw new Error(await res.text());
            return await res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["/api/trips"] });
            setOpen(false);
            setTitle("");
        },
    });

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" /> New Trip
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a new trip</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="trip-title">Trip Title</Label>
                        <Input
                            id="trip-title"
                            placeholder="e.g. Summer in Italy"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>
                    <Button
                        className="w-full"
                        onClick={() => createTripMutation.mutate({ title })}
                        disabled={!title || createTripMutation.isPending}
                    >
                        {createTripMutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Trip
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
