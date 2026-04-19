import PropTypes from "prop-types";
import styles from "./index.module.css";

const HeadingSubHeading = ({ heading, subHeading }) => {
	return (
		<>
			<h2 className={styles.heading}>{heading}</h2>
			<p className={styles.subHeading}>{subHeading}</p>
		</>
	);
};

HeadingSubHeading.prototype = {
	heading: PropTypes.string.isRequired,
	subHeading: PropTypes.string.isRequired,
};

export default HeadingSubHeading;
