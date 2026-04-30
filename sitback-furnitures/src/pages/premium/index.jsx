import { Header } from "@/components";
import { premiumPageConstants } from "@/constants";
import styles from "./index.module.css";

const Premium = () => {
	return (
		<>
			<Header />

			<main className={styles.mainContainer}>
				<div className={styles.contentContainerWrapper}>
					<div className={styles.contentContainer}>
						<h1 className={styles.tagLine}>{premiumPageConstants.tagLine}</h1>
						<p className={styles.comingSoon}>
							{premiumPageConstants.comingSoon}
						</p>
					</div>
				</div>
			</main>
		</>
	);
};

export default Premium;
