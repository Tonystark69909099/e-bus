import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const BusMap: React.FC = () => {
  // Mock bus locations
  const buses = [
    { id: 1, number: 'BUS-001', lat: 40.7128, lng: -74.0060, status: 'active' },
    { id: 2, number: 'BUS-002', lat: 40.7589, lng: -73.9851, status: 'active' },
    { id: 3, number: 'BUS-003', lat: 40.7505, lng: -73.9934, status: 'inactive' }
  ];

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-gray-300 rounded-lg"></div>
      </div>

      {/* Map Content */}
      <div className="relative z-10 p-6 h-full flex flex-col items-center justify-center">
        <div className="text-center mb-6">
          <Navigation className="h-12 w-12 text-blue-600 mx-auto mb-2" />
          <h3 className="text-xl font-bold text-gray-900">Interactive Bus Map</h3>
          <p className="text-gray-600">Real-time bus locations and routes</p>
        </div>

        {/* Mock Bus Markers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-lg">
          {buses.map((bus) => (
            <div
              key={bus.id}
              className={`p-4 rounded-lg border-2 text-center transition-colors ${
                bus.status === 'active'
                  ? 'bg-green-50 border-green-300 hover:bg-green-100'
                  : 'bg-red-50 border-red-300'
              }`}
            >
              <MapPin className={`h-6 w-6 mx-auto mb-2 ${
                bus.status === 'active' ? 'text-green-600' : 'text-red-600'
              }`} />
              <p className="font-semibold text-gray-900">{bus.number}</p>
              <p className={`text-sm capitalize ${
                bus.status === 'active' ? 'text-green-600' : 'text-red-600'
              }`}>
                {bus.status}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-2">
            This is a demo map interface. In production, this would show:
          </p>
          <ul className="text-xs text-gray-500 space-y-1">
            <li>• Real-time GPS coordinates</li>
            <li>• Interactive route visualization</li>
            <li>• Bus stop locations</li>
            <li>• Traffic conditions</li>
          </ul>
        </div>
      </div>

      {/* Map Integration Note */}
      <div className="absolute bottom-2 right-2 bg-white/90 p-2 rounded text-xs text-gray-600">
        Map powered by OpenStreetMap
      </div>
    </div>
  );
};

export default BusMap;