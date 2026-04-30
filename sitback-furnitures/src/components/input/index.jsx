import PropTypes from "prop-types";
import { inputsConstants } from "@/constants";
import styles from "./index.module.css";

const Input = ({
	type = inputsConstants.type.text,
	placeholder = "",
	name,
	id,
	onChange = () => {},
	transparentBg = false,
	disabled = false,
	...rest
}) => {
	return (
		<input
			type={type}
			placeholder={placeholder}
			name={name}
			id={id}
			className={`${styles.input} ${transparentBg ? styles.transparentBg : ""}`}
			disabled={disabled}
			onChange={onChange}
			{...rest}
		/>
	);
};

Input.protoTypes = {
	type: PropTypes.string,
	name: PropTypes.string.isRequired,
	id: PropTypes.string.isRequired,
	onChange: PropTypes.func,
	transparentBg: PropTypes.bool,
	disabled: PropTypes.bool,
};

export default Input;
