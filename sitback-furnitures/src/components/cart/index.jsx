import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { Button, Image } from "@/components";
import {
	buttonConstants,
	cartConstants,
	routesConstants,
	symbolsConstants,
} from "@/constants";
import { useCart } from "@/context";
import styles from "./index.module.css";

const CartItem = ({ id, img, name, price, count }) => {
	const { addToCart, removeFromCart } = useCart();

	return (
		<article className={styles.cartItemContainer}>
			<figure className={styles.cartItemImgContainer}>
				<Image src={img} alt={id} />
			</figure>

			<div className={styles.cartItemContent}>
				<p className={styles.cartItemContentName}>{name}</p>
				<p className={styles.cartItemContentPrice}>
					{symbolsConstants.rupee} {price.toLocaleString()}
				</p>
			</div>

			<div className={styles.countContainer}>
				<Button onClick={() => removeFromCart(id)}>
					<span className={styles.countMinus}>-</span>
				</Button>

				<span className={styles.count}>{count}</span>

				<Button onClick={() => addToCart(id)}>
					<span className={styles.countPlus}>+</span>
				</Button>
			</div>
		</article>
	);
};

const Cart = () => {
	const { cartItems, totalCost } = useCart();
	const navigate = useNavigate();

	return (
		<aside className={styles.cartContainer}>
			<h3 className={styles.myCart}>{cartConstants.myCart}</h3>

			{/* cart items container */}
			<div className={styles.cartItemsContainer}>
				{Object.entries(cartItems).map(([id, item]) => (
					<CartItem
						key={id}
						id={id}
						img={item.img}
						name={item.name}
						count={item.count}
						price={item.price}
					/>
				))}
			</div>

			{/* checkout container */}
			<div className={styles.checkoutContainer}>
				{/* total amount */}
				<div className={styles.amountContainer}>
					<div className={styles.totalAmountLabel}>
						{cartConstants.totalAmount}
					</div>
					<div className={styles.totalAmount}>
						{symbolsConstants.rupee} {totalCost.toLocaleString()}
					</div>
				</div>

				<Button
					variant={buttonConstants.primaryVariant}
					onClick={() => navigate(routesConstants.confirmOrder)}
				>
					{cartConstants.placeOrder}
				</Button>
			</div>
		</aside>
	);
};

CartItem.protoTypes = {
	img: PropTypes.string.isRequired,
	name: PropTypes.string.isRequired,
	price: PropTypes.number.isRequired,
	count: PropTypes.number.isRequired,
	setCount: PropTypes.func.isRequired,
};

export default Cart;
