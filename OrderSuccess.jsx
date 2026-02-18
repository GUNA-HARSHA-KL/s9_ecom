import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle, Zap, Package } from "lucide-react";

const OrderSuccess = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showLightning, setShowLightning] = useState(true);
    const [showConfetti, setShowConfetti] = useState(false);
    const orderData = location.state?.orderData;

    useEffect(() => {
        // Trigger confetti after lightning
        setTimeout(() => {
            setShowLightning(false);
            setShowConfetti(true);
            createConfetti();
        }, 800);

        // Auto-redirect to My Orders after 3 seconds
        const redirectTimer = setTimeout(() => {
            navigate("/my-orders");
        }, 3000);

        return () => clearTimeout(redirectTimer);
    }, [navigate]);

    const createConfetti = () => {
        const colors = ["#f59e0b", "#ef4444", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899"];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement("div");
                confetti.className = "confetti";
                confetti.style.left = Math.random() * 100 + "vw";
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + "s";
                confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
                document.body.appendChild(confetti);

                setTimeout(() => {
                    confetti.remove();
                }, 5000);
            }, i * 30);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-red-50 px-4 relative overflow-hidden">
            {/* Lightning Effects */}
            {showLightning && (
                <>
                    <div className="thunder-flash" />
                    <div className="lightning-burst" />
                    <div className="lightning-bolt" style={{ left: "30%" }} />
                    <div className="lightning-bolt" style={{ left: "50%", animationDelay: "0.1s" }} />
                    <div className="lightning-bolt" style={{ left: "70%", animationDelay: "0.2s" }} />
                </>
            )}

            {/* Success Card */}
            <div className="glass-card rounded-3xl p-8 md:p-12 text-center max-w-lg w-full scale-in shadow-2xl">
                {/* Success Icon with Lightning */}
                <div className="flex justify-center mb-6 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-full blur-2xl opacity-30 animate-pulse" />
                    <div className="relative bg-gradient-to-br from-green-400 to-green-600 rounded-full p-6 shadow-lg">
                        <CheckCircle className="h-20 w-20 text-white" strokeWidth={2.5} />
                    </div>
                    <div className="absolute -top-2 -right-2">
                        <Zap className="h-12 w-12 text-yellow-400 animate-bounce" fill="currentColor" />
                    </div>
                </div>

                {/* Success Message */}
                <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                    ⚡ Order Placed Successfully!
                </h1>
                <p className="text-gray-600 text-lg mb-8">
                    Your delicious food is being prepared with care
                </p>

                {/* Order Details */}
                {orderData && (
                    <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-6 mb-8 border border-orange-100">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <Package className="h-5 w-5 text-orange-600" />
                            <p className="text-sm font-semibold text-gray-700">Order Details</p>
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Order ID</span>
                                <span className="font-mono font-bold text-gray-900 text-sm">
                                    {orderData.id}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm text-gray-600">Items</span>
                                <span className="font-semibold text-gray-900">
                                    {orderData.items?.length || 0} items
                                </span>
                            </div>
                            <div className="flex justify-between items-center pt-3 border-t border-orange-200">
                                <span className="text-sm font-semibold text-gray-700">Total Amount</span>
                                <span className="text-2xl font-bold text-orange-600">
                                    ₹{orderData.total}
                                </span>
                            </div>
                        </div>
                    </div>
                )}

                {/* Redirect Message */}
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                    <div className="spinner h-4 w-4 border-2 border-gray-300 border-t-orange-600 rounded-full" />
                    <span>Redirecting to My Orders...</span>
                </div>

                {/* Manual Navigation */}
                <button
                    onClick={() => navigate("/my-orders")}
                    className="mt-6 text-orange-600 hover:text-orange-700 font-semibold text-sm underline transition-colors"
                >
                    Go to My Orders Now
                </button>
            </div>

            {/* Animated Background Elements */}
            <div className="absolute top-10 left-10 w-20 h-20 bg-orange-200 rounded-full blur-3xl opacity-50 animate-pulse" />
            <div className="absolute bottom-10 right-10 w-32 h-32 bg-red-200 rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: "1s" }} />
            <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-yellow-200 rounded-full blur-2xl opacity-40 animate-pulse" style={{ animationDelay: "0.5s" }} />
        </div>
    );
};

export default OrderSuccess;
