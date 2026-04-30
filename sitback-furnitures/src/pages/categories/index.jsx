import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Cart, Header } from "@/components";
import { routesConstants } from "@/constants";
import { useCart } from "@/context";
import { getProductsByCategory } from "@/services";
import styles from "./index.module.css";

const Categories = () => {
	const { categoryId } = useParams();
	const navigate = useNavigate();
	const [items, setItems] = useState([]);
	const { isValidCart } = useCart();

	useEffect(() => {
		if (!categoryId) return;

		const setInitData = async () => {
			try {
				const items = await getProductsByCategory(categoryId);
				setItems(items);
			} catch (error) {
				navigate(routesConstants.notFound);
			}
		};

		setInitData();
	}, [categoryId]);

	return (
		<>
			{/* header */}
			<Header />

			{/* main container */}
			<main className={styles.mainContainer}>
				{/* grid area */}
				<div className={styles.cardGrid}>
					{items.map((item) => (
						// card wrapper
						<div className={styles.card} key={item.id}>
							{/* card */}
							<Card
								id={item.id}
								imgSrc={item.img}
								name={item.name}
								price={item.price}
								desc={item.desc}
								guaranteeYear={item.guaranteeYear}
							/>
						</div>
					))}
				</div>

				{/* cart sidebar */}
				{isValidCart && <Cart />}
			</main>
		</>
	);
};

export default Categories;
