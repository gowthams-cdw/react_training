import PropTypes from "prop-types";
import styles from "./index.module.css";

const LabelInput = ({ label, identifier, children }) => {
	return (
		<>
			<label htmlFor={identifier} className={styles.label}>
				{label}
			</label>

			{children}
		</>
	);
};

LabelInput.prototypes = {
	label: PropTypes.string.isRequired,
	identifier: PropTypes.string.isRequired,
	children: PropTypes.node.isRequired,
};

export default LabelInput;
