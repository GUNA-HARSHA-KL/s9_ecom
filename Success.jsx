import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Home } from "lucide-react";
import { useCart } from "../context/CartContext";

const Success = () => {
    const { clearCart } = useCart();
    // Use fixed ID for demo or generate once
    const [orderId] = useState(() => "#ORD-" + Math.floor(Math.random() * 100000));

    useEffect(() => {
        clearCart();
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl text-center max-w-lg w-full border border-gray-100">
                <div className="flex justify-center mb-6">
                    <div className="rounded-full bg-green-100 p-4 animate-bounce">
                        <CheckCircle className="h-16 w-16 text-green-600" />
                    </div>
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
                <p className="text-gray-500 mb-8">
                    Thank you for your order. Your delicious food is on its way to you.
                </p>

                <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left">
                    <p className="text-sm text-gray-500 mb-1">Order ID</p>
                    <p className="font-mono font-bold text-gray-900">{orderId}</p>
                </div>

                <Link
                    to="/"
                    className="w-full bg-gray-900 hover:bg-orange-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300"
                >
                    <Home className="h-5 w-5" />
                    <span>Back to Home</span>
                </Link>
            </div>
        </div>
    );
};

export default Success;
