import PropTypes from "prop-types";
import styles from "./index.module.css";

const Button = ({ onClick, children, disabled = false, type = "button" }) => {
	return (
		<button
			onClick={onClick}
			type={type}
			disabled={disabled}
			className={styles.button}
		>
			{children}
		</button>
	);
};

Button.prototype = {
	onClick: PropTypes.func,
	children: PropTypes.node.isRequired,
	disabled: PropTypes.bool,
	type: PropTypes.string,
};

export default Button;
