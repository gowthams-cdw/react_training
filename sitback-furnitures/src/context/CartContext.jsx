import { createContext, useContext, useEffect, useState } from "react";
import { contextsConstants } from "@/constants";

const cartContext = createContext(null);

const CartProvider = ({ children }) => {
	const [cartItems, setCartItems] = useState({});
	const [isValidCart, setIsValidCart] = useState(false);
	const [totalCost, setTotalCost] = useState(0);

	const resetCart = () => {
		setCartItems({});
		setIsValidCart(false);
		setTotalCost(0);
	};

	const addToCart = (id, itemData) => {
		setCartItems((prev) => {
			if (prev[id]) {
				return {
					...prev,
					[id]: { ...prev[id], count: prev[id].count + 1 },
				};
			} else {
				return {
					...prev,
					[id]: { ...itemData, count: 1 },
				};
			}
		});
	};

	const removeFromCart = (id, removeCompletely) => {
		if (!cartItems[id]) return;

		if (removeCompletely || cartItems[id].count === 1) {
			const newCartItems = { ...cartItems };
			delete newCartItems[id];
			setCartItems(newCartItems);
			return;
		}

		setCartItems((prev) => ({
			...prev,
			[id]: { ...prev[id], count: prev[id].count - 1 },
		}));
	};

	useEffect(() => {
		setIsValidCart(
			Object.values(cartItems).reduce((acc, item) => acc + item.count, 0) === 0
				? false
				: true,
		);
	}, [cartItems]);

	useEffect(() => {
		setTotalCost(
			Object.values(cartItems).reduce(
				(acc, item) => acc + item.price * item.count,
				0,
			),
		);
	}, [cartItems]);

	const isItemExists = (id) => {
		return cartItems[id];
	};

	return (
		<cartContext.Provider
			value={{
				cartItems,
				addToCart,
				removeFromCart,
				isValidCart,
				totalCost,
				isItemExists,
				resetCart,
			}}
		>
			{children}
		</cartContext.Provider>
	);
};

export const useCart = () => {
	const context = useContext(cartContext);

	if (!context) {
		throw new Error(contextsConstants.invalidCartContextUsage);
	}

	return context;
};

export default CartProvider;
