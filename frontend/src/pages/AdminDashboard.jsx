import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/auth/AuthContext';
import TicketItem from '../components/TicketItem';

function AdminDashboard() {
  const { user } = useContext(AuthContext);
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchAllTickets = async () => {
      const config = {
        headers: { Authorization: `Bearer ${user.token}` },
      };
      try {
          const res = await axios.get('http://localhost:5000/api/tickets/all', config);
          setTickets(res.data);
      } catch (error) {
          console.error("Admin fetch error:", error);
      }
    };

    fetchAllTickets();
  }, [user]);

  return (
    <div className="container mx-auto p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-purple-700">Admin Command Center</h1>
      
      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-xl font-semibold mb-4">All System Tickets (Sorted by Urgency)</h2>
        {tickets.map((ticket) => (
            <div key={ticket._id} className="relative">
                <div className="absolute top-2 right-2 text-xs text-gray-400 z-10">
                    User: {ticket.user?.name || 'Unknown'}
                </div>
                <TicketItem ticket={ticket} />
            </div>
        ))}
        {tickets.length === 0 && <p>No tickets in the system.</p>}
      </div>
    </div>
  );
}

export default AdminDashboard;