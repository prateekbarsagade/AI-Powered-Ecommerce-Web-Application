import React, { useState, useEffect } from 'react';
import { getAllOrders, updateOrderStatus } from '../../api/adminApi';
import Modal from '../../components/common/Modal';
import { toast } from 'react-hot-toast';

const ManageOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState('ALL');
    const [searchTerm, setSearchTerm] = useState('');
    
    // Details Modal
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const response = await getAllOrders();
            // Match the provided API response structure
            setOrders(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            await updateOrderStatus(orderId, newStatus);
            toast.success(`Order status updated to ${newStatus}`);
            fetchOrders(); // Refresh after update
        } catch (error) {
            console.error('Error updating status:', error);
            toast.error('Failed to update status');
        }
    };

    const handleViewDetails = (order) => {
        setSelectedOrder(order);
        setIsModalOpen(true);
    };

    const statusColors = {
        'PENDING': 'bg-yellow-100 text-yellow-700',
        'SHIPPED': 'bg-blue-100 text-blue-700',
        'DELIVERED': 'bg-green-100 text-green-700',
        'CANCELLED': 'bg-red-100 text-red-700',
        'PROCESSING': 'bg-purple-100 text-purple-700'
    };

    const filteredOrders = orders.filter(order => {
        const matchesStatus = filterStatus === 'ALL' || order.status === filterStatus;
        const matchesSearch = 
            order.id?.toString().includes(searchTerm) || 
            order.userId?.toString().includes(searchTerm);
        return matchesStatus && matchesSearch;
    });

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            {/* Header & Filters */}
            <div className="p-6 border-b border-gray-100 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Order Management</h2>
                        <p className="text-sm text-gray-500">Track and manage customer orders and shipments</p>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                        {['ALL', 'PENDING', 'SHIPPED', 'DELIVERED', 'CANCELLED'].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap ${
                                    filterStatus === status 
                                    ? 'bg-blue-600 text-white shadow-md' 
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search by Order ID or User ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    />
                    <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 text-sm uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-4">Order ID</th>
                            <th className="px-6 py-4">User ID</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Total Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredOrders.length > 0 ? (
                            filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 font-mono text-sm font-bold text-blue-600">
                                        #{order.id}
                                    </td>
                                    <td className="px-6 py-4 text-gray-700 font-medium">
                                        User {order.userId}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {order.orderDate}
                                    </td>
                                    <td className="px-6 py-4 font-bold text-gray-800">
                                        ₹{order.totalAmount?.toLocaleString()}
                                    </td>
                                    <td className="px-6 py-4">
                                        <select
                                            value={order.status}
                                            onChange={(e) => handleStatusChange(order.id, e.target.value)}
                                            className={`px-3 py-1 rounded-full text-xs font-bold border-none outline-none cursor-pointer shadow-sm ${statusColors[order.status] || 'bg-gray-100 text-gray-700'}`}
                                        >
                                            <option value="PENDING">PENDING</option>
                                            <option value="PROCESSING">PROCESSING</option>
                                            <option value="SHIPPED">SHIPPED</option>
                                            <option value="DELIVERED">DELIVERED</option>
                                            <option value="CANCELLED">CANCELLED</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => handleViewDetails(order)}
                                            className="text-blue-600 hover:text-blue-800 font-semibold text-sm hover:underline underline-offset-4 transition-all"
                                        >
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center text-gray-400 italic">
                                    No orders found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Order Items Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={`Order Items Breakdown - ID #${selectedOrder?.id}`}
            >
                {selectedOrder && (
                    <div className="space-y-6">
                        {/* Summary Info */}
                        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl text-sm border border-gray-100">
                            <div>
                                <p className="text-gray-500 uppercase text-[10px] font-bold tracking-wider mb-1">Customer ID</p>
                                <p className="font-bold text-gray-800">User #{selectedOrder.userId}</p>
                            </div>
                            <div>
                                <p className="text-gray-500 uppercase text-[10px] font-bold tracking-wider mb-1">Order Date</p>
                                <p className="font-bold text-gray-800">{selectedOrder.orderDate}</p>
                            </div>
                        </div>

                        {/* Items Table */}
                        <div>
                            <p className="text-gray-800 font-bold mb-3 flex items-center gap-2">
                                <span className="text-xl">📦</span> Purchased Items
                            </p>
                            <div className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-gray-600 font-semibold">
                                        <tr>
                                            <th className="px-4 py-3">Product Name</th>
                                            <th className="px-4 py-3 text-center">Qty</th>
                                            <th className="px-4 py-3 text-right">Unit Price</th>
                                            <th className="px-4 py-3 text-right">Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {selectedOrder.items?.map((item, idx) => (
                                            <tr key={idx} className="hover:bg-gray-50/30 transition-colors">
                                                <td className="px-4 py-3 font-medium text-gray-700">
                                                    {item.productName}
                                                </td>
                                                <td className="px-4 py-3 text-center text-gray-600 bg-gray-50/50">
                                                    {item.quantity}
                                                </td>
                                                <td className="px-4 py-3 text-right text-gray-600">
                                                    ₹{item.price?.toLocaleString()}
                                                </td>
                                                <td className="px-4 py-3 text-right font-bold text-gray-800">
                                                    ₹{(item.price * item.quantity).toLocaleString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot className="bg-blue-50/30 font-bold">
                                        <tr>
                                            <td colSpan="3" className="px-4 py-4 text-right text-gray-600 uppercase text-[10px]">Grand Total:</td>
                                            <td className="px-4 py-4 text-right text-blue-700 text-lg">
                                                ₹{selectedOrder.totalAmount?.toLocaleString()}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="flex gap-4 pt-4 border-t">
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-all active:scale-[0.98]"
                            >
                                Close View
                            </button>
                            <button
                                onClick={() => window.print()}
                                className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 active:scale-[0.98] flex items-center justify-center gap-2"
                            >
                                <span>🖨️</span> Download Invoice
                            </button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default ManageOrdersPage;
