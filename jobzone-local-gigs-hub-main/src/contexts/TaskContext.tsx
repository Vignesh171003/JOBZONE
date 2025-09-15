
import React, { createContext, useContext, useState } from 'react';
import { Task, Bid, TaskStatus } from '../types';

// Sample task data
const sampleTasks: Task[] = [
  {
    taskId: '1',
    posterUid: '123456',
    title: 'Car Wash Needed',
    description: 'Need my sedan washed and cleaned inside. Located in Jawahar Nagar.',
    latitude: 15.8478,
    longitude: 74.5042,
    address: 'Jawahar Nagar, Belagavi',
    payAmount: 300,
    status: 'open',
    createdAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 86400000).toISOString(), // 24 hours from now
    category: 'vehicle'
  },
  {
    taskId: '2',
    posterUid: '789012',
    title: 'Grocery Delivery',
    description: 'Need someone to pick up groceries from local market and deliver to my home.',
    latitude: 15.8602,
    longitude: 74.5089,
    address: 'Malviya Nagar, Belagavi',
    payAmount: 250,
    status: 'open',
    createdAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 172800000).toISOString(), // 48 hours from now
    category: 'delivery'
  },
  {
    taskId: '3',
    posterUid: '345678',
    title: 'AC Repair',
    description: 'My air conditioner is not cooling properly. Need a technician to check it.',
    latitude: 15.8552,
    longitude: 74.4976,
    address: 'Tilakwadi, Belagavi',
    payAmount: 500,
    status: 'open',
    createdAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 259200000).toISOString(), // 72 hours from now
    category: 'repair'
  },
  {
    taskId: '4',
    posterUid: '123456',
    title: 'Medical Consultation',
    description: 'Need a doctor for general checkup at home.',
    latitude: 15.8697,
    longitude: 74.5089,
    address: 'Mahantesh Nagar, Belagavi',
    payAmount: 800,
    status: 'open',
    createdAt: new Date().toISOString(),
    deadline: new Date(Date.now() + 86400000).toISOString(), // 24 hours from now
    category: 'medical'
  }
];

interface TaskContextType {
  tasks: Task[];
  userTasks: (uid: string) => Task[];
  addTask: (task: Omit<Task, 'taskId' | 'createdAt'>) => void;
  getTaskById: (id: string) => Task | undefined;
  updateTaskStatus: (taskId: string, status: TaskStatus, workerUid?: string) => void;
  searchTasks: (query: string) => Task[];
  bids: Bid[];
  addBid: (bid: Omit<Bid, 'bidId' | 'timestamp' | 'status'>) => void;
  getTaskBids: (taskId: string) => Bid[];
  acceptBid: (bidId: string) => void;
  nearbyTasks: (lat: number, lng: number, radiusKm: number) => Task[];
  updateWorkerLocation: (taskId: string, lat: number, lng: number) => void;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [bids, setBids] = useState<Bid[]>([]);

  const userTasks = (uid: string) => {
    return tasks.filter(task => task.posterUid === uid || task.acceptedWorkerUid === uid);
  };

  const addTask = (task: Omit<Task, 'taskId' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      taskId: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setTasks([...tasks, newTask]);
  };

  const getTaskById = (id: string) => {
    return tasks.find(task => task.taskId === id);
  };

  const updateTaskStatus = (taskId: string, status: TaskStatus, workerUid?: string) => {
    setTasks(tasks.map(task => {
      if (task.taskId === taskId) {
        return {
          ...task,
          status,
          acceptedWorkerUid: workerUid || task.acceptedWorkerUid
        };
      }
      return task;
    }));
  };

  const searchTasks = (query: string) => {
    const lowerQuery = query.toLowerCase();
    return tasks.filter(task => 
      task.title.toLowerCase().includes(lowerQuery) || 
      task.description.toLowerCase().includes(lowerQuery) ||
      task.address.toLowerCase().includes(lowerQuery) ||
      task.category.toLowerCase().includes(lowerQuery)
    );
  };

  const addBid = (bid: Omit<Bid, 'bidId' | 'timestamp' | 'status'>) => {
    const newBid: Bid = {
      ...bid,
      bidId: `bid-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'pending'
    };
    setBids([...bids, newBid]);
  };

  const getTaskBids = (taskId: string) => {
    return bids.filter(bid => bid.taskId === taskId);
  };

  const acceptBid = (bidId: string) => {
    // Find the bid
    const acceptedBid = bids.find(bid => bid.bidId === bidId);
    
    if (!acceptedBid) return;
    
    // Update the bid status
    setBids(bids.map(bid => {
      if (bid.bidId === bidId) {
        return { ...bid, status: 'accepted' };
      }
      // Reject other bids for the same task
      if (bid.taskId === acceptedBid.taskId) {
        return { ...bid, status: 'rejected' };
      }
      return bid;
    }));
    
    // Update the task status to ongoing with the accepted worker
    updateTaskStatus(acceptedBid.taskId, 'ongoing', acceptedBid.workerUid);
  };

  // Function to calculate distance between two coordinates (in kilometers)
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Get tasks within a radius of a location
  const nearbyTasks = (lat: number, lng: number, radiusKm: number) => {
    return tasks.filter(task => {
      const distance = calculateDistance(lat, lng, task.latitude, task.longitude);
      return distance <= radiusKm && task.status === 'open';
    });
  };

  // Update worker location for real-time tracking
  const updateWorkerLocation = (taskId: string, lat: number, lng: number) => {
    setTasks(tasks.map(task => {
      if (task.taskId === taskId && task.status === 'ongoing') {
        return {
          ...task,
          currentLatitude: lat,
          currentLongitude: lng,
          lastLocationUpdate: new Date().toISOString()
        };
      }
      return task;
    }));
  };

  const value = {
    tasks,
    userTasks,
    addTask,
    getTaskById,
    updateTaskStatus,
    searchTasks,
    bids,
    addBid,
    getTaskBids,
    acceptBid,
    nearbyTasks,
    updateWorkerLocation
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
