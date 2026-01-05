import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/auth/AuthContext';
import axios from 'axios';
import TicketItem from '../components/TicketItem';

function Home() {
    const { user, loading } = useContext(AuthContext);
    const [tickets, setTickets] = useState([]);

    useEffect(() => {
        const fetchTickets = async () => {
            if (!user?.token) return;

            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            try {
                const res = await axios.get('http://localhost:5000/api/tickets', config);
                setTickets(res.data);
            } catch (error) {
                console.error("Error fetching tickets:", error);
            }
        };
        if (!loading && user) fetchTickets();
    }, [user, loading]);

    return (
        <div>
            <div className="mb-6">
                <h1 className="mb-4">Tickets</h1>
                <Link to="/new-ticket" className='bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700'>+ New Ticket</Link>
            </div>
            <div>
                {tickets.length > 0 ? (
                    tickets.map((ticket) => (
                        <TicketItem key={ticket._id} ticket={ticket} />
                    ))
                ) : (
                    <p className="text-center text-gray-500 mt-10">No tickets found</p>
                )}
            </div>
        </div>
    );
}

export default Home;