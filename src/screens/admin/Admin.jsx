import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../../components/admin/Header';
import { API_BASE_URL } from '../../services/api';

function Admin() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchClinicStats = async () => {
            try {
                const token = JSON.parse(localStorage.getItem('token'));
                const response = await axios.get(`${API_BASE_URL}/admin/clinic`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setStats(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Failed to fetch clinic stats", err);
                setError("Failed to load clinic statistics.");
                setLoading(false);
            }
        };

        fetchClinicStats();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                {error && (
                    <div className="mb-4 px-4 py-3 rounded relative">
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : stats && (
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                        <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-800">{stats.clinicName}</h2>
                                <p className="text-sm text-gray-500 mt-1">Code: {stats.clinicCode}</p>
                            </div>
                        </div>
                        
                        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className=" rounded-lg p-5 border border-blue-100 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-blue-700">{stats.userCount || 0}</span>
                                <span className="text-sm font-medium text-blue-600 uppercase tracking-wide mt-2">Total Users</span>
                            </div>
                            
                            <div className=" rounded-lg p-5 border border-green-100 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-green-700">{stats.appointmentCount || 0}</span>
                                <span className="text-sm font-medium text-green-600 uppercase tracking-wide mt-2">Appointments</span>
                            </div>

                            <div className="rounded-lg p-5 border border-red-100 flex flex-col items-center justify-center">
                                <span className="text-4xl font-bold text-red-700">{stats.queueCount || 0}</span>
                                <span className="text-sm font-medium text-red-600 uppercase tracking-wide mt-2">In Queue</span>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Admin;
