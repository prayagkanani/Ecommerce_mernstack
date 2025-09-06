import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaBox, FaCheckCircle, FaClock, FaEye, FaTimesCircle, FaTruck } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import formatINR from '../utils/currency';

const Orders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get('/api/orders/my-orders', { withCredentials: true });
      console.log('Orders data received:', response.data);
      
      // Validate and clean the data
      const validatedOrders = response.data.map(order => {
        if (!order.products || !Array.isArray(order.products)) {
          console.warn('Order missing products array:', order);
          return { ...order, products: [] };
        }
        
        // Filter out products with null references
        const validProducts = order.products.filter(item => {
          if (!item || !item.product) {
            console.warn('Product item missing product reference:', item);
            return false;
          }
          return true;
        });
        
        return { ...order, products: validProducts };
      });
      
      setOrders(validatedOrders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pending':
        return <FaClock className="text-yellow-500" />;
      case 'Processing':
        return <FaBox className="text-blue-500" />;
      case 'Shipped':
        return <FaTruck className="text-purple-500" />;
      case 'Delivered':
        return <FaCheckCircle className="text-green-500" />;
      case 'Cancelled':
        return <FaTimesCircle className="text-red-500" />;
      default:
        return <FaClock className="text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Shipped':
        return 'bg-purple-100 text-purple-800';
      case 'Delivered':
        return 'bg-green-100 text-green-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) {
        return 'Invalid Date';
      }
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'Invalid Date';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600 mt-2">Track your order history and status</p>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-6">
              <FaBox className="w-24 h-24 mx-auto" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">No orders yet</h2>
            <p className="text-gray-600 mb-8">Start shopping to see your orders here.</p>
            <Link
              to="/products"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors btn-primary"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order._id} className="bg-white rounded-lg shadow-soft overflow-hidden">
                {/* Order Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center space-x-4 mb-4 sm:mb-0">
                                              <div className="flex items-center space-x-2">
                          {getStatusIcon(order.status || 'Pending')}
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status || 'Pending')}`}>
                            {order.status || 'Pending'}
                          </span>
                        </div>
                                              <span className="text-sm text-gray-500">
                          Order #{order._id ? order._id.slice(-8).toUpperCase() : 'N/A'}
                        </span>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Placed on</p>
                      <p className="font-medium text-gray-900">{order.createdAt ? formatDate(order.createdAt) : 'Date unavailable'}</p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="space-y-4">
                    {order.products.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4">
                        {item.product ? (
                          <>
                            <img
                              src={item.product.image || 'https://via.placeholder.com/64x64/f3f4f6/9ca3af?text=No+Image'}
                              alt={item.product.name || 'Product'}
                              className="w-16 h-16 object-cover rounded-lg"
                              onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/64x64/f3f4f6/9ca3af?text=No+Image';
                              }}
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="text-lg font-medium text-gray-900 truncate">
                                {item.product.name || 'Product Name Unavailable'}
                              </h4>
                              <p className="text-sm text-gray-600">
                                Qty: {item.quantity} × {formatINR(item.price)}
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                              <FaBox className="w-8 h-8 text-gray-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="text-lg font-medium text-gray-900 truncate">
                                Product Unavailable
                              </h4>
                              <p className="text-sm text-gray-600">
                                Qty: {item.quantity} × {formatINR(item.price)}
                              </p>
                            </div>
                          </>
                        )}
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            {formatINR(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <span>Total Amount:</span>
                                                  <span className="text-lg font-bold text-primary-600">
                          {formatINR(order.totalAmount || 0)}
                        </span>
                        </div>
                        {order.shippingAddress && (
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Shipping to:</span> {order.shippingAddress.name}, {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                          </div>
                        )}
                        {order.phoneNumber && (
                          <div className="text-sm text-gray-600">
                            <span className="font-medium">Phone:</span> {order.phoneNumber}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => setSelectedOrder(selectedOrder === order._id ? null : order._id)}
                          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <FaEye className="w-4 h-4" />
                          <span>{selectedOrder === order._id ? 'Hide Details' : 'View Details'}</span>
                        </button>
                        
                        {order.status === 'Delivered' && order.products[0]?.product?._id && (
                          <Link
                            to={`/product/${order.products[0].product._id}`}
                            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                          >
                            Buy Again
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Order Details (Expandable) */}
                  {selectedOrder === order._id && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <h4 className="font-medium text-gray-900 mb-4">Order Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <h5 className="font-medium text-gray-700 mb-2">Payment Information</h5>
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex justify-between">
                              <span>Payment Status:</span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                (order.paymentStatus || 'Pending') === 'Completed' 
                                  ? 'bg-green-100 text-green-800' 
                                  : (order.paymentStatus || 'Pending') === 'Failed'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {order.paymentStatus || 'Pending'}
                              </span>
                            </div>
                            <div className="flex justify-between">
                              <span>Order Date:</span>
                              <span>{order.createdAt ? formatDate(order.createdAt) : 'N/A'}</span>
                            </div>
                            {order.updatedAt && order.createdAt && order.updatedAt !== order.createdAt && (
                              <div className="flex justify-between">
                                <span>Last Updated:</span>
                                <span>{formatDate(order.updatedAt)}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <div>
                          <h5 className="font-medium text-gray-700 mb-2">Shipping Information</h5>
                          <div className="space-y-2 text-sm text-gray-600">
                            {order.shippingAddress && (
                              <>
                                <div><span className="font-medium">Name:</span> {order.shippingAddress.name}</div>
                                <div><span className="font-medium">Address:</span> {order.shippingAddress.address}</div>
                                <div><span className="font-medium">City:</span> {order.shippingAddress.city}</div>
                                <div><span className="font-medium">State:</span> {order.shippingAddress.state}</div>
                                <div><span className="font-medium">ZIP:</span> {order.shippingAddress.zipCode}</div>
                              </>
                            )}
                            {order.phoneNumber && (
                              <div><span className="font-medium">Phone:</span> {order.phoneNumber}</div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
