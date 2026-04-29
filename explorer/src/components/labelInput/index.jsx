import PropTypes from "prop-types";
import styles from "./index.module.css";

const LabelInput = ({ label, htmlFor, children }) => {
	return (
		<div className={styles.inputContainer}>
			<label htmlFor={htmlFor} className={styles.label}>
				{label}
			</label>

			{children}
		</div>
	);
};

LabelInput.propTypes = {
	label: PropTypes.string.isRequired,
	htmlFor: PropTypes.string.isRequired,
	children: PropTypes.node.isRequired,
};

export default LabelInput;
