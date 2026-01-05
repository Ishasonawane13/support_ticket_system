import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/auth/AuthContext';

function Register() {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const onChange = (e) => setFormData({
        ...formData, [e.target.name]: e.target.value
    });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/users/register', formData);
            login(res.data);
            navigate('/');
        } catch (error) {
            alert(error.response?.data.message || 'Registation failed');
        }
    };
    return (
        <div className='max-w-md mx-auto mt-10 p-6 shadow-lg rounded-lg bg-white border border-gray-200'>
            <h2 className='text-2xl font-bold mb-4 text-center text-gray-800'>Register</h2>
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <input name="name" type="text" placeholder="Name" onChange={onChange} className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white" required />
                <input name="email" type="email" placeholder="Email" onChange={onChange} className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white" required />
                <input name="password" type="password" placeholder="Password" onChange={onChange} className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white" required />
                <button type="submit" className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-medium">Sign Up</button>
            </form>
        </div>
    );
}

export default Register;