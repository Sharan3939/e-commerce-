import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setCurrentOrder } from '../redux/orderSlice';
import { orderService } from '../services/authService';
import { Check, Package, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { currentOrder } = useSelector((state) => state.orders);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const fetchOrder = async () => {
      try {
        const response = await orderService.getOrderById(id);
        dispatch(setCurrentOrder(response.data.order));
      } catch (error) {
        toast.error('Failed to fetch order');
        navigate('/orders');
      }
    };

    fetchOrder();
  }, [id, user, dispatch, navigate]);

  if (!currentOrder) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const statusSteps = ['pending', 'confirmed', 'shipped', 'delivered'];
  const currentStatusIndex = statusSteps.indexOf(currentOrder.status);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <button
          onClick={() => navigate('/orders')}
          className="text-orange-500 hover:text-orange-600 mb-4"
        >
          ← Back to Orders
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Header */}
            <div className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h1 className="text-2xl font-bold">Order #{currentOrder._id.slice(-6).toUpperCase()}</h1>
                  <p className="text-gray-600">
                    Placed on {new Date(currentOrder.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`font-semibold px-3 py-1 rounded inline-block ${
                    currentOrder.status === 'delivered'
                      ? 'bg-green-100 text-green-800'
                      : currentOrder.status === 'shipped'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {currentOrder.status.charAt(0).toUpperCase() + currentOrder.status.slice(1)}
                  </p>
                </div>
              </div>
            </div>

            {/* Order Status Timeline */}
            <div className="card p-6">
              <h2 className="text-lg font-bold mb-4">Delivery Status</h2>
              <div className="space-y-4">
                {statusSteps.map((step, index) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                      index <= currentStatusIndex ? 'bg-orange-500' : 'bg-gray-300'
                    }`}>
                      {index <= currentStatusIndex ? '✓' : index + 1}
                    </div>
                    <span className={`capitalize font-semibold ${
                      index <= currentStatusIndex ? 'text-orange-500' : 'text-gray-400'
                    }`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Items */}
            <div className="card p-6">
              <h2 className="text-lg font-bold mb-4">Order Items</h2>
              <div className="space-y-4">
                {currentOrder.items.map((item) => (
                  <div key={item.product._id} className="flex gap-4 pb-4 border-b last:border-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-contain rounded"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                      <p className="font-bold text-orange-500">${item.price} each</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="card p-6">
              <h2 className="text-lg font-bold mb-4">Shipping Address</h2>
              <div className="text-gray-700">
                <p className="font-semibold">{currentOrder.shippingAddress.name}</p>
                <p>{currentOrder.shippingAddress.street}</p>
                <p>{currentOrder.shippingAddress.city}, {currentOrder.shippingAddress.state} {currentOrder.shippingAddress.zipCode}</p>
                <p>{currentOrder.shippingAddress.country}</p>
                <p className="mt-2">
                  <span className="font-semibold">Phone:</span> {currentOrder.shippingAddress.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="card p-6 h-fit">
            <h2 className="text-lg font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4 pb-4 border-b">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>${(currentOrder.totalAmount / 1.1).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                <span>FREE</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span>${(currentOrder.totalAmount * 0.1 / 1.1).toFixed(2)}</span>
              </div>
            </div>

            <div className="flex justify-between text-lg font-bold text-orange-500 mb-4">
              <span>Total</span>
              <span>${currentOrder.totalAmount.toFixed(2)}</span>
            </div>

            <div className={`p-3 rounded text-center font-semibold ${
              currentOrder.paymentStatus === 'paid'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              Payment: {currentOrder.paymentStatus.charAt(0).toUpperCase() + currentOrder.paymentStatus.slice(1)}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Payment Method:</span> {currentOrder.paymentMethod.replace('_', ' ')}
              </p>
            </div>

            <button
              onClick={() => navigate('/orders')}
              className="btn-secondary w-full mt-4"
            >
              View All Orders
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
