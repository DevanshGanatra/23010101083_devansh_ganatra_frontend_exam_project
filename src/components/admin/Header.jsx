import React from 'react'
import { Link, useNavigate } from 'react-router-dom';

function Header() {
    const navigate = useNavigate();
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;
    const clinicName = user?.clinicName || 'Admin Dashboard';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <header className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex">
                        <div className="flex shrink-0 items-center">
                            <div className="text-md font-bold text-gray-900">{clinicName}</div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link 
                            to="/admin/users" 
                        >
                            Users
                        </Link>
                        <button
                            onClick={handleLogout}
                        
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Header
