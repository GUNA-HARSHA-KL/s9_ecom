import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { ShoppingCart, LogOut, User, UtensilsCrossed } from "lucide-react";

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="bg-orange-500 p-2 rounded-lg">
                            <UtensilsCrossed className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                            Order Me
                        </span>
                    </Link>

                    <div className="flex items-center space-x-8">
                        <Link
                            to="/"
                            className={`text-sm font-medium transition-colors hover:text-orange-600 ${isActive("/") ? "text-orange-600" : "text-gray-600"
                                }`}
                        >
                            Home
                        </Link>
                        <Link
                            to="/special"
                            className={`text-sm font-medium transition-colors hover:text-orange-600 ${isActive("/special") ? "text-orange-600" : "text-gray-600"
                                }`}
                        >
                            Special Dish
                        </Link>
                        {user && (
                            <Link
                                to="/my-orders"
                                className={`text-sm font-medium transition-colors hover:text-orange-600 ${isActive("/my-orders") ? "text-orange-600" : "text-gray-600"
                                    }`}
                            >
                                My Orders
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link
                            to="/cart"
                            className="relative p-2 text-gray-600 hover:text-orange-600 transition-colors cart-icon"
                        >
                            <ShoppingCart className="h-6 w-6" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center space-x-3">
                                <span className="text-sm font-medium text-gray-700 hidden sm:block">
                                    Hi, {user.name}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                                    title="Logout"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <Link
                                to="/login"
                                className="flex items-center space-x-1 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full text-sm font-medium transition-all shadow-lg shadow-orange-500/30"
                            >
                                <User className="h-4 w-4" />
                                <span>Login</span>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
