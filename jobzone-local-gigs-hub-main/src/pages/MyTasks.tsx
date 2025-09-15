
import React, { useState } from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { TaskCard } from '../components/tasks/TaskCard';
import { useTask } from '../contexts/TaskContext';
import { useAuth } from '../contexts/AuthContext';
import { Briefcase, CheckCircle } from 'lucide-react';

const MyTasks = () => {
  const { currentUser } = useAuth();
  const { userTasks } = useTask();
  const [activeTab, setActiveTab] = useState('posted');
  
  if (!currentUser) {
    return (
      <MainLayout>
        <div className="container mx-auto px-4 py-12 text-center">
          <Briefcase className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <h2 className="text-xl font-bold text-gray-700">Please log in to see your tasks</h2>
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
  
  const tasks = userTasks(currentUser.uid);
  
  const postedTasks = tasks.filter(task => task.posterUid === currentUser.uid);
  const acceptedTasks = tasks.filter(task => task.acceptedWorkerUid === currentUser.uid);
  
  const visibleTasks = activeTab === 'posted' ? postedTasks : acceptedTasks;
  
  return (
    <MainLayout>
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-6">My Tasks</h1>
        
        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-6">
          <button
            className={`pb-4 px-1 mr-8 ${
              activeTab === 'posted'
                ? 'border-b-2 border-jobzone-primary text-jobzone-primary font-medium'
                : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('posted')}
          >
            Posted Tasks
          </button>
          <button
            className={`pb-4 px-1 ${
              activeTab === 'accepted'
                ? 'border-b-2 border-jobzone-primary text-jobzone-primary font-medium'
                : 'text-gray-500'
            }`}
            onClick={() => setActiveTab('accepted')}
          >
            Tasks I'm Working On
          </button>
        </div>
        
        {/* Task List */}
        {visibleTasks.length > 0 ? (
          <div>
            {visibleTasks.map((task) => (
              <TaskCard key={task.taskId} task={task} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            {activeTab === 'posted' ? (
              <>
                <Briefcase className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-700 mb-2">You haven't posted any tasks yet</h3>
                <p className="text-gray-500 mb-6">Need help with something? Post your first task!</p>
                <a
                  href="/post-task"
                  className="bg-jobzone-primary text-white px-6 py-2 rounded-lg inline-block"
                >
                  Post a Task
                </a>
              </>
            ) : (
              <>
                <CheckCircle className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-700 mb-2">You're not working on any tasks yet</h3>
                <p className="text-gray-500 mb-6">Browse available tasks to find work!</p>
                <a
                  href="/search"
                  className="bg-jobzone-primary text-white px-6 py-2 rounded-lg inline-block"
                >
                  Find Tasks
                </a>
              </>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default MyTasks;
