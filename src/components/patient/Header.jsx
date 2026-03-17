import React from 'react'
import { useNavigate } from 'react-router-dom';

function Header({ activeTab, setActiveTab }) {
    const navigate = useNavigate();
    
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;
    const clinicName = user?.clinicName || 'Patient Dashboard';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const tabs = [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'book', label: 'Book Appointment' },
        { id: 'appointments', label: 'My Appointments' },
        { id: 'prescriptions', label: 'My Prescriptions' },
        { id: 'reports', label: 'My Reports' }
    ];

    return (
        <header className="bg-white shadow">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:h-16 justify-between items-center py-4 sm:py-0">
                    <div className="flex shrink-0 items-center mb-4 sm:mb-0">
                        <div className="text-xl font-bold text-gray-900">{clinicName}</div>
                    </div>
                    
                    <nav className="flex space-x-1 mx-10 sm:space-x-4 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
                        {tabs.map(tab => (
                            <div
                                key={tab.id}
                                onClick={() => setActiveTab && setActiveTab(tab.id)}
                                className={`px-1 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                                    activeTab === tab.id 
                                    ? 'bg-emerald-100 text-emerald-800' 
                                    : 'text-gray-600 hover:bg-gray-100'
                                }`}
                            >
                                {tab.label}
                            </div>
                        ))}
                        <button
                            onClick={handleLogout}
                            className="text-black hover:bg-red-500 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors ml-auto"
                        >
                            Logout
                        </button>
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default Header
