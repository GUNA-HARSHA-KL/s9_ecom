import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useOrders } from "../context/OrdersContext";
import { useToast } from "../context/ToastContext";
import { useCursor } from "../hooks/useCursor";
import { CreditCard, Wallet, Banknote, ShieldCheck, Loader2 } from "lucide-react";

const Payment = () => {
    const [method, setMethod] = useState("card");
    const [loading, setLoading] = useState(false);
    const [showThunder, setShowThunder] = useState(false);
    const { cart, getCartTotal, clearCart } = useCart();
    const { addOrder } = useOrders();
    const { showToast } = useToast();
    const navigate = useNavigate();

    // Form States
    const [cardNumber, setCardNumber] = useState("");
    const [expiry, setExpiry] = useState("");
    const [cvv, setCvv] = useState("");
    const [upiId, setUpiId] = useState("");

    // Use checkout cursor
    useCursor("checkout");

    const total = getCartTotal();
    const tax = Math.round(total * 0.05);
    const grandTotal = total + tax;

    // Form validation
    const isFormValid = () => {
        if (method === "card") {
            return cardNumber.length >= 16 && expiry.length >= 4 && cvv.length >= 3;
        } else if (method === "upi") {
            return upiId.length > 0 && upiId.includes("@");
        }
        return true; // COD is always valid
    };

    const handlePayment = (e) => {
        e.preventDefault();

        if (!isFormValid()) {
            showToast("Please fill in all required fields", "error");
            return;
        }

        setLoading(true);

        // Trigger lightning cursor and thunder flash
        document.body.classList.add("cursor-lightning");
        setShowThunder(true);

        // Simulate API call
        setTimeout(() => {
            // Create order
            const orderData = addOrder({
                items: cart,
                total: grandTotal,
                paymentMethod: method,
            });

            showToast("Payment successful!", "success");
            setLoading(false);
            setShowThunder(false);

            // Clear cart and navigate to success page
            clearCart();
            navigate("/order-success", { state: { orderData } });
        }, 2000);
    };

    return (
        <div className="pt-24 pb-12 px-4 max-w-4xl mx-auto page-wrapper">
            {/* Thunder Flash Effect */}
            {showThunder && <div className="thunder-flash" />}

            <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Checkout</h1>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Payment Methods */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                    <h2 className="text-xl font-bold mb-6">Payment Method</h2>

                    <div className="space-y-3">
                        <button
                            onClick={() => setMethod("card")}
                            className={`w-full flex items-center p-4 rounded-xl border-2 transition-all ${method === "card"
                                ? "border-orange-500 bg-orange-50 text-orange-700"
                                : "border-gray-100 hover:border-gray-200"
                                }`}
                        >
                            <CreditCard className="h-6 w-6 mr-3" />
                            <span className="font-semibold">Credit / Debit Card</span>
                        </button>

                        <button
                            onClick={() => setMethod("upi")}
                            className={`w-full flex items-center p-4 rounded-xl border-2 transition-all ${method === "upi"
                                ? "border-orange-500 bg-orange-50 text-orange-700"
                                : "border-gray-100 hover:border-gray-200"
                                }`}
                        >
                            <Wallet className="h-6 w-6 mr-3" />
                            <span className="font-semibold">UPI</span>
                        </button>

                        <button
                            onClick={() => setMethod("cod")}
                            className={`w-full flex items-center p-4 rounded-xl border-2 transition-all ${method === "cod"
                                ? "border-orange-500 bg-orange-50 text-orange-700"
                                : "border-gray-100 hover:border-gray-200"
                                }`}
                        >
                            <Banknote className="h-6 w-6 mr-3" />
                            <span className="font-semibold">Cash on Delivery</span>
                        </button>
                    </div>
                </div>

                {/* Payment Details Form */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl font-bold mb-6">Payment Details</h2>

                        <form id="payment-form" onSubmit={handlePayment} className="space-y-4">
                            {method === "card" && (
                                <>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                            placeholder="0000 0000 0000 0000"
                                            value={cardNumber}
                                            onChange={(e) => setCardNumber(e.target.value)}
                                            maxLength={19}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                                            <input
                                                required
                                                type="text"
                                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                placeholder="MM/YY"
                                                value={expiry}
                                                onChange={(e) => setExpiry(e.target.value)}
                                                maxLength={5}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                                            <input
                                                required
                                                type="password"
                                                className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                                placeholder="123"
                                                value={cvv}
                                                onChange={(e) => setCvv(e.target.value)}
                                                maxLength={3}
                                            />
                                        </div>
                                    </div>
                                </>
                            )}

                            {method === "upi" && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">UPI ID</label>
                                    <input
                                        required
                                        type="text"
                                        className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                                        placeholder="user@bank"
                                        value={upiId}
                                        onChange={(e) => setUpiId(e.target.value)}
                                    />
                                </div>
                            )}

                            {method === "cod" && (
                                <div className="p-4 bg-yellow-50 text-yellow-800 rounded-xl text-sm font-medium">
                                    Please keep exact change ready for a hassle-free delivery.
                                </div>
                            )}
                        </form>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-gray-600">Total Amount</span>
                            <span className="text-2xl font-bold text-gray-900">₹{grandTotal}</span>
                        </div>

                        <button
                            type="submit"
                            form="payment-form"
                            disabled={loading || !isFormValid()}
                            className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/30 transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 btn-glow"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <ShieldCheck className="h-5 w-5" />}
                            {loading ? "Processing..." : `Pay ₹${grandTotal}`}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
