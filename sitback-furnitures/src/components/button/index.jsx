import PropTypes from "prop-types";
import { buttonConstants, inputsConstants } from "@/constants";
import styles from "./index.module.css";

const Button = ({
	variant,
	type = inputsConstants.type.button,
	onClick = () => {},
	disabled = false,
	children,
	...rest
}) => {
	return (
		<button
			className={`${styles.button} ${styles[variant]}`}
			type={type}
			onClick={onClick}
			disabled={disabled}
			{...rest}
		>
			{children}
		</button>
	);
};

Button.protoTypes = {
	variant: PropTypes.oneOf(buttonConstants.variants),
	type: PropTypes.string,
	onClick: PropTypes.func,
	disabled: PropTypes.bool,
	children: PropTypes.node.isRequired,
};

export default Button;
