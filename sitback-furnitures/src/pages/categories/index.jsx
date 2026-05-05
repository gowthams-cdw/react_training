import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Cart, Header } from "@/components";
import { categoryConstants, routesConstants } from "@/constants";
import { useCart } from "@/context";
import { getProductsByCategory } from "@/services";
import styles from "./index.module.css";

const Categories = () => {
	const [isLoading, setIsLoading] = useState(false);
	const { categoryId } = useParams();
	const navigate = useNavigate();
	const [items, setItems] = useState([]);
	const { isValidCart } = useCart();

	useEffect(() => {
		console.log("entered");
	}, []);

	useEffect(() => {
		if (!categoryId) return;

		const setInitData = async () => {
			try {
				setIsLoading(true);
				const items = await getProductsByCategory(categoryId);
				setItems(items);
			} catch (error) {
				navigate(routesConstants.notFound);
			} finally {
				setIsLoading(false);
			}
		};

		setInitData();
	}, [categoryId]);

	return (
		<>
			{isLoading ? (
				<main className={styles.loadingContainer}>
					<h1>{categoryConstants.loading}</h1>
				</main>
			) : (
				<>
					{/* main container */}
					<main className={styles.mainContainer}>
						{/* grid area */}
						<div
							className={`${styles.cardGrid} ${isValidCart ? styles.gridThreeCols : styles.gridFourCols}`}
						>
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
					</main>
				</>
			)}
		</>
	);
};

export default Categories;
