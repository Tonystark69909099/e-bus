import React, { useState } from 'react';
import { 
  Truck, 
  MapPin, 
  Clock, 
  Users, 
  Navigation,
  Settings,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import LoginForm from '../components/LoginForm';

const Driver: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [busDetails, setBusDetails] = useState({
    busNumber: 'BUS-001',
    route: 'Downtown - Airport',
    capacity: '45',
    contactNumber: '+1-555-0101',
    departureTime: '08:00',
    arrivalTime: '09:30',
    currentLocation: 'Downtown Station'
  });

  const [isOnDuty, setIsOnDuty] = useState(false);

  // Mock data
  const todaySchedule = [
    { time: '08:00', location: 'Downtown Station', status: 'completed' },
    { time: '08:30', location: 'Central Mall', status: 'completed' },
    { time: '09:00', location: 'University Campus', status: 'current' },
    { time: '09:30', location: 'Airport Terminal', status: 'pending' }
  ];

  const stats = {
    tripsToday: 3,
    passengersServed: 127,
    onTimePerformance: 98,
    nextStop: 'Airport Terminal'
  };

  const handleBusDetailsUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updating bus details:', busDetails);
    // Add Firebase update logic here
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen pt-16 bg-gray-50">
        <div className="max-w-md mx-auto py-12 px-4">
          <div className="text-center mb-8">
            <Truck className="mx-auto h-12 w-12 text-blue-600 mb-4" />
            <h1 className="text-3xl font-bold text-gray-900">Driver Portal</h1>
            <p className="text-gray-600">Please login to access your dashboard</p>
          </div>
          <LoginForm userType="driver" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Driver Dashboard</h1>
              <p className="text-gray-600">Welcome back, John Smith</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsOnDuty(!isOnDuty)}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                  isOnDuty 
                    ? 'bg-red-600 text-white hover:bg-red-700' 
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {isOnDuty ? 'End Shift' : 'Start Shift'}
              </button>
            </div>
          </div>
        </div>

        {/* Status Banner */}
        <div className={`mb-8 p-4 rounded-lg border-l-4 ${
          isOnDuty 
            ? 'bg-green-50 border-green-400' 
            : 'bg-yellow-50 border-yellow-400'
        }`}>
          <div className="flex items-center">
            {isOnDuty ? (
              <CheckCircle className="h-5 w-5 text-green-400 mr-3" />
            ) : (
              <AlertCircle className="h-5 w-5 text-yellow-400 mr-3" />
            )}
            <div>
              <p className="font-semibold">
                {isOnDuty ? 'On Duty - Active Route' : 'Off Duty'}
              </p>
              <p className="text-sm text-gray-600">
                {isOnDuty 
                  ? `Currently serving route: ${busDetails.route}` 
                  : 'Click "Start Shift" to begin your route'
                }
              </p>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'dashboard', name: 'Dashboard', icon: Truck },
              { id: 'schedule', name: 'Schedule', icon: Clock },
              { id: 'details', name: 'Bus Details', icon: Settings }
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

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Trips Today</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.tripsToday}</p>
                  </div>
                  <Navigation className="h-10 w-10 text-blue-600" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Passengers Served</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.passengersServed}</p>
                  </div>
                  <Users className="h-10 w-10 text-green-600" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">On-Time Performance</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.onTimePerformance}%</p>
                  </div>
                  <Clock className="h-10 w-10 text-yellow-600" />
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Next Stop</p>
                    <p className="text-lg font-bold text-gray-900">{stats.nextStop}</p>
                  </div>
                  <MapPin className="h-10 w-10 text-purple-600" />
                </div>
              </div>
            </div>

            {/* Current Route Status */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Current Route Status</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Route Information</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Bus Number:</span>
                      <span className="font-semibold">{busDetails.busNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Route:</span>
                      <span className="font-semibold">{busDetails.route}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">{busDetails.capacity} passengers</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Current Location:</span>
                      <span className="font-semibold text-blue-600">{busDetails.currentLocation}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Today's Performance</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Departure Time:</span>
                      <span className="font-semibold">{busDetails.departureTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Expected Arrival:</span>
                      <span className="font-semibold">{busDetails.arrivalTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`font-semibold ${isOnDuty ? 'text-green-600' : 'text-yellow-600'}`}>
                        {isOnDuty ? 'On Route' : 'Off Duty'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center">
                  <MapPin className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <span className="text-sm font-medium">Update Location</span>
                </button>
                <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center">
                  <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <span className="text-sm font-medium">Report Delay</span>
                </button>
                <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center">
                  <AlertCircle className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
                  <span className="text-sm font-medium">Emergency Alert</span>
                </button>
                <button className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-center">
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <span className="text-sm font-medium">Passenger Count</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Today's Schedule</h2>
            <div className="space-y-4">
              {todaySchedule.map((stop, index) => (
                <div key={index} className="flex items-center space-x-4 p-4 rounded-lg border border-gray-200">
                  <div className={`w-4 h-4 rounded-full ${
                    stop.status === 'completed' ? 'bg-green-500' :
                    stop.status === 'current' ? 'bg-blue-500' : 'bg-gray-300'
                  }`}></div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-900">{stop.location}</p>
                        <p className="text-sm text-gray-600">{stop.time}</p>
                      </div>
                      <div>
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          stop.status === 'completed' ? 'bg-green-100 text-green-800' :
                          stop.status === 'current' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {stop.status === 'current' ? 'Current Stop' : 
                           stop.status === 'completed' ? 'Completed' : 'Upcoming'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bus Details Tab */}
        {activeTab === 'details' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Bus Details Management</h2>
            <form onSubmit={handleBusDetailsUpdate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bus Number</label>
                  <input
                    type="text"
                    value={busDetails.busNumber}
                    onChange={(e) => setBusDetails({...busDetails, busNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Route</label>
                  <input
                    type="text"
                    value={busDetails.route}
                    onChange={(e) => setBusDetails({...busDetails, route: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Capacity</label>
                  <input
                    type="number"
                    value={busDetails.capacity}
                    onChange={(e) => setBusDetails({...busDetails, capacity: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
                  <input
                    type="tel"
                    value={busDetails.contactNumber}
                    onChange={(e) => setBusDetails({...busDetails, contactNumber: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Departure Time</label>
                  <input
                    type="time"
                    value={busDetails.departureTime}
                    onChange={(e) => setBusDetails({...busDetails, departureTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Arrival Time</label>
                  <input
                    type="time"
                    value={busDetails.arrivalTime}
                    onChange={(e) => setBusDetails({...busDetails, arrivalTime: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Current Location</label>
                <input
                  type="text"
                  value={busDetails.currentLocation}
                  onChange={(e) => setBusDetails({...busDetails, currentLocation: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Update Bus Details
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Driver;