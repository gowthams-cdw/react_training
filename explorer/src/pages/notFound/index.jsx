import { useNavigate } from "react-router-dom";
import styles from "./index.module.css";

const NotFound = () => {
	const navigate = useNavigate();

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>404 - Not Found</h1>
			<p className={styles.message}>
				The page you are looking for does not exist.
			</p>
			<button className={styles.button} onClick={() => navigate("/")}>
				Go Home
			</button>
		</div>
	);
};

export default NotFound;
