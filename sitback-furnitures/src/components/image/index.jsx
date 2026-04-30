import PropTypes from "prop-types";
import { FallbackImage } from "@/assets";
import styles from "./index.module.css";

const Image = ({ src, alt }) => {
	return (
		<img
			src={src}
			alt={alt}
			className={styles.image}
			onError={(e) => {
				e.target.src = FallbackImage;
			}}
		/>
	);
};

Image.protoTypes = {
	src: PropTypes.string.isRequired,
	alt: PropTypes.string.isRequired,
};

export default Image;
