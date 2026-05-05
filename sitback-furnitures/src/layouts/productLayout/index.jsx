import { Outlet } from "react-router-dom";
import { Cart, Header } from "@/components";
import { useCart } from "@/context";
import styles from "./index.module.css";

const ProductLayout = () => {
	const { isValidCart } = useCart();

	return (
		<>
			<Header />

			<div className={styles.mainWrapper}>
				<div className={styles.mainContentWrapper}>
					<Outlet />
				</div>

				{isValidCart && <Cart />}
			</div>
		</>
	);
};

export default ProductLayout;
