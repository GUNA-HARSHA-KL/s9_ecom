import { useCart } from "../context/CartContext";
import { foodItems } from "../data/foodData";
import { Flame, Star, ShoppingCart } from "lucide-react";

const SpecialDish = () => {
    const { addToCart } = useCart();
    const specialItem = foodItems.find((item) => item.name === "Flash Man Fried Rice");

    if (!specialItem) return <div>Item not found</div>;

    return (
        <div className="min-h-screen pt-20 bg-gray-50 flex items-center justify-center px-4">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-5xl w-full flex flex-col md:flex-row">

                {/* Image Section */}
                <div className="md:w-1/2 relative h-96 md:h-auto">
                    <img
                        src={specialItem.image}
                        alt={specialItem.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-2 rounded-full font-bold flex items-center gap-2 shadow-lg animate-pulse">
                        <Flame className="fill-white" /> Chef's Special
                    </div>
                </div>

                {/* Content Section */}
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                        ))}
                        <span className="text-gray-400 text-sm ml-2">(Top Rated)</span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
                        {specialItem.name}
                    </h1>

                    <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                        {specialItem.description} Experience the ultimate fusion of flavors that has everyone talking.
                        Limited availability!
                    </p>

                    <div className="flex items-center justify-between mb-8 pb-8 border-b border-gray-100">
                        <div>
                            <p className="text-sm text-gray-400 uppercase tracking-wide font-semibold">Price</p>
                            <p className="text-4xl font-bold text-gray-900">₹{specialItem.price}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-gray-400 uppercase tracking-wide font-semibold">Prep Time</p>
                            <p className="text-xl font-medium text-gray-900">15-20 min</p>
                        </div>
                    </div>

                    <button
                        onClick={() => addToCart(specialItem)}
                        className="w-full bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white py-4 rounded-xl font-bold text-xl shadow-lg shadow-orange-500/40 flex items-center justify-center gap-3 transition-transform active:scale-95"
                    >
                        <ShoppingCart className="h-6 w-6" />
                        Order Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SpecialDish;
