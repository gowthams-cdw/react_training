import PropTypes from "prop-types";
import { useNavigate } from "react-router-dom";
import { Button, Image } from "@/components";
import { cardComponentConstant } from "@/constants";
import styles from "./index.module.css";

const Card = ({ title, location, content }) => {
	const navigate = useNavigate();

	return (
		<article className={styles.container}>
			<figure className={styles.imgContainer}>
				<Image
					src={`/assets/${location.toLowerCase()}.png`.toString()}
					alt={location}
				/>
			</figure>

			<h2 className={styles.title}>{title}</h2>
			<p className={styles.location}>{location}</p>
			<p className={styles.content}>{content}</p>

			<Button onClick={() => navigate(`/explore/${location.toLowerCase()}`)}>
				{cardComponentConstant.buttonText}
			</Button>
		</article>
	);
};

Card.prototype = {
	title: PropTypes.string,
	location: PropTypes.string,
	content: PropTypes.string,
};

export default Card;
