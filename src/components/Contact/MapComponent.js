

// File: src/components/Contact/MapComponent.js

"use client"
import React from 'react';
import { MapContainer, TileLayer, Marker, Pane } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// --- Custom Red Marker Icon ---
const redMarkerIcon = new L.Icon({
    iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});

// --- Buttons ke Icons ---
const FullscreenIcon = () => ( <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" /> </svg> );
const RecenterIcon = () => ( <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"> <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path> <circle cx="12" cy="10" r="3"></circle> </svg> );
const PlusIcon = () => ( <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"> <line x1="12" y1="5" x2="12" y2="19" /> <line x1="5" y1="12" x2="19" y2="12" /> </svg> );
const MinusIcon = () => ( <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"> <line x1="5" y1="12" x2="19" y2="12" /> </svg> );

const MapComponent = () => {
  const position = [40.7128, -74.0060]; // New York

  return (
    <div className="py-2 px-2 sm:px-4 bg-gray-300"> {/* Mobile par kam horizontal padding */}
        <div className="relative w-full h-[70vh] md:h-[90vh] rounded-xl overflow-hidden shadow-2xl">
            <MapContainer
                center={position}
                zoom={12}
                scrollWheelZoom={false}
                className="w-full h-full z-0"
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; CARTO'
                    url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png"
                />
                <Pane name="labels" style={{ zIndex: 650, pointerEvents: 'none' }} />
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}{r}.png"
                    pane="labels"
                />
                <Marker position={position} icon={redMarkerIcon} />
            </MapContainer>
            
            {/* Saare custom buttons ab map ke upar aayenge */}
            
            {/* Top-Left: Map/Satellite (RESPONSIVE) */}
            <div className="absolute top-3 left-3 bg-white rounded-lg shadow-md p-0.5 flex items-center text-xs sm:text-sm font-bold z-10 text-gray-800">
              <button className="bg-white px-3 sm:px-5 py-2 rounded-lg shadow-sm">Map</button>
              <div className="border-l h-5 mx-1 border-gray-300"></div>
              <button className="px-3 sm:px-5 py-2 text-gray-600 font-semibold">Satellite</button>
            </div>

            {/* Top-Right: Fullscreen */}
            <div className="absolute top-3 right-3 z-10">
              <button className="bg-white rounded-md shadow-md p-2.5 text-gray-700"><FullscreenIcon /></button>
            </div>

            {/* Right-Side Controls */}
            <div className="absolute right-3 top-1/2 -translate-y-12 flex flex-col items-center space-y-2 z-10 text-gray-700">
              <button className="bg-white rounded-full shadow-md p-2.5"><RecenterIcon /></button>
              <div className="w-10 h-10 bg-white rounded-lg shadow-md my-2"></div>
              <div className="bg-white rounded-lg shadow-md flex flex-col items-center">
                <button className="p-2.5 w-full"><PlusIcon/></button>
                <div className="border-b w-8/12 mx-auto border-gray-300"></div>
                <button className="p-2.5 w-full"><MinusIcon/></button>
              </div>
            </div>

            {/* Bottom Bar (RESPONSIVE) */}
            <div className="absolute bottom-0 left-0 w-full p-1.5 text-xs text-gray-400 flex justify-between items-center z-10">
                <span className="pl-2 text-gray-300">Google</span>
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <button className="hover:underline bg-black/30 text-white/90 px-2 py-1 rounded">Keyboard shortcuts</button>
                  {/* Yeh links sirf bari screen par nazar aayenge */}
                  <span className="text-gray-300 hidden sm:inline">Map data ©2025 Google</span>
                  <button className="hover:underline text-gray-300 hidden sm:inline">Terms</button>
                  <button className="hover:underline text-gray-300 hidden sm:inline">Report a map error</button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default MapComponent;