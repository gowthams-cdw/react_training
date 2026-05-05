import { useState } from "react";
import { FaCaretDown } from "react-icons/fa";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { headerConstants, routesConstants } from "@/constants";
import { useAuth } from "@/context";
import styles from "./index.module.css";

const Header = () => {
	const navigate = useNavigate();
	const { loggedInUser, logOut } = useAuth();
	const [isProfileClicked, setIsProfileClicked] = useState(false);

	return (
		<header className={styles.headerContainer}>
			{/* logo */}
			<Link to={routesConstants.home} className={styles.logoName}>
				{headerConstants.logoName}
			</Link>

			{/* links */}
			<div className={styles.navLinks}>
				{headerConstants.navLinks.map((link) => {
					return (
						<NavLink
							key={link.label}
							to={link.to}
							className={`${styles.navLink}`}
						>
							{({ isActive }) => (
								<>
									{link.label}
									{isActive && <span className={styles.underline}></span>}
								</>
							)}
						</NavLink>
					);
				})}
			</div>

			{/* profile section */}
			<span
				className={styles.loggedInUser}
				onClick={() => {
					if (!loggedInUser) navigate(routesConstants.login);
					setIsProfileClicked(true);
				}}
			>
				{loggedInUser ? loggedInUser : headerConstants.login}
				<span className={styles.caretDownIcon}>
					{loggedInUser && <FaCaretDown />}
				</span>

				{/* log out dropdown */}
				{loggedInUser && isProfileClicked && (
					<div
						className={styles.menu}
						onClick={() => {
							logOut();
							setIsProfileClicked(false);
						}}
					>
						{headerConstants.logoutContent}
					</div>
				)}
			</span>
		</header>
	);
};

export default Header;
