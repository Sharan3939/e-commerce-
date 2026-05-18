import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setOrders } from '../redux/orderSlice';
import { orderService } from '../services/authService';
import { useNavigate } from 'react-router-dom';
import { Package, Eye } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OrdersPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { orders } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await orderService.getOrders();
        dispatch(setOrders(response.data.orders));
      } catch (error) {
        toast.error('Failed to fetch orders');
      }
    };

    fetchOrders();
  }, [user, dispatch, navigate]);

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container-custom text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">No Orders Yet</h1>
          <p className="text-gray-600 mb-6">Start shopping to place your first order</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Start Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Order ID</p>
                  <p className="font-bold">#{order._id.slice(-6).toUpperCase()}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm">Date</p>
                  <p className="font-bold">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm">Total</p>
                  <p className="font-bold text-orange-500">${order.totalAmount.toFixed(2)}</p>
                </div>

                <div>
                  <p className="text-gray-600 text-sm">Status</p>
                  <p className={`font-bold capitalize ${
                    order.status === 'delivered'
                      ? 'text-green-600'
                      : order.status === 'shipped'
                      ? 'text-blue-600'
                      : 'text-yellow-600'
                  }`}>
                    {order.status}
                  </p>
                </div>

                <div className="flex items-end">
                  <button
                    onClick={() => navigate(`/orders/${order._id}`)}
                    className="btn-primary flex items-center gap-2 w-full justify-center"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
