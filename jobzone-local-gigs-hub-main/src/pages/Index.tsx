
import React, { useState, useEffect } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { TaskCard } from '../components/tasks/TaskCard';
import { useTask } from '../contexts/TaskContext';
import { useAuth } from '../contexts/AuthContext';
import { useWallet } from '../contexts/WalletContext';
import { MapPin, ArrowRight, Search, Briefcase, Wrench, Car, Package, Home as HomeIcon, Scissors, Wallet } from 'lucide-react';

const Index = () => {
  const { tasks } = useTask();
  const { currentUser } = useAuth();
  const { balance } = useWallet();
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locationName, setLocationName] = useState('Detecting location...');

  // Categories for quick navigation
  const categories = [
    { id: 'delivery', name: 'Delivery', icon: <Package className="h-6 w-6" /> },
    { id: 'repair', name: 'Repairs', icon: <Wrench className="h-6 w-6" /> },
    { id: 'vehicle', name: 'Vehicle', icon: <Car className="h-6 w-6" /> },
    { id: 'household', name: 'Household', icon: <HomeIcon className="h-6 w-6" /> },
    { id: 'beauty', name: 'Beauty', icon: <Scissors className="h-6 w-6" /> },
    { id: 'other', name: 'Other', icon: <Briefcase className="h-6 w-6" /> },
  ];

  // Mock nearby tasks for demo
  const nearbyTasks = tasks.filter(task => task.status === 'open').slice(0, 5);
  
  // Mock recent tasks for demo
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 3);

  // Get user's location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocationName('Belagavi'); // Changed from Jaipur to Belagavi
        },
        () => {
          setLocationName('Location access denied');
        }
      );
    } else {
      setLocationName('Geolocation not supported');
    }
  }, []);

  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        {/* Location Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <MapPin className="h-5 w-5 text-jobzone-primary mr-2" />
            <span className="text-gray-800 font-medium">{locationName}</span>
          </div>
          
          {currentUser ? (
            <a href="/wallet" className="flex items-center text-jobzone-secondary bg-orange-50 px-3 py-1 rounded-full">
              <Wallet className="h-4 w-4 mr-1 text-jobzone-primary" />
              <span className="text-sm font-medium">₹{currentUser.walletBalance}</span>
            </a>
          ) : (
            <div></div>
          )}
        </div>

        {/* Hero Section */}
        <div className="bg-gradient-to-r from-jobzone-primary to-orange-500 text-white rounded-xl p-6 mb-8">
          <h1 className="text-2xl font-bold mb-2">Find local help, fast!</h1>
          <p className="text-orange-50 mb-4">Post a task or find gigs near you.</p>
          
          <div className="flex space-x-3 mt-4">
            <a href="/post-task" className="bg-white text-jobzone-primary px-4 py-2 rounded-lg font-medium">
              Post a Task
            </a>
            <a href="/search" className="border border-white text-white px-4 py-2 rounded-lg font-medium">
              Find Work
            </a>
            {currentUser && (
              <a href="/wallet" className="bg-orange-600 hover:bg-orange-700 text-white flex items-center px-4 py-2 rounded-lg font-medium">
                <Wallet className="h-4 w-4 mr-2" />
                Wallet
              </a>
            )}
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Categories</h2>
          </div>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {categories.map((category) => (
              <a 
                key={category.id}
                href={`/search?category=${category.id}`} 
                className="bg-white rounded-lg p-3 flex flex-col items-center justify-center shadow-sm border border-gray-100 card-hover"
              >
                <div className="text-jobzone-primary mb-2">
                  {category.icon}
                </div>
                <span className="text-sm text-gray-700">{category.name}</span>
              </a>
            ))}
          </div>
        </div>
        
        {/* Nearby Tasks */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Tasks Near You</h2>
            <a href="/search" className="text-jobzone-primary flex items-center text-sm">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </div>
          
          {nearbyTasks.length > 0 ? (
            <div>
              {nearbyTasks.map((task) => (
                <TaskCard key={task.taskId} task={task} />
              ))}
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 text-center">
              <p className="text-gray-600">No tasks found nearby.</p>
              <button className="mt-3 px-4 py-2 bg-jobzone-primary text-white rounded-md">
                Refresh
              </button>
            </div>
          )}
        </div>
        
        {/* Recently Posted */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Recently Posted</h2>
            <a href="/search" className="text-jobzone-primary flex items-center text-sm">
              View All <ArrowRight className="h-4 w-4 ml-1" />
            </a>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentTasks.map((task) => (
              <TaskCard key={task.taskId} task={task} />
            ))}
          </div>
        </div>
        
        {/* How it Works */}
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-4">How JobZone Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 text-jobzone-primary w-10 h-10 rounded-full flex items-center justify-center mb-3">
                1
              </div>
              <h3 className="font-bold mb-2">Post a Task</h3>
              <p className="text-gray-600 text-sm">
                Describe what you need done, when and how much you'll pay.
              </p>
            </div>
            
            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 text-jobzone-primary w-10 h-10 rounded-full flex items-center justify-center mb-3">
                2
              </div>
              <h3 className="font-bold mb-2">Get Offers</h3>
              <p className="text-gray-600 text-sm">
                Workers make offers or accept your posted price.
              </p>
            </div>
            
            <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
              <div className="bg-orange-100 text-jobzone-primary w-10 h-10 rounded-full flex items-center justify-center mb-3">
                3
              </div>
              <h3 className="font-bold mb-2">Get it Done</h3>
              <p className="text-gray-600 text-sm">
                Choose a worker, get your task done, and release secure payment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Index;
