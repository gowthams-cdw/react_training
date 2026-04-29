import { Link, NavLink } from "react-router-dom";
import { Image } from "@/components";
import { headerComponentConstant } from "@/constants";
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
					<Image
						src={headerComponentConstant.logoSrc}
						alt={headerComponentConstant.logoAlt}
					/>
				</figure>
			</Link>

			{/* nav links */}
			<nav className={styles.headerLinks}>
				{/* links */}
				{headerComponentConstant.navLinks.map((navLink) => (
					<NavLink
						key={navLink.link}
						to={navLink.link}
						className={({ isActive }) =>
							`${styles.headerLink} ${isActive && styles.headerLinkActive}`
						}
					>
						{navLink.text}
					</NavLink>
				))}
			</nav>
		</header>
	);
};

export default Header;
