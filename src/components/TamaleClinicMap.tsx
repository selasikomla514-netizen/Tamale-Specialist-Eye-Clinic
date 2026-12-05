import React, {useState} from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {CLINIC_INFO} from '../config/clinic';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

const ClinicMapMarker: React.FC<{directionsUrl: string}> = ({directionsUrl}) => {
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={CLINIC_INFO.mapCoordinates}
        onClick={() => setInfoOpen((open) => !open)}
        title={CLINIC_INFO.name}
      >
        <Pin
          background="#1261A0"
          borderColor="#092B4C"
          glyphColor="#FFFFFF"
          scale={1.15}
        />
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#333333]">
            <p className="font-[Poppins] font-semibold text-sm text-[#092B4C]">
              {CLINIC_INFO.name}
            </p>
            <p className="text-xs text-[#333333]/80 mt-1">
              {CLINIC_INFO.address}
              <br />
              {CLINIC_INFO.location}
            </p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#1261A0] hover:underline mt-2"
            >
              <span>Get Directions</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

interface TamaleClinicMapProps {
  quotaExceeded?: boolean;
}

export const TamaleClinicMap: React.FC<TamaleClinicMapProps> = ({
  quotaExceeded = false,
}) => {
  const {lat, lng} = CLINIC_INFO.mapCoordinates;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  const hasKey = Boolean(MAPS_API_KEY && MAPS_API_KEY.trim().length > 0);

  if (!hasKey || quotaExceeded) {
    return (
      <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-8 h-[400px] flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-full bg-[#1261A0]/10 text-[#1261A0] flex items-center justify-center mb-4">
          <MapPin className="w-6 h-6" aria-hidden="true" />
        </div>
        <h3 className="font-[Poppins] text-lg font-semibold text-[#092B4C]">
          {CLINIC_INFO.name} — {CLINIC_INFO.location}
        </h3>
        <p className="text-sm text-[#333333]/80 max-w-md mt-2">
          {CLINIC_INFO.address} &middot; Coordinates: {lat.toFixed(4)}, {lng.toFixed(4)}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-sm font-semibold transition-colors"
        >
          <span>GET DIRECTIONS</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="w-full h-[400px] rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-[#F4F7FA]">
        <APIProvider
          apiKey={MAPS_API_KEY!}
          libraries={['marker']}
          language="en"
          region="GH"
        >
          <GoogleMap
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            defaultCenter={CLINIC_INFO.mapCoordinates}
            defaultZoom={14}
            gestureHandling="cooperative"
            className="w-full h-full"
          >
            <ClinicMapMarker directionsUrl={directionsUrl} />
          </GoogleMap>
        </APIProvider>
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-sm text-[#333333]/80">
          Location: <span className="font-medium text-[#092B4C]">{CLINIC_INFO.address}, {CLINIC_INFO.location}</span>
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#1261A0] hover:bg-[#092B4C] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <span>GET DIRECTIONS</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
