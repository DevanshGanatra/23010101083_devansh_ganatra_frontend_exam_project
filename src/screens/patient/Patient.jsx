import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../../components/patient/Header';
import { API_BASE_URL } from '../../services/api';

function Patient() {
    const [appointments, setAppointments] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Book Appointment Form State
    const [showBookForm, setShowBookForm] = useState(false);
    const [bookDate, setBookDate] = useState('');
    const [bookLoading, setBookLoading] = useState(false);
    const [bookError, setBookError] = useState(null);
    const [bookSuccess, setBookSuccess] = useState(null);

    useEffect(() => {
        fetchPatientData();
    }, []);

    const fetchPatientData = async () => {
        try {
            setLoading(true);
            const token = JSON.parse(localStorage.getItem('token'));
            const config = { headers: { Authorization: `Bearer ${token}` } };
            
            // Fetch multiple endpoints concurrently for the patient dashboard
            const [appointmentsRes, prescriptionsRes, reportsRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/patient/appointments`, config),
                axios.get(`${API_BASE_URL}/patient/prescriptions`, config),
                axios.get(`${API_BASE_URL}/patient/reports`, config)
            ]);

            setAppointments(appointmentsRes.data);
            setPrescriptions(prescriptionsRes.data);
            setReports(reportsRes.data);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch patient data", err);
            setError("Failed to load your medical records.");
            setLoading(false);
        }
    };

    const handleBookAppointment = async (e) => {
        e.preventDefault();
        setBookLoading(true);
        setBookError(null);
        setBookSuccess(null);

        try {
            const token = JSON.parse(localStorage.getItem('token'));
            // Assuming endpoint expects { date: "YYYY-MM-DD" }
            await axios.post(`${API_BASE_URL}/patient/appointments`, 
                { date: bookDate }, 
                { headers: { Authorization: `Bearer ${token}` }}
            );
            
            setBookSuccess("Appointment booked successfully!");
            setBookDate('');
            setShowBookForm(false);
            fetchPatientData(); // Refresh to show new appointment
        } catch (err) {
            console.error("Failed to book appointment", err);
            setBookError(err.response?.data?.message || "Failed to book appointment. Please try again.");
        } finally {
            setBookLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            
            <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4 sm:gap-0">
                    <h2 className="text-3xl font-extrabold tracking-tight text-gray-900">My Health Dashboard</h2>
                    <div 
                        onClick={() => setShowBookForm(!showBookForm)}
                        className={`inline-flex items-center justify-center px-2 py-2.5 text-sm font-semibold rounded-lg shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 w-full sm:w-auto ${
                            showBookForm 
                            ? 'bg-white text-emerald-700 border border-emerald-300 ' 
                            : 'bg-emerald-600 text-white'
                        }`}
                    >
                        {showBookForm ? 'Cancel' : ' Book Appointment'}
                    </div>
                </div>

                {error && (
                    <div className="mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative">
                        {error}
                    </div>
                )}
                
                {bookSuccess && (
                    <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative">
                        {bookSuccess}
                    </div>
                )}

                {showBookForm && (
                    <div className="bg-white p-6 rounded-lg shadow-sm border border-emerald-200 mb-8 max-w-md">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Book New Appointment</h3>
                        {bookError && (
                            <div className="mb-4 text-sm text-red-600 bg-red-50 p-2 rounded">
                                {bookError}
                            </div>
                        )}
                        <form onSubmit={handleBookAppointment} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Select Date *</label>
                                <input 
                                    type="date" 
                                    required 
                                    value={bookDate} 
                                    onChange={(e) => setBookDate(e.target.value)}
                                    min={new Date().toISOString().split('T')[0]}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-emerald-500 focus:ring-emerald-500 sm:text-sm p-2 border"
                                />
                            </div>
                            <div className="flex justify-end pt-4">
                                <button
                                    type="submit"
                                    disabled={bookLoading}
                                    className=" text-white bg-emerald-600 px-4 py-2 rounded-md hover:bg-emerald-700 disabled:opacity-50"
                                >
                                    {bookLoading ? 'Booking...' : 'Confirm Booking'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading ? (
                    <div className="flex justify-center mt-10">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Appointments Section */}
                        <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                            <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                                <h3 className="text-lg font-medium text-gray-900">My Appointments</h3>
                            </div>
                            <div className="p-0">
                                <ul className="divide-y divide-gray-200">
                                    {appointments.length > 0 ? appointments.map((apt) => (
                                        <li key={apt.id} className="p-6">
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <p className="text-sm font-medium text-indigo-600 truncate">Date: {new Date(apt.date).toLocaleDateString()}</p>
                                                    <p className="mt-1 flex items-center text-sm text-gray-500">
                                                        Token: <span className="ml-1 font-bold text-gray-700">#{apt.token || 'N/A'}</span>
                                                    </p>
                                                </div>
                                                <div className="flex flex-col items-end">
                                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                        ${apt.status === 'done' ? 'bg-green-100 text-green-800' : 
                                                          apt.status === 'waiting' ? 'bg-yellow-100 text-yellow-800' : 
                                                          'bg-blue-100 text-blue-800'}`}>
                                                        {apt.status || 'Pending'}
                                                    </span>
                                                </div>
                                            </div>
                                        </li>
                                    )) : (
                                        <li className="p-6 text-center text-gray-500 text-sm">No booked appointments.</li>
                                    )}
                                </ul>
                            </div>
                        </div>

                        {/* Prescriptions & Reports Stack */}
                        <div className="space-y-8">
                            {/* Prescriptions */}
                            <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                                    <h3 className="text-lg font-medium text-gray-900">My Prescriptions</h3>
                                </div>
                                <div className="p-4">
                                    {prescriptions.length > 0 ? (
                                        <div className="space-y-4">
                                            {prescriptions.map((px) => (
                                                <div key={px.id} className="bg-blue-50 p-4 rounded-md border border-blue-100">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className="text-xs font-semibold text-blue-600 uppercase">Appt ID: #{px.appointmentId}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-800 font-medium">Medicines:</p>
                                                    <p className="text-sm text-gray-600 mt-1 whitespace-pre-wrap">{px.medicines}</p>
                                                    {px.notes && (
                                                        <div className="mt-2 text-xs text-gray-500 border-t border-blue-200 pt-2 font-medium">Notes: {px.notes}</div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-center text-gray-500 text-sm py-4">No prescriptions found.</p>
                                    )}
                                </div>
                            </div>

                            {/* Reports */}
                            <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
                                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
                                    <h3 className="text-lg font-medium text-gray-900">My Reports</h3>
                                </div>
                                <div className="p-4">
                                    {reports.length > 0 ? (
                                        <div className="space-y-4">
                                            {reports.map((report) => (
                                                <div key={report.id} className="bg-purple-50 p-4 rounded-md border border-purple-100">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <span className="text-xs font-semibold text-purple-600 uppercase">Appt ID: #{report.appointmentId}</span>
                                                    </div>
                                                    <p className="text-sm text-gray-800 font-medium">Diagnosis: <span className="font-normal text-gray-600">{report.diagnosis}</span></p>
                                                    <p className="text-sm text-gray-800 font-medium mt-1">Tests: <span className="font-normal text-gray-600">{report.tests}</span></p>
                                                    {report.remarks && (
                                                        <div className="mt-2 text-xs text-gray-500 border-t border-purple-200 pt-2 font-medium">Remarks: {report.remarks}</div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-center text-gray-500 text-sm py-4">No reports found.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Patient;
