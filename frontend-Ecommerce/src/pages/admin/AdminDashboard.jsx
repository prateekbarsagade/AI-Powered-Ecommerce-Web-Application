import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

import ManageUsersPage from './ManageUsersPage';
import ManageCategoryPage from './ManageCategoryPage';
import ManageOrdersPage from './ManageOrdersPage';
import ManageProductsPage from './ManageProductsPage';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('Dashboard');
    const { logoutUser } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: '📊' },
        { name: 'Users', icon: '👥' },
        { name: 'Products', icon: '📦' },
        { name: 'Orders', icon: '🛒' },
        { name: 'Categories', icon: '📁' },
    ];

    const handleLogout = () => {
        logoutUser();
        navigate('/login');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Dashboard':
                return (
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            <StatCard title="Total Sales" value="$12,345" color="bg-blue-500" />
                            <StatCard title="Active Users" value="1,234" color="bg-green-500" />
                            <StatCard title="Total Orders" value="456" color="bg-purple-500" />
                            <StatCard title="Revenue" value="$8,900" color="bg-orange-500" />
                        </div>
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-64 flex items-center justify-center text-gray-400 italic">
                            Sales Analytics Chart Placeholder
                        </div>
                    </div>
                );
            case 'Users':
                return <ManageUsersPage />;
            case 'Products':
                return <ManageProductsPage />;
            case 'Orders':
                return <ManageOrdersPage />;
            case 'Categories':
                return <ManageCategoryPage />;
            default:
                return <h2 className="text-2xl font-bold text-gray-800">Welcome to Admin Panel</h2>;
        }
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-white flex flex-col flex-shrink-0 transition-all duration-300">
                <div className="p-6">
                    <h1 className="text-2xl font-bold tracking-wider text-blue-400 flex items-center gap-2">
                        <span className="text-3xl">🛡️</span> ADMIN
                    </h1>
                </div>

                <nav className="flex-1 px-4 space-y-2 mt-4">
                    {menuItems.map((item) => (
                        <button
                            key={item.name}
                            onClick={() => setActiveTab(item.name)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                                activeTab === item.name
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'text-gray-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <span className="text-xl">{item.icon}</span>
                            <span className="font-medium">{item.name}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all duration-200"
                    >
                        <span className="text-xl">🚪</span>
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-semibold text-gray-700">{activeTab}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col items-end">
                            <span className="text-sm font-bold text-gray-800">Admin User</span>
                            <span className="text-xs text-green-500 font-medium">Online</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold border-2 border-blue-200">
                            A
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

const StatCard = ({ title, value, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 transition-transform hover:scale-105">
        <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center text-white text-2xl`}>
            {title === 'Total Sales' ? '💰' : title === 'Active Users' ? '👤' : title === 'Total Orders' ? '📦' : '📈'}
        </div>
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
    </div>
);

export default AdminDashboard;
