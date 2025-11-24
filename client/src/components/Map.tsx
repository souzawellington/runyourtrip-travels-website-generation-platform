import { Map as GoogleMap, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";
import { type Trip } from "@shared/schema";

export default function Map({ trip: _trip }: { trip: Trip }) {

    // Default center (e.g., World or a specific location)
    const defaultCenter = { lat: 20, lng: 0 };
    const defaultZoom = 2;

    return (
        <div className="flex-1 h-full w-full">
            <GoogleMap
                defaultCenter={defaultCenter}
                defaultZoom={defaultZoom}
                mapId="DEMO_MAP_ID"
                className="h-full w-full"
            >
                <AdvancedMarker position={defaultCenter}>
                    <Pin background={"#FBBC04"} glyphColor={"#000"} borderColor={"#000"} />
                </AdvancedMarker>
            </GoogleMap>
        </div>
    );
}
