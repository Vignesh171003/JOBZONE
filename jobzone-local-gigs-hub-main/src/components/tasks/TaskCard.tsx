import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, IndianRupee } from 'lucide-react';
import { Task } from '../../types';
import { formatDistanceToNow } from 'date-fns';

interface TaskCardProps {
  task: Task;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  // time ago
  const timeAgo = formatDistanceToNow(new Date(task.createdAt), { addSuffix: true });

  // status color helper
  const statusColor = () => {
    switch (task.status) {
      case 'open':
        return 'bg-green-100 text-green-800';
      case 'ongoing':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // read merchant config from env (Vite)
  const MERCHANT_VPA = (import.meta.env as any).VITE_MERCHANT_VPA || 'yourmerchant@upi';
  const MERCHANT_NAME = (import.meta.env as any).VITE_MERCHANT_NAME || 'Your Business';

  // handle click on Pay button
  const handlePayClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation(); // prevent the surrounding Link from navigating

    // robust amount extraction (task.payAmount might be number or "₹ 300")
    const rawAmount = String(task.payAmount ?? '').replace(/[^\d.]/g, '');
    const amount = parseFloat(rawAmount);
    if (!amount || amount <= 0) {
      alert('Invalid amount to pay.');
      return;
    }

    // transaction id for reference
    const txnId = `task-${task.taskId}-${Date.now()}`;

    // build UPI deep link (UPI apps like PhonePe, GPay support this)
    const upiLink = `upi://pay?pa=${encodeURIComponent(MERCHANT_VPA)}&pn=${encodeURIComponent(MERCHANT_NAME)}&tn=${encodeURIComponent(task.title)}&tr=${encodeURIComponent(txnId)}&am=${encodeURIComponent(amount.toFixed(2))}&cu=INR`;

    // mobile detection
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    if (isMobile) {
      // attempt to open the UPI app via the deep link
      window.location.href = upiLink;
      // note: some browsers may block window.location change if called from non-user gesture,
      // but since this is a direct click handler, it should work on mobile.
    } else {
      // Desktop fallback: copy link (or VPA) to clipboard and instruct user to open on phone
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(upiLink);
          alert('Detected desktop. UPI payment link copied to clipboard. Paste it on your phone browser to open PhonePe or share it to yourself to pay.');
        } else {
          // older fallback: copy VPA only
          await navigator.clipboard.writeText(MERCHANT_VPA);
          alert(`Detected desktop. Merchant UPI ID (${MERCHANT_VPA}) has been copied. Use your phone to pay ₹${amount.toFixed(2)} to this UPI ID.`);
        }
      } catch (err) {
        // if clipboard isn't allowed, show the info so user can copy manually
        alert(`Detected desktop. Please open this on your phone or copy this UPI ID: ${MERCHANT_VPA} and pay ₹${amount.toFixed(2)} to it.`);
      }
    }
  };

  return (
    <Link to={`/task/${task.taskId}`}>
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4 mb-4 card-hover">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-medium text-gray-900">{task.title}</h3>
          <div className={`${statusColor()} text-xs px-2 py-1 rounded-full`}>
            {task.status}
          </div>
        </div>

        <div className="mt-1 text-sm text-gray-600 line-clamp-2">
          {task.description}
        </div>

        <div className="mt-3 flex items-center text-sm text-gray-500">
          <MapPin className="h-4 w-4 mr-1" />
          <span className="line-clamp-1">{task.address}</span>
        </div>

        <div className="mt-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center text-jobzone-primary font-semibold">
              <IndianRupee className="h-4 w-4 mr-0.5" />
              <span>{task.payAmount}</span>
            </div>

            <div className="flex items-center text-xs text-gray-500">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{timeAgo}</span>
            </div>
          </div>

          {/* Pay with PhonePe Button (pre-filled UPI deep link) */}
          <div className="mt-3">
            <button
              onClick={handlePayClick}
              className="bg-orange-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm w-full"
            >
              Pay with PhonePe
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};
