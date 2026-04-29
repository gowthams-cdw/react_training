import { useNavigate } from "react-router-dom";
import { notFoundPageConstant } from "@/constants";
import styles from "./index.module.css";

const NotFound = () => {
	const navigate = useNavigate();

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>{notFoundPageConstant.title}</h1>
			<p className={styles.message}>{notFoundPageConstant.content}</p>
			<button
				className={styles.button}
				onClick={() => navigate("/", { replace: true })}
			>
				{notFoundPageConstant.btnText}
			</button>
		</div>
	);
};

export default NotFound;
