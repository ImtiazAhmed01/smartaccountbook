// src/pages/Customers.jsx
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';

const Customers = () => {
    const { user } = useAuth();
    const [customers, setCustomers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // Function to fetch customers
    const fetchCustomers = useCallback(async () => {
        if (!user) return;
        try {
            const response = await axios.get('http://localhost:5000/api/customers', {
                params: { uid: user.uid }
            });
            setCustomers(response.data);
        } catch (err) {
            setError('Failed to fetch customers.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    // Fetch customers when the component mounts
    useEffect(() => {
        fetchCustomers();
    }, [fetchCustomers]);

    // Handler for adding a new customer
    const handleAddCustomer = async (event) => {
        event.preventDefault();
        const form = event.target;
        const name = form.name.value;
        const phone = form.phone.value;

        try {
            await axios.post('http://localhost:5000/api/customers', {
                name,
                phone,
                ownerUid: user.uid
            });
            form.reset(); // Clear the form
            fetchCustomers(); // Refresh the customer list
        } catch (err) {
            setError('Failed to add customer.');
            console.error(err);
        }
    };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-[60vh]">
                <span className="loading loading-spinner loading-lg"></span>
            </div>
        );
    }

    return (
        <div className="p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Column 1: Add New Customer Form */}
            <div className="lg:col-span-1">
                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title">Add New Customer</h2>
                        <form onSubmit={handleAddCustomer} className="space-y-4">
                            <div className="form-control">
                                <label className="label"><span className="label-text">Customer Name</span></label>
                                <input type="text" name="name" placeholder="e.g., Rahim Store" className="input input-bordered" required />
                            </div>
                            <div className="form-control">
                                <label className="label"><span className="label-text">Phone Number (Optional)</span></label>
                                <input type="tel" name="phone" placeholder="e.g., 017..." className="input input-bordered" />
                            </div>
                            <div className="form-control mt-4">
                                <button type="submit" className="btn btn-primary">Add Customer</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Column 2: Customer List */}
            <div className="lg:col-span-2">
                <h1 className="text-3xl font-bold mb-6">My Customers</h1>
                {error && <p className="text-red-500">{error}</p>}
                <div className="overflow-x-auto">
                    <table className="table table-zebra bg-base-100 shadow-lg">
                        <thead>
                            <tr>
                                <th></th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th className="text-right">Amount Due (Baki)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.length > 0 ? customers.map((customer, index) => (
                                <tr key={customer._id}>
                                    <th>{index + 1}</th>
                                    <td>{customer.name}</td>
                                    <td>{customer.phone || 'N/A'}</td>
                                    <td className="text-right font-bold text-secondary">
                                        ৳{(customer.totalDue || 0).toFixed(2)}
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan="4" className="text-center">No customers added yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Customers;
