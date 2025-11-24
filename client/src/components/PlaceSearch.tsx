import { useEffect, useState } from "react";
import { useMapsLibrary } from "@vis.gl/react-google-maps";
import { Input } from "@/components/ui/input";

import { Search, Loader2 } from "lucide-react";

interface PlaceResult {
    place_id: string;
    description: string;
    structured_formatting: {
        main_text: string;
        secondary_text: string;
    };
}

export default function PlaceSearch({ onPlaceSelect }: { onPlaceSelect: (place: google.maps.places.PlaceResult) => void }) {
    const placesLib = useMapsLibrary("places");
    const [sessionToken, setSessionToken] = useState<google.maps.places.AutocompleteSessionToken>();
    const [autocompleteService, setAutocompleteService] = useState<google.maps.places.AutocompleteService | null>(null);
    const [placesService, setPlacesService] = useState<google.maps.places.PlacesService | null>(null);

    const [query, setQuery] = useState("");
    const [results, setResults] = useState<PlaceResult[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (!placesLib) return;

        setAutocompleteService(new placesLib.AutocompleteService());
        setPlacesService(new placesLib.PlacesService(document.createElement("div")));
        setSessionToken(new placesLib.AutocompleteSessionToken());
    }, [placesLib]);

    useEffect(() => {
        if (!autocompleteService || !query) {
            setResults([]);
            return;
        }

        const timer = setTimeout(() => {
            setIsLoading(true);
            autocompleteService.getPlacePredictions(
                { input: query, sessionToken },
                (predictions, status) => {
                    setIsLoading(false);
                    if (status === google.maps.places.PlacesServiceStatus.OK && predictions) {
                        setResults(predictions as unknown as PlaceResult[]);
                    } else {
                        setResults([]);
                    }
                }
            );
        }, 300);

        return () => clearTimeout(timer);
    }, [query, autocompleteService, sessionToken]);

    const handleSelect = (placeId: string) => {
        if (!placesService) return;

        placesService.getDetails(
            { placeId, fields: ["name", "formatted_address", "geometry", "photos", "rating", "types"] },
            (place, status) => {
                if (status === google.maps.places.PlacesServiceStatus.OK && place) {
                    onPlaceSelect(place);
                    setQuery("");
                    setResults([]);
                    // Refresh token after selection
                    if (placesLib) {
                        setSessionToken(new placesLib.AutocompleteSessionToken());
                    }
                }
            }
        );
    };

    return (
        <div className="relative">
            <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search places..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="pl-8"
                />
                {isLoading && (
                    <div className="absolute right-2 top-2.5">
                        <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    </div>
                )}
            </div>

            {results.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-popover border rounded-md shadow-md max-h-60 overflow-auto">
                    {results.map((result) => (
                        <button
                            key={result.place_id}
                            className="w-full text-left px-4 py-2 hover:bg-accent hover:text-accent-foreground text-sm"
                            onClick={() => handleSelect(result.place_id)}
                        >
                            <div className="font-medium">{result.structured_formatting.main_text}</div>
                            <div className="text-xs text-muted-foreground">{result.structured_formatting.secondary_text}</div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
