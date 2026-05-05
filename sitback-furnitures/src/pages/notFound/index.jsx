import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components";
import { notFoundConstants, routesConstants } from "@/constants";
import styles from "./index.module.css";

const NotFound = () => {
	const navigate = useNavigate();

	return (
		<main className={styles.mainContainer}>
			<h1 className={styles.heading}>{notFoundConstants.heading}</h1>

			<Button
				variant="primary"
				onClick={() =>
					navigate(`${routesConstants.categories}/couches`, { replace: true })
				}
			>
				<div className={styles.buttonContent}>
					<FaArrowLeft />

					{notFoundConstants.buttonContent}
				</div>
			</Button>
		</main>
	);
};

export default NotFound;
