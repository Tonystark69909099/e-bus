import React from 'react';
import { Target, Eye, Code, Database, Smartphone, Globe } from 'lucide-react';

const About: React.FC = () => {
  const technologies = [
    { name: 'HTML5', icon: Code, description: 'Modern markup for structure' },
    { name: 'CSS3 & Tailwind', icon: Smartphone, description: 'Responsive styling framework' },
    { name: 'JavaScript & React', icon: Globe, description: 'Interactive user interfaces' },
    { name: 'Firebase', icon: Database, description: 'Real-time database & authentication' }
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">About EbusTrack</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing public transportation through innovative technology and real-time solutions
              that connect passengers, drivers, and fleet managers in a seamless ecosystem.
            </p>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Project Overview</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p>
                  EbusTrack is a comprehensive bus management system designed to address the critical 
                  challenges in modern public transportation. Our platform provides real-time bus 
                  tracking, efficient fleet management, and enhanced passenger experience through 
                  innovative technology solutions.
                </p>
                <p>
                  The system serves three primary user groups: administrators who manage fleet operations, 
                  drivers who update bus locations and schedules, and passengers who track buses and 
                  plan their journeys accordingly.
                </p>
                <p>
                  Built with modern web technologies and powered by Firebase, EbusTrack ensures 
                  reliability, scalability, and real-time data synchronization across all platforms.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1209843/pexels-photo-1209843.jpeg?auto=compress&cs=tinysrgb&w=600" 
                alt="Transportation Technology" 
                className="rounded-2xl shadow-xl w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement & Objectives */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Objectives & Problem Statement</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Addressing key challenges in public transportation through technology-driven solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-red-600">Problem Statement</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Passengers face uncertainty about bus arrival times and locations
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Inefficient fleet management leads to operational delays
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Lack of real-time communication between stakeholders
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Limited visibility into route performance and passenger demand
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-green-600">Our Objectives</h3>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Provide real-time bus location tracking for passengers
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Enable efficient fleet management for administrators
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Streamline driver operations and schedule management
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  Improve overall passenger satisfaction and experience
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technologies Used</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with modern, reliable technologies for optimal performance and scalability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {technologies.map((tech, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4 group-hover:bg-blue-700 transition-colors">
                  <tech.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{tech.name}</h3>
                <p className="text-gray-600 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-blue-50 p-8 rounded-2xl">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Domain: Transportation Technology</h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Our platform operates in the transportation domain, focusing on intelligent transit solutions 
                that leverage IoT, GPS tracking, and real-time data processing to create smarter public transportation systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-blue-100 leading-relaxed text-lg">
                To revolutionize public transportation by providing innovative, user-friendly solutions that 
                connect passengers, drivers, and fleet managers through real-time technology, ultimately 
                making public transit more efficient, reliable, and accessible for everyone.
              </p>
            </div>

            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
                <Eye className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
              <p className="text-blue-100 leading-relaxed text-lg">
                To create a world where public transportation is seamlessly integrated with smart technology, 
                providing passengers with predictable, efficient, and comfortable travel experiences while 
                enabling transport operators to optimize their services through data-driven insights.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive features designed for all stakeholders in the transportation ecosystem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-blue-600 mb-4">For Passengers</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Real-time bus location tracking</li>
                <li>• Route planning and optimization</li>
                <li>• Arrival time predictions</li>
                <li>• User-friendly mobile interface</li>
              </ul>
            </div>

            <div className="bg-green-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-green-600 mb-4">For Drivers</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Easy schedule management</li>
                <li>• Route information updates</li>
                <li>• Real-time location sharing</li>
                <li>• Performance analytics</li>
              </ul>
            </div>

            <div className="bg-yellow-50 p-8 rounded-xl">
              <h3 className="text-xl font-bold text-yellow-600 mb-4">For Administrators</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Fleet management dashboard</li>
                <li>• Driver account management</li>
                <li>• Route optimization tools</li>
                <li>• Comprehensive reporting</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;