import { useContext, useState } from 'react';
import axios from 'axios';
import AuthContext from '../context/auth/AuthContext';
import { toast } from 'react-toastify'; 

function TicketItem({ ticket }) {
  const { user } = useContext(AuthContext);
  const [status, setStatus] = useState(ticket.status);

  const statusColor = status === 'closed' ? 'bg-red-500' : status === 'open' ? 'bg-green-500' : 'bg-blue-500';

  const onStatusChange = async (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus); 
    try {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      await axios.put(`http://localhost:5000/api/tickets/${ticket._id}`, { status: newStatus }, config);
     
    } catch (error) {
      console.error('Failed to update status');
    }
  };

  const now = new Date();
  const deadline = new Date(ticket.slaDeadline);
  const isCritical = (deadline - now < 7200000) && status !== 'closed'; 

  return (
    <div className={`p-4 mb-3 rounded shadow border-l-4 ${isCritical ? 'border-red-600 bg-red-50' : 'border-blue-400 bg-white'}`}>
      <div className="flex justify-between items-start">
        
        <div className="w-3/4">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-bold text-lg">{ticket.title}</h3>
            {!user.isAdmin ? (
               <span className={`text-xs text-white px-2 py-1 rounded ${statusColor}`}>
                 {status.toUpperCase()}
               </span>
            ) : null}
          </div>
          
          <p className="text-gray-600 text-sm mb-2">{ticket.description}</p>
          
          <div className="text-xs text-gray-400 flex gap-3">
             <span>📅 {new Date(ticket.createdAt).toLocaleDateString()}</span>
             <span className="font-semibold text-black">Priority: {ticket.priority}</span>
             <span>Category: {ticket.category}</span>
          </div>
        </div>
        <div className="text-right">
            {user.isAdmin ? (
                <div className="flex flex-col items-end gap-2">
                    <label className="text-xs font-bold text-gray-500">Update Status:</label>
                    <select 
                        value={status} 
                        onChange={onStatusChange}
                        className="border p-1 rounded text-sm bg-white hover:border-gray-400 cursor-pointer"
                    >
                        <option value="new">New</option>
                        <option value="open">Open</option>
                        <option value="closed">Closed</option>
                    </select>
                </div>
            ) : (
                <div>
                   <div className="text-xs text-gray-500">Response By:</div>
                   <div className={`font-mono font-bold ${isCritical ? 'text-red-600' : 'text-gray-700'}`}>
                       {deadline.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                   </div>
                </div>
            )}
        </div>

      </div>
    </div>
  );
}

export default TicketItem;