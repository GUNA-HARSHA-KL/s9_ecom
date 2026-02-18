import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useOrders } from "../context/OrdersContext";
import { Package, Clock, CheckCircle, ChevronRight } from "lucide-react";

const MyOrders = () => {
    const { orders } = useOrders();
    const navigate = useNavigate();
    const [animateOrders, setAnimateOrders] = useState(false);

    useEffect(() => {
        setAnimateOrders(true);
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case "Placed":
                return <Package className="h-5 w-5 text-blue-500" />;
            case "Preparing":
                return <Clock className="h-5 w-5 text-orange-500" />;
            case "Delivered":
                return <CheckCircle className="h-5 w-5 text-green-500" />;
            default:
                return <Package className="h-5 w-5 text-gray-500" />;
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Placed":
                return "bg-blue-100 text-blue-700 border-blue-300";
            case "Preparing":
                return "bg-orange-100 text-orange-700 border-orange-300";
            case "Delivered":
                return "bg-green-100 text-green-700 border-green-300";
            default:
                return "bg-gray-100 text-gray-700 border-gray-300";
        }
    };

    const getProgressWidth = (status) => {
        switch (status) {
            case "Placed":
                return "33%";
            case "Preparing":
                return "66%";
            case "Delivered":
                return "100%";
            default:
                return "0%";
        }
    };

    const formatDate = (timestamp) => {
        const date = new Date(timestamp);
        return date.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    if (orders.length === 0) {
        return (
            <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="bg-gray-100 rounded-full p-8 inline-block mb-6">
                        <Package className="h-16 w-16 text-gray-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">No Orders Yet</h2>
                    <p className="text-gray-500 mb-8">
                        Start exploring our delicious menu and place your first order!
                    </p>
                    <button
                        onClick={() => navigate("/")}
                        className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
                    >
                        Browse Menu
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 px-4 page-wrapper">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">My Orders</h1>
                    <p className="text-gray-500">Track your delicious food orders</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {orders.map((order, index) => (
                        <div
                            key={order.id}
                            className={`glass-card rounded-2xl p-6 hover-lift transition-all duration-300 ${animateOrders ? "slide-up" : ""
                                }`}
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            {/* Order Header */}
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <p className="text-xs text-gray-500 mb-1">Order ID</p>
                                    <p className="font-mono font-bold text-gray-900 text-sm">
                                        {order.id}
                                    </p>
                                </div>
                                {getStatusIcon(order.status)}
                            </div>

                            {/* Order Status */}
                            <div className="mb-4">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-medium text-gray-700">Status</span>
                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                                            order.status
                                        )}`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                {/* Progress Bar */}
                                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-orange-500 to-red-500 transition-all duration-1000 ease-out"
                                        style={{ width: getProgressWidth(order.status) }}
                                    />
                                </div>

                                {/* Status Steps */}
                                <div className="flex justify-between mt-2 text-xs text-gray-500">
                                    <span className={order.status === "Placed" || order.status === "Preparing" || order.status === "Delivered" ? "text-orange-600 font-semibold" : ""}>
                                        Placed
                                    </span>
                                    <span className={order.status === "Preparing" || order.status === "Delivered" ? "text-orange-600 font-semibold" : ""}>
                                        Preparing
                                    </span>
                                    <span className={order.status === "Delivered" ? "text-green-600 font-semibold" : ""}>
                                        Delivered
                                    </span>
                                </div>
                            </div>

                            {/* Order Items */}
                            <div className="mb-4">
                                <p className="text-sm font-medium text-gray-700 mb-2">Items</p>
                                <div className="space-y-1">
                                    {order.items.slice(0, 3).map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="flex items-center justify-between text-sm"
                                        >
                                            <span className="text-gray-600 truncate">
                                                {item.name} × {item.quantity}
                                            </span>
                                            <span className="text-gray-900 font-semibold ml-2">
                                                ₹{item.price * item.quantity}
                                            </span>
                                        </div>
                                    ))}
                                    {order.items.length > 3 && (
                                        <p className="text-xs text-gray-500 italic">
                                            +{order.items.length - 3} more items
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Order Footer */}
                            <div className="pt-4 border-t border-gray-200">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-gray-600">Total Amount</span>
                                    <span className="text-xl font-bold text-gray-900">
                                        ₹{order.total}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-500">{formatDate(order.timestamp)}</p>
                            </div>

                            {/* View Details Button */}
                            <button className="w-full mt-4 flex items-center justify-center gap-2 text-orange-600 hover:text-orange-700 font-semibold text-sm transition-colors">
                                View Details
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default MyOrders;
