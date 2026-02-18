import { createContext, useContext, useState, useEffect } from "react";

const OrdersContext = createContext();

export const useOrders = () => useContext(OrdersContext);

export const OrdersProvider = ({ children }) => {
    const [orders, setOrders] = useState(() => {
        const storedOrders = localStorage.getItem("orders");
        return storedOrders ? JSON.parse(storedOrders) : [];
    });

    useEffect(() => {
        localStorage.setItem("orders", JSON.stringify(orders));
    }, [orders]);

    const addOrder = (orderData) => {
        const newOrder = {
            id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
            items: orderData.items,
            total: orderData.total,
            paymentMethod: orderData.paymentMethod,
            status: "Placed",
            timestamp: new Date().toISOString(),
            createdAt: Date.now(),
        };

        setOrders((prev) => [newOrder, ...prev]);

        // Simulate status progression for demo
        setTimeout(() => {
            updateOrderStatus(newOrder.id, "Preparing");
        }, 10000); // After 10 seconds

        setTimeout(() => {
            updateOrderStatus(newOrder.id, "Delivered");
        }, 20000); // After 20 seconds

        return newOrder;
    };

    const updateOrderStatus = (orderId, newStatus) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === orderId ? { ...order, status: newStatus } : order
            )
        );
    };

    const getOrderById = (orderId) => {
        return orders.find((order) => order.id === orderId);
    };

    const clearOrders = () => {
        setOrders([]);
        localStorage.removeItem("orders");
    };

    return (
        <OrdersContext.Provider
            value={{
                orders,
                addOrder,
                updateOrderStatus,
                getOrderById,
                clearOrders,
            }}
        >
            {children}
        </OrdersContext.Provider>
    );
};
