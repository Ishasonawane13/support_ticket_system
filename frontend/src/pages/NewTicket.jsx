import { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/auth/AuthContext';

function NewTicket() {
    const [formData, setFormData] = useState({ title: '', description: '' });
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const onSubmit = async (e) => {
        e.preventDefault();
        
        if (!user?.token) {
            alert('Please login first');
            return;
        }
        
        const config = {
            headers: { Authorization: `Bearer ${user.token}` }
        };

        try {
            await axios.post('http://localhost:5000/api/tickets', formData, config);
            navigate('/');
        } catch (error) {
            console.error("Error creating ticket:", error);
            alert('Failed to create ticket. Please try again.');
        }
    }



    return (
        <div className='max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg border border-gray-200'>
            <h1 className='text-2xl font-bold mb-4 text-gray-800'>Create Support Ticket</h1>
            <p className='mb-4 text-gray-600'>
                Our AI model will automatically categorize your issue and assign a priority.
            </p>
            <form onSubmit={onSubmit}>
                <div className='mb-4'>
                    <label className='block text-gray-700 font-medium mb-1'>Title</label>
                    <input
                        type="text"
                        className='w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white'
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    />
                </div>
                <div className='mb-4'>
                    <label className='block text-gray-700 font-medium mb-1'>Description :</label>
                    <textarea className='w-full p-2 border border-gray-300 rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white'
                        placeholder='e.g My server crashed and I cannot login...'
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    ></textarea>
                </div>
                <button className='w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-medium'>
                    Submit
                </button>
            </form>
        </div>
    );
}

export default NewTicket;