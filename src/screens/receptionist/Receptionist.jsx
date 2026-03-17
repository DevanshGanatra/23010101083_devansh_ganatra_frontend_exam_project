import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../../components/receptionist/Header';
import { API_BASE_URL } from '../../services/api';

function Receptionist() {
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        fetchQueue(date);
    }, [date]);

    const fetchQueue = async (selectedDate) => {
        try {
            setLoading(true);
            const token = JSON.parse(localStorage.getItem('token'));
            const response = await axios.get(`${API_BASE_URL}/receptionist/queue?date=${selectedDate}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setQueue(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch queue", err);
            setError("Failed to load the daily queue.");
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            const token = JSON.parse(localStorage.getItem('token'));
            await axios.put(`${API_BASE_URL}/receptionist/queue/${id}/status`, 
                { status: newStatus },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            // Update local state to reflect change
            setQueue(queue.map(item => item.id === id ? { ...item, status: newStatus } : item));
        } catch (err) {
            console.error("Failed to update status", err);
            alert("Failed to update status. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4 sm:gap-0">
                    <div className="text-xl font-extrabold tracking-tight text-gray-900">Today's Queue Management</div>
                    <div className="flex items-center space-x-2">
                        <label className="text-sm font-medium text-gray-700">Select Date:</label>
                        <input 
                            type="date" 
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
                        />
                    </div>
                </div>

                {error && (
                    <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                        {error}
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                    </div>
                ) : (
                    <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Token</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Patient Name</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {queue.length > 0 ? queue.map((entry) => (
                                        <tr key={entry.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{entry.token}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{entry.patientName}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                    ${entry.status === 'done' ? 'bg-green-100 text-green-800' : 
                                                      entry.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' : 
                                                      entry.status === 'skipped' ? 'bg-red-100 text-red-800' : 
                                                      entry.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : 
                                                      'bg-gray-100 text-gray-800'}`}>
                                                    {entry.status || 'Pending'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                                <select 
                                                    value={entry.status}
                                                    onChange={(e) => handleStatusChange(entry.id, e.target.value)}
                                                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                                >
                                                    <option value="waiting">Waiting</option>
                                                    <option value="in-progress">In Progress</option>
                                                    <option value="skipped">Skipped</option>
                                                    <option value="done">Done</option>
                                                </select>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                                                No queue entries found for this date.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Receptionist;
