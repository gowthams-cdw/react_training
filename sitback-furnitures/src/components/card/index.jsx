import PropTypes from "prop-types";
import { SiAdguard } from "react-icons/si";
import { Button, Image } from "@/components";
import { buttonConstants, cardConstants, symbolsConstants } from "@/constants";
import { useCart } from "@/context";
import styles from "./index.module.css";

const Card = ({
	id,
	imgSrc,
	name,
	count,
	price,
	desc,
	guaranteeYear,
	variant = cardConstants.showCaseVariant,
}) => {
	const { addToCart, removeFromCart, isItemExists } = useCart();

	return (
		<article className={styles.cardContainer}>
			<figure className={styles.imgContainer}>
				<Image src={imgSrc} alt={name} rounded />
			</figure>

			<div className={styles.cardHeader}>
				<span className={styles.cardName}>{name}</span>
				<span className={styles.cardPrice}>
					{symbolsConstants.rupee} {price.toLocaleString()}
				</span>
			</div>

			{variant === cardConstants.confirmShowCaseVariant && (
				<p className={styles.cardQuantity}>
					{cardConstants.quantity} {count}
				</p>
			)}

			<p className={styles.cardContent}>{desc}</p>

			{variant === cardConstants.showCaseVariant && (
				<>
					<div className={styles.guarantee}>
						<SiAdguard
							color={cardConstants.badgeColor}
							size={cardConstants.badgeSize}
						/>
						{guaranteeYear}{" "}
						{guaranteeYear === 1
							? cardConstants.guarantee.singular
							: cardConstants.guarantee.plural}
					</div>

					<div className={styles.seperatorLine}></div>

					<div className={styles.btnContainer}>
						<Button
							variant={buttonConstants.primaryVariant}
							onClick={() => {
								if (isItemExists(id)) {
									removeFromCart(id, true);
									return;
								}
								addToCart(id, { name, price, img: imgSrc, desc });
							}}
						>
							{isItemExists(id)
								? cardConstants.removeBtnText
								: cardConstants.addBtnText}
						</Button>
					</div>
				</>
			)}
		</article>
	);
};

Card.prototypes = {
	id: PropTypes.string.isRequired,
	variant: PropTypes.oneOf(cardConstants.variants),
	imgSrc: PropTypes.string.isRequired,
	name: PropTypes.string.isRequired,
	price: PropTypes.number.isRequired,
	desc: PropTypes.string.isRequired,
	count: PropTypes.number,
	guaranteeYear: PropTypes.number,
};

export default Card;
