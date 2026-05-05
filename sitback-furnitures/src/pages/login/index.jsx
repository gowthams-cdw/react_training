import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LoginCover } from "@/assets";
import { Button, Image, Input, LabelInput } from "@/components";
import {
	buttonConstants,
	inputsConstants,
	loginConstants,
	routesConstants,
} from "@/constants";
import { useAuth } from "@/context";
import styles from "./index.module.css";

const Login = () => {
	const navigate = useNavigate();
	const [userDetails, setUserDetails] = useState({
		username: "",
		password: "",
	});

	const { login, isLoading } = useAuth();
	const [error, setError] = useState("");
	const handleSubmit = async () => {
		if (!userDetails.username || !userDetails.password) {
			setError(loginConstants.invalidBodyErr);
			return;
		}

		try {
			await login(userDetails.username, userDetails.password);
			navigate(routesConstants.home);
		} catch (error) {
			setError(loginConstants.invalidDetailsErr);
			console.error(`${loginConstants.loginErrorMsg} ${error.message}`);
		}
	};

	return (
		// main section
		<main className={styles.mainContainer}>
			{/* figure to show background image */}
			<figure className={styles.backgroundImgContainer}>
				<Image src={LoginCover} alt={loginConstants.imgAltText} />
			</figure>

			{/* form section */}
			<div className={styles.loginFormContainer}>
				{/* heading */}
				<h1 className={styles.heading}>
					{loginConstants.heading}
					<span className={styles.subHeading}>{loginConstants.subHeading}</span>
				</h1>

				{/* username */}
				<LabelInput
					label={loginConstants.userNameLabel}
					identifier={loginConstants.userNameIdentifier}
				>
					<Input
						type={inputsConstants.type.text}
						name={loginConstants.userNameIdentifier}
						id={loginConstants.userNameIdentifier}
						transparentBg
						onChange={(e) => {
							setUserDetails((prev) => ({ ...prev, username: e.target.value }));
						}}
					/>
				</LabelInput>

				{/* password */}
				<LabelInput
					label={loginConstants.passwordLabel}
					identifier={loginConstants.passwordIdentifier}
				>
					<Input
						type={inputsConstants.type.password}
						name={loginConstants.passwordIdentifier}
						id={loginConstants.passwordIdentifier}
						transparentBg
						onChange={(e) => {
							setUserDetails((prev) => ({ ...prev, password: e.target.value }));
						}}
					/>
				</LabelInput>

				{error && <span className={styles.errorMessage}>{error}</span>}

				{/* submit button */}
				<div className={styles.submitButtonContainer}>
					<Button
						variant={buttonConstants.loginVariant}
						onClick={handleSubmit}
						disabled={
							!userDetails.username || !userDetails.password || isLoading
						}
					>
						{loginConstants.loginBtnText}
					</Button>
				</div>
			</div>
		</main>
	);
};

export default Login;
