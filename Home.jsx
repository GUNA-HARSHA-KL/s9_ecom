import { foodItems } from "../data/foodData";
import FoodCard from "../components/FoodCard";
import { Search } from "lucide-react";
import { useState } from "react";

const Home = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [category, setCategory] = useState("All");

    const categories = ["All", ...new Set(foodItems.map(item => item.category))];

    const filteredItems = foodItems.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === "All" || item.category === category;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-24 pb-12 px-4 max-w-7xl mx-auto">
            {/* Hero / Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                    Delicious Food, <span className="text-orange-600">Delivered To You</span>
                </h1>
                <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                    Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients.
                </p>
            </div>

            {/* Search & Filter */}
            <div className="mb-10 space-y-4 md:space-y-0 md:flex md:items-center md:justify-between">
                <div className="relative max-w-md w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                        type="text"
                        placeholder="Search food..."
                        className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${category === cat
                                    ? 'bg-orange-600 text-white shadow-lg shadow-orange-500/30'
                                    : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-500'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredItems.map((item) => (
                    <FoodCard key={item.id} item={item} />
                ))}
            </div>

            {filteredItems.length === 0 && (
                <div className="text-center py-20">
                    <p className="text-gray-500 text-lg">No items found matching your criteria.</p>
                </div>
            )}
        </div>
    );
};

export default Home;
