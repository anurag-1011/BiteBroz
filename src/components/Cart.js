import { ChevronRight, MapPin, ShoppingBag, Trash2, X } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { useSelector, useDispatch } from "react-redux";

// NEW BACKEND REDUX ACTIONS
import {
    fetchCart,
    updateCartQuantity,
    removeItemFromCart,
    clearCartBackend,
    checkout
} from "../utils/cartSlice";

// Currency formatter
const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 2,
    }).format(amount);
};

// ------------------ Address Modal ------------------
const AddressModal = ({ currentAddress, onUpdateAddress, onClose }) => {
    const [newAddress, setNewAddress] = useState(currentAddress);

    const mockSavedAddresses = [
        { id: 1, type: "Home", street: "456, Residency Towers, Phase 3", city: "New Delhi" },
        { id: 2, type: "Work", street: "789, Corporate Hub, DLF Cyber City", city: "Gurgaon" },
        { id: 3, type: "Other", street: "101, Near City Park, Sector 50", city: "Noida" },
    ];

    const handleSave = () => {
        if (newAddress && newAddress !== currentAddress) {
            onUpdateAddress(newAddress);
        }
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="p-6 bg-red-600/90 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white flex items-center">
                        <MapPin className="w-6 h-6 mr-2" />
                        Change Delivery Location
                    </h2>
                    <button onClick={onClose} className="text-white hover:text-gray-200 transition">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-4 border-b border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800">Saved Addresses</h3>

                    {mockSavedAddresses.map(addr => {
                        const fullAddress = `${addr.street}, ${addr.city}`;
                        const isSelected = newAddress === fullAddress;

                        return (
                            <div
                                key={addr.id}
                                className={`p-4 border rounded-lg cursor-pointer transition duration-150 ${
                                    isSelected
                                        ? 'border-red-500 bg-red-50 ring-2 ring-red-500'
                                        : 'border-gray-200 hover:border-red-300'
                                }`}
                                onClick={() => setNewAddress(fullAddress)}
                            >
                                <div className="flex items-center justify-between">
                                    <span className={`font-bold text-sm px-2 py-0.5 rounded-full ${
                                        isSelected ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-700'
                                    }`}>
                                        {addr.type}
                                    </span>
                                    {isSelected && <ChevronRight size={18} className="text-red-600" />}
                                </div>

                                <p className="text-gray-700 mt-2">{fullAddress}</p>
                            </div>
                        );
                    })}
                </div>

                <div className="p-6 space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800">Or Enter New Address</h3>
                    <input
                        type="text"
                        value={newAddress}
                        onChange={(e) => setNewAddress(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
                    />
                </div>

                <div className="p-6 pt-0">
                    <button
                        onClick={handleSave}
                        disabled={!newAddress || newAddress === currentAddress}
                        className="w-full p-3 bg-red-600 text-white rounded-lg font-bold text-lg shadow-lg hover:bg-red-700 disabled:bg-gray-400"
                    >
                        Save and Proceed
                    </button>
                </div>
            </div>
        </div>
    );
};

// ------------------ Item List ------------------
const ItemList = ({ items, onRemoveItem, onIncrease, onDecrease }) => {
    return (
        <div className="space-y-4">
            {items.map((item) => (
                <div
                    key={item.menuItemId}
                    className="flex justify-between items-center p-4 bg-white border-b border-gray-100 hover:bg-red-50"
                >
                    <div className="flex flex-col flex-grow">
                        <p className="font-semibold text-gray-800 text-lg">{item.name}</p>
                        <p className="text-sm text-gray-500">{item.restaurantId?.name || "Restaurant"}</p>
                    </div>

                    <div className="flex items-center w-32 justify-center">
                        <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                            <button
                                onClick={() => onDecrease(item.menuItemId, item.quantity)}
                                className="p-1 w-8 bg-gray-100 hover:bg-red-100 text-red-500 font-bold"
                                disabled={item.quantity <= 1}
                            >
                                -
                            </button>

                            <span className="w-8 flex items-center justify-center font-semibold">
                                {item.quantity}
                            </span>

                            <button
                                onClick={() => onIncrease(item.menuItemId, item.quantity)}
                                className="p-1 w-8 bg-gray-100 hover:bg-green-100 text-green-600 font-bold"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <p className="font-bold text-gray-900 w-24 text-right">
                        {formatCurrency(item.price * item.quantity)}
                    </p>

                    <button
                        onClick={() => onRemoveItem(item.menuItemId)}
                        className="ml-4 text-red-500 hover:text-red-700"
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            ))}
        </div>
    );
};

// ------------------ Cart Component ------------------
const Cart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((store) => store.cart.items);

    // Load cart from backend on page load
    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const [userAddress, setUserAddress] = useState("Noida Sector 62, Tech Park Road");
    const [showAddressModal, setShowAddressModal] = useState(false);
    const [placingOrder, setPlacingOrder] = useState(false);
    const [order, setOrder] = useState(null);

    // Backend handlers
    const clearCartHandler = () => dispatch(clearCartBackend());
    const removeItemHandler = (menuItemId) => dispatch(removeItemFromCart(menuItemId));
    const increaseQuantityHandler = (menuItemId, qty) =>
        dispatch(updateCartQuantity({ menuItemId, quantity: qty + 1 }));
    const decreaseQuantityHandler = (menuItemId, qty) =>
        dispatch(updateCartQuantity({ menuItemId, quantity: qty - 1 }));

    const placeOrderHandler = async () => {
        setPlacingOrder(true);
        try {
            setOrder(await dispatch(checkout()).unwrap());
        } catch (message) {
            alert(message);
        }
        setPlacingOrder(false);
    };

    // Price calculations
    const { subtotal, gst, deliveryFee, totalPayable } = useMemo(() => {
        const subtotal = cartItems.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
        );
        const gst = subtotal * 0.05;
        const deliveryFee = subtotal ? 49 : 0;
        const totalPayable = subtotal + gst + deliveryFee;
        return { subtotal, gst, deliveryFee, totalPayable };
    }, [cartItems]);

    const toggleAddressModal = () => setShowAddressModal(!showAddressModal);

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
            <div className="max-w-6xl mx-auto">
                <h1 className="flex items-center text-4xl font-extrabold mb-8">
                    <ShoppingBag className="w-8 h-8 mr-3 text-red-500" />
                    Secure Checkout
                </h1>

                {order && cartItems.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl shadow text-center" role="status">
                        <p className="text-6xl">✅</p>
                        <h2 className="text-2xl mt-4">Order placed</h2>
                        <p className="text-gray-500 mt-2">
                            Pay {formatCurrency(order.totalAmount)} in cash when it arrives.
                        </p>
                    </div>
                ) : cartItems.length === 0 ? (
                    <div className="bg-white p-12 rounded-xl shadow text-center">
                        <p className="text-6xl">🛒</p>
                        <h2 className="text-2xl mt-4">Your cart is empty</h2>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* LEFT: Cart Items */}
                        <div className="lg:col-span-2 bg-white rounded-xl shadow">
                            <div className="p-6 bg-red-600 text-white flex justify-between">
                                <h2 className="text-2xl font-bold">Items ({cartItems.length})</h2>

                                <button
                                    onClick={clearCartHandler}
                                    className="flex items-center bg-white text-red-600 px-3 py-1 rounded-full"
                                >
                                    <Trash2 size={16} className="mr-1" />
                                    Clear Cart
                                </button>
                            </div>

                            <ItemList
                                items={cartItems}
                                onRemoveItem={removeItemHandler}
                                onIncrease={increaseQuantityHandler}
                                onDecrease={decreaseQuantityHandler}
                            />

                            <div className="p-6 border-t text-sm">
                                <div className="flex items-center">
                                    <ChevronRight size={16} className="text-red-500 mr-2" />
                                    Add a cooking instruction
                                </div>
                            </div>
                        </div>

                        {/* RIGHT: Price + Address */}
                        <div>
                            <div className="bg-white p-6 rounded-xl shadow mb-6">
                                <h2 className="text-xl font-bold">Delivery to</h2>
                                <p className="text-gray-500">{userAddress}</p>

                                <button
                                    onClick={toggleAddressModal}
                                    className="mt-3 text-red-600 font-semibold"
                                >
                                    CHANGE ADDRESS
                                </button>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow">
                                <h2 className="text-xl font-bold mb-4">Price Details</h2>

                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>{formatCurrency(subtotal)}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Delivery Fee</span>
                                        <span>{formatCurrency(deliveryFee)}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>GST (5%)</span>
                                        <span>{formatCurrency(gst)}</span>
                                    </div>

                                    <div className="border-t pt-3 flex justify-between font-bold text-lg">
                                        <span>TO PAY</span>
                                        <span>{formatCurrency(totalPayable)}</span>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={placeOrderHandler}
                                disabled={placingOrder}
                                className="w-full mt-6 p-4 bg-red-600 text-white rounded-xl font-bold text-lg disabled:bg-gray-400"
                            >
                                {placingOrder
                                    ? "Placing order..."
                                    : `Place Order (Cash on Delivery) ${formatCurrency(totalPayable)}`}
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Address Modal */}
            {showAddressModal && (
                <AddressModal
                    currentAddress={userAddress}
                    onUpdateAddress={setUserAddress}
                    onClose={toggleAddressModal}
                />
            )}
        </div>
    );
};

export default Cart;
