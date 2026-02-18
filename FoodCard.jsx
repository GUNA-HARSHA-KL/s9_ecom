import { useCart } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { Plus } from "lucide-react";

const FoodCard = ({ item }) => {
    const { addToCart } = useCart();
    const { showToast } = useToast();

    const handleAdd = (e) => {
        e.preventDefault();
        addToCart(item);
        showToast(`${item.name} added to cart!`, "success");

        // Trigger cart icon bounce animation
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.classList.add('cart-bounce');
            setTimeout(() => cartIcon.classList.remove('cart-bounce'), 600);
        }
    };

    return (
        <div className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="relative overflow-hidden h-48">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {item.isSpecial && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md animate-pulse">
                        SPECIAL
                    </div>
                )}
            </div>

            <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <span className="inline-block px-2 py-1 mb-2 text-xs font-semibold text-orange-600 bg-orange-50 rounded-md">
                            {item.category}
                        </span>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                            {item.name}
                        </h3>
                    </div>
                    <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                </div>

                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                    {item.description}
                </p>

                <button
                    onClick={handleAdd}
                    className="w-full flex items-center justify-center space-x-2 bg-gray-900 hover:bg-orange-600 text-white py-3 rounded-xl font-medium transition-all duration-300 active:scale-95 btn-pulse"
                >
                    <Plus className="h-5 w-5" />
                    <span>Add to Cart</span>
                </button>
            </div>
        </div>
    );
};

export default FoodCard;
