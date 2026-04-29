import PropTypes from "prop-types";
import { inputsConstant } from "@/constants";
import styles from "./index.module.css";

const Input = ({
	id,
	name,
	type = inputsConstant.type.text,
	onChange = () => {},
}) => {
	return (
		<input
			type={type}
			id={id}
			name={name}
			className={styles.input}
			onChange={(e) => onChange(e.target.value)}
		/>
	);
};

Input.prototype = {
	id: PropTypes.string,
	name: PropTypes.string,
	type: PropTypes.string,
	onChange: PropTypes.func,
};

export default Input;
