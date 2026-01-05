import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/auth/AuthContext';

function Header() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const onLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className='bg-blue-600 text-white p-4 flex justify-between items-center shadow-md'>
            <div className='font-bold text-xl'>
                <Link to='/' className='text-white'>SupportDesk</Link>
            </div>
            <ul>
                {user ? (
                    <div className="flex gap-4 items-center">
                        {!user.isAdmin && (
                            <Link to="/new-ticket" className="text-sm bg-white px-3 py-3 rounded hover:bg-blue-700">
                                + New Ticket
                            </Link>
                        )}

                        {user.isAdmin && (
                            <Link to="/admin" className="text-sm bg-purple-600 px-3 py-3 rounded hover:bg-purple-700">
                                Admin Dashboard
                            </Link>
                        )}

                        <button onClick={onLogout} className="bg-red-500 text-sm px-3 py-1 rounded">Logout</button>
                    </div>
                ) : (
                    <div className='flex gap-4'>
                        <li><Link to="/login" className='hover:text-blue-200'>Login</Link></li>
                        <li><Link to='/register' className='hover:text-blue-200'>Register</Link></li>
                    </div>
                )}
            </ul>
        </header>
    );
}

export default Header;