
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { useAuth } from '../contexts/AuthContext';
import { 
  User, Mail, Phone, MapPin, Star, Briefcase, 
  LogOut, Edit, Camera, Award
} from 'lucide-react';

const Profile = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  
  if (!currentUser) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-12 text-center">
          <User className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-gray-700">Please log in to view your profile</h2>
          <a
            href="/login"
            className="mt-4 inline-block bg-jobzone-primary text-white px-6 py-2 rounded-lg"
          >
            Log In
          </a>
        </div>
      </MainLayout>
    );
  }
  
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  
  const renderRatingStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />);
    }
    
    if (hasHalfStar) {
      stars.push(<Star key="half" className="h-5 w-5 text-yellow-400 fill-yellow-400" />);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />);
    }
    
    return stars;
  };
  
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">My Profile</h1>
        
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex flex-col sm:flex-row items-center">
            <div className="relative mb-4 sm:mb-0 sm:mr-6">
              <div className="h-24 w-24 bg-jobzone-primary text-white rounded-full flex items-center justify-center text-3xl">
                {currentUser.name.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 bg-white rounded-full border border-gray-300 p-1.5 shadow-sm">
                <Camera className="h-4 w-4 text-gray-500" />
              </button>
            </div>
            
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-xl font-bold text-gray-900">{currentUser.name}</h2>
              <div className="text-sm text-gray-600 mb-2">
                {currentUser.role === 'poster' ? 'Task Poster' : 'Gig Worker'}
              </div>
              
              {currentUser.rating > 0 && (
                <div className="flex items-center justify-center sm:justify-start mb-3">
                  <div className="flex mr-1">
                    {renderRatingStars(currentUser.rating)}
                  </div>
                  <span className="text-sm text-gray-700">({currentUser.rating.toFixed(1)})</span>
                </div>
              )}
              
              <button className="text-jobzone-primary flex items-center text-sm sm:mt-3 mx-auto sm:mx-0">
                <Edit className="h-4 w-4 mr-1" />
                Edit Profile
              </button>
            </div>
          </div>
        </div>
        
        {/* Contact Information */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="font-medium mb-4">Contact Information</h3>
          
          <div className="space-y-4">
            <div className="flex items-center">
              <Mail className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm text-gray-500">Email</div>
                <div>{currentUser.email}</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm text-gray-500">Phone</div>
                <div>{currentUser.phone}</div>
              </div>
            </div>
            
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <div className="text-sm text-gray-500">City</div>
                <div>{currentUser.city}</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Account Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-medium">Tasks Completed</h3>
              <Briefcase className="h-5 w-5 text-jobzone-primary" />
            </div>
            <p className="text-2xl font-bold">
              {currentUser.role === 'poster' ? '2' : '5'}
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-medium">Account Status</h3>
              <Award className="h-5 w-5 text-jobzone-primary" />
            </div>
            <p className="text-lg font-medium text-jobzone-secondary">
              {currentUser.role === 'worker' ? 'Verified Worker' : 'Active Member'}
            </p>
          </div>
        </div>
        
        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center bg-red-50 text-red-600 py-3 px-4 rounded-lg mb-6"
        >
          <LogOut className="h-5 w-5 mr-2" />
          Log Out
        </button>
      </div>
    </MainLayout>
  );
};

export default Profile;
