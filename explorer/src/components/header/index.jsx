import { Link, NavLink } from "react-router-dom";
import styles from "./index.module.css";

const Header = () => {
	return (
		// header
		<header className={styles.header}>
			{/* navigate to home page */}
			<Link to="/" className={styles.headerLogoLink}>
				{/* figure component for logo */}
				<figure className={styles.headerLogoContainer}>
					{/* logo image */}
					<img
						src="/src/assets/logo.png"
						alt="explorer logo"
						className={styles.headerLogo}
					/>
				</figure>
			</Link>

			{/* nav links */}
			<nav className={styles.headerLinks}>
				{/* link for hotels */}
				<NavLink
					to="/hotels"
					className={({ isActive }) =>
						`${styles.headerLink} ${isActive && styles.headerLinkActive}`
					}
				>
					Hotels
				</NavLink>

				{/* link for bike rentals  */}
				<NavLink
					to="/bike-rentals"
					className={({ isActive }) =>
						`${styles.headerLink} ${isActive && styles.headerLinkActive}`
					}
				>
					Bike Rentals
				</NavLink>

				{/* link for restaurants */}
				<NavLink
					to="/restaurants"
					className={({ isActive }) =>
						`${styles.headerLink} ${isActive && styles.headerLinkActive}`
					}
				>
					Restaurants
				</NavLink>
			</nav>
		</header>
	);
};

export default Header;
