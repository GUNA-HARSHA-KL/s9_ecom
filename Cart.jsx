import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";

const Cart = () => {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const total = getCartTotal();

    if (cart.length === 0) {
        return (
            <div className="min-h-screen pt-20 flex flex-col items-center justify-center text-center px-4">
                <div className="bg-orange-50 p-6 rounded-full mb-6">
                    <ShoppingBag className="h-16 w-16 text-orange-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added anything yet.</p>
                <Link
                    to="/"
                    className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-xl font-medium transition-colors"
                >
                    Start Ordering
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Cart</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center"
                        >
                            <img
                                src={item.image}
                                alt={item.name}
                                className="w-24 h-24 object-cover rounded-lg"
                            />

                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 text-lg">{item.name}</h3>
                                <p className="text-gray-500 text-sm">{item.category}</p>
                                <div className="text-orange-600 font-bold mt-1">₹{item.price * item.quantity}</div>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    className="text-red-500 hover:text-red-600 p-1"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>

                                <div className="flex items-center bg-gray-50 rounded-lg p-1">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1 hover:bg-gray-200 rounded-md transition-colors"
                                        disabled={item.quantity <= 1}
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1 hover:bg-gray-200 rounded-md transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-24">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>

                        <div className="space-y-3 text-sm border-b border-gray-100 pb-4 mb-4">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>₹{total}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (5%)</span>
                                <span>₹{Math.round(total * 0.05)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Delivery Fee</span>
                                <span className="text-green-600">Free</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-6">
                            <span className="text-lg font-bold text-gray-900">Total</span>
                            <span className="text-2xl font-bold text-orange-600">
                                ₹{total + Math.round(total * 0.05)}
                            </span>
                        </div>

                        <button
                            onClick={() => navigate("/payment")}
                            className="w-full bg-gray-900 hover:bg-orange-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300"
                        >
                            <span>Checkout</span>
                            <ArrowRight className="h-5 w-5" />
                        </button>

                        <button
                            onClick={clearCart}
                            className="w-full mt-3 py-2 text-sm text-gray-500 hover:text-red-500 underline transition-colors"
                        >
                            Clear Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
