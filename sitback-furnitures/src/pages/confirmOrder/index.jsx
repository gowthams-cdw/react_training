import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Header } from "@/components";
import {
	cardConstants,
	confirmOrderConstants,
	routesConstants,
} from "@/constants";
import { useAuth, useCart } from "@/context";
import styles from "./index.module.css";

const ConfirmOrder = () => {
	const { isLoggedIn, loggedInUser } = useAuth();
	const { isValidCart, cartItems } = useCart();
	const navigate = useNavigate();

	useEffect(() => {
		if (!isValidCart) {
			navigate(routesConstants.notFound);
		}
	}, [isValidCart]);

	return (
		<>
			{/* header */}
			<Header />

			{/* main section */}
			<main className={styles.mainContainer}>
				<h1 className={styles.heading}>
					{confirmOrderConstants.heading}
				</h1>

				<p className={styles.thankYouMessage}>
					{confirmOrderConstants.thankYouMessage(
						isLoggedIn ? loggedInUser : null,
					)}
				</p>

				{/* cards section */}
				<div className={styles.cardsContainer}>
					{Object.entries(cartItems).map(([id, item]) => (
						<Card
							key={id}
							imgSrc={item.img}
							name={item.name}
							price={item.price}
							desc={item.desc}
							count={item.count}
							variant={cardConstants.confirmShowCaseVariant}
						/>
					))}
				</div>
			</main>
		</>
	);
};

export default ConfirmOrder;
