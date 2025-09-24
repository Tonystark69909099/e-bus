import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Clock, 
  Navigation, 
  Bus,
  Star,
  Filter,
  Route
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/LoginForm';
import BusMap from '../components/BusMap';

const User: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('search');
  const [searchData, setSearchData] = useState({
    source: '',
    destination: '',
    date: new Date().toISOString().split('T')[0]
  });

  // Mock data for bus results
  const busResults = [
    {
      id: 1,
      busNumber: 'BUS-001',
      route: 'Downtown - Airport',
      driver: 'John Smith',
      contact: '+1-555-0101',
      departureTime: '08:00',
      arrivalTime: '09:30',
      currentLocation: 'Central Mall',
      estimatedArrival: '5 min',
      capacity: 45,
      occupancy: 23,
      rating: 4.5,
      fare: '$12.50'
    },
    {
      id: 2,
      busNumber: 'BUS-002',
      route: 'Mall - University',
      driver: 'Sarah Johnson',
      contact: '+1-555-0102',
      departureTime: '08:15',
      arrivalTime: '09:45',
      currentLocation: 'University Campus',
      estimatedArrival: '12 min',
      capacity: 45,
      occupancy: 31,
      rating: 4.8,
      fare: '$10.00'
    },
    {
      id: 3,
      busNumber: 'BUS-003',
      route: 'Station - Hospital',
      driver: 'Mike Wilson',
      contact: '+1-555-0103',
      departureTime: '08:30',
      arrivalTime: '10:00',
      currentLocation: 'Central Station',
      estimatedArrival: '8 min',
      capacity: 45,
      occupancy: 18,
      rating: 4.3,
      fare: '$8.75'
    }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Searching buses:', searchData);
    setActiveTab('results');
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen pt-16 bg-gray-50">
        <div className="max-w-md mx-auto py-12 px-4">
          <div className="text-center mb-8">
            <Bus className="mx-auto h-12 w-12 text-blue-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900">User Portal</h1>
            <p className="text-gray-600">Please login to track buses and plan your journey</p>
          </div>
          <LoginForm userType="user" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Bus Tracking & Booking</h1>
          <p className="text-gray-600">Find and track buses for your journey</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'search', name: 'Search Buses', icon: Search },
              { id: 'results', name: 'Bus Results', icon: Bus },
              { id: 'track', name: 'Live Tracking', icon: MapPin }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-3 py-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Search Tab */}
        {activeTab === 'search' && (
          <div className="space-y-8">
            {/* Search Form */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Plan Your Journey</h2>
              <form onSubmit={handleSearch} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="inline h-4 w-4 mr-1" />
                      From (Source)
                    </label>
                    <input
                      type="text"
                      value={searchData.source}
                      onChange={(e) => setSearchData({...searchData, source: e.target.value})}
                      placeholder="Enter pickup location"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Navigation className="inline h-4 w-4 mr-1" />
                      To (Destination)
                    </label>
                    <input
                      type="text"
                      value={searchData.destination}
                      onChange={(e) => setSearchData({...searchData, destination: e.target.value})}
                      placeholder="Enter destination"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Clock className="inline h-4 w-4 mr-1" />
                      Travel Date
                    </label>
                    <input
                      type="date"
                      value={searchData.date}
                      onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full md:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg flex items-center justify-center"
                >
                  <Search className="h-5 w-5 mr-2" />
                  Search Buses
                </button>
              </form>
            </div>

            {/* Popular Routes */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Popular Routes</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { route: 'Downtown ↔ Airport', time: '45 min', buses: '3 buses' },
                  { route: 'Mall ↔ University', time: '30 min', buses: '5 buses' },
                  { route: 'Station ↔ Hospital', time: '25 min', buses: '2 buses' }
                ].map((route, index) => (
                  <div key={index} className="p-4 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{route.route}</h4>
                      <Route className="h-4 w-4 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">{route.time} • {route.buses}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results Tab */}
        {activeTab === 'results' && (
          <div className="space-y-6">
            {/* Filters */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Available Buses</h2>
                <button className="flex items-center text-blue-600 hover:text-blue-700 transition-colors">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter Results
                </button>
              </div>
              <p className="text-gray-600">Found {busResults.length} buses for your route</p>
            </div>

            {/* Bus Results */}
            <div className="space-y-4">
              {busResults.map((bus) => (
                <div key={bus.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Bus Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-center mb-3">
                        <Bus className="h-6 w-6 text-blue-600 mr-2" />
                        <h3 className="text-lg font-bold text-gray-900">{bus.busNumber}</h3>
                        <div className="ml-auto flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                          <span className="text-sm font-medium ml-1">{bus.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-2">{bus.route}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Driver: {bus.driver}</span>
                        <span>•</span>
                        <span>Contact: {bus.contact}</span>
                      </div>
                    </div>

                    {/* Timing */}
                    <div>
                      <div className="text-center mb-4">
                        <p className="text-2xl font-bold text-gray-900">{bus.departureTime}</p>
                        <p className="text-sm text-gray-600">Departure</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-semibold text-blue-600">{bus.estimatedArrival}</p>
                        <p className="text-sm text-gray-600">ETA</p>
                      </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex flex-col justify-between">
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-1">Current Location</p>
                        <p className="font-semibold text-green-600">{bus.currentLocation}</p>
                        <div className="mt-2">
                          <div className="flex justify-between text-sm text-gray-600 mb-1">
                            <span>Occupancy</span>
                            <span>{bus.occupancy}/{bus.capacity}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full" 
                              style={{ width: `${(bus.occupancy / bus.capacity) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-center">
                          <p className="text-lg font-bold text-gray-900">{bus.fare}</p>
                        </div>
                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                          Track Bus
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Live Tracking Tab */}
        {activeTab === 'track' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Live Bus Tracking</h2>
              <p className="text-gray-600 mb-6">Real-time location of buses on your route</p>
              
              {/* Map Container */}
              <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
                <BusMap />
              </div>
            </div>

            {/* Nearby Buses */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Buses Near You</h3>
              <div className="space-y-3">
                {busResults.slice(0, 2).map((bus) => (
                  <div key={bus.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Bus className="h-6 w-6 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">{bus.busNumber}</p>
                        <p className="text-sm text-gray-600">{bus.currentLocation}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-blue-600">{bus.estimatedArrival}</p>
                      <p className="text-sm text-gray-600">away</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default User;