import PropTypes from "prop-types";
import styles from "./index.module.css";

const Image = ({ src, alt }) => {
	return (
		<img
			src={src}
			alt={alt}
			className={styles.img}
			onError={(e) => {
				e.target.src = "/fallbackImage.png";
			}}
		/>
	);
};

Image.prototype = {
	src: PropTypes.string.isRequired,
	alt: PropTypes.string.isRequired,
};

export default Image;
