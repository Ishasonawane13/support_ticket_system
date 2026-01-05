import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import AuthContext from '../context/auth/AuthContext';

function Login() {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const onChange = (e) => setFormData({
        ...formData, [e.target.name]: e.target.value
    });

    // ... inside onSubmit function
    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/users/login', formData);
            login(res.data);

            if (res.data.isAdmin) {
                navigate('/admin');
            } else {
                navigate('/');
            }

        } catch (error) {
            alert('Invalid credentials');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-lg bg-white border border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Login</h2>
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <input name="email" type="email" placeholder="Email" onChange={onChange} className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white" required />
                <input name="password" type="password" placeholder="Password" onChange={onChange} className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 bg-white" required />
                <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-medium">Login</button>
            </form>
            <p className="mt-4 text-center text-gray-600">
                Don't have an account?{' '}
                <Link to="/register" className="text-blue-600 hover:underline font-medium">
                    Register
                </Link>
            </p>
        </div>
    );
}

export default Login;