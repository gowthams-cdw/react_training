import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import {
	Button,
	Dropdown,
	HeadingSubHeading,
	Input,
	LabelInput,
} from "@/components";
import { contactUsComponentConstant, inputsConstant } from "@/constants";
import styles from "./index.module.css";

const ContactUs = ({ locations }) => {
	const [userData, setUserData] = useState({
		name: "",
		homeTown: "",
		desiredLocation: "",
		contactNumber: "",
	});
	const [message, setMessage] = useState("");

	// remove messages after 3 seconds
	useEffect(() => {
		if (message) {
			const timer = setTimeout(() => setMessage(""), 3000);
			return () => clearTimeout(timer);
		}
	}, [message]);

	const handleSubmit = () => {
		if (
			!userData.name ||
			!userData.homeTown ||
			!userData.desiredLocation ||
			!userData.contactNumber
		) {
			setMessage(contactUsComponentConstant.missingDetailMessage);
			return;
		} else if (userData.name.length < 8 || !/^[A-Za-z]+$/.test(userData.name)) {
			setMessage(contactUsComponentConstant.invalidNameMessage);
			return;
		} else if (!/^[6-9]\d{9}$/.test(userData.contactNumber)) {
			setMessage(contactUsComponentConstant.invalidContactMessage);
			return;
		}

		setMessage(contactUsComponentConstant.successMessage);
	};

	return (
		<footer className={styles.wrapper}>
			<div className={styles.container}>
				{/* heading with subheading */}
				<HeadingSubHeading
					heading={contactUsComponentConstant.heading}
					subHeading={contactUsComponentConstant.subHeading}
				/>

				{/* inputs container */}
				<div className={styles.inputsContainer}>
					{/* individual inputs */}
					<LabelInput
						htmlFor={contactUsComponentConstant.nameIdentifier}
						label={contactUsComponentConstant.nameLabel}
					>
						<Input
							type={inputsConstant.type.text}
							id={contactUsComponentConstant.nameIdentifier}
							name={contactUsComponentConstant.nameIdentifier}
							onChange={(val) =>
								setUserData((prevData) => ({
									...prevData,
									name: val,
								}))
							}
						/>
					</LabelInput>

					{/* individual inputs */}
					<LabelInput
						htmlFor={contactUsComponentConstant.homeTownIdentifier}
						label={contactUsComponentConstant.homeTownLabel}
					>
						<Dropdown
							options={locations.map((location) => ({
								label: location.city.toUpperCase(),
								value: location.city,
							}))}
							onChange={(value) =>
								setUserData((prevData) => ({ ...prevData, homeTown: value }))
							}
							transparentBg
						/>
					</LabelInput>

					{/* individual inputs */}
					<LabelInput
						htmlFor={contactUsComponentConstant.desireLocationIdentifier}
						label={contactUsComponentConstant.desiredLocationLabel}
					>
						<Dropdown
							options={locations.map((location) => ({
								label: location.city.toUpperCase(),
								value: location.city,
							}))}
							onChange={(value) =>
								setUserData((prevData) => ({
									...prevData,
									desiredLocation: value,
								}))
							}
							transparentBg
						/>
					</LabelInput>

					{/* individual inputs */}
					<LabelInput
						htmlFor={contactUsComponentConstant.contactNumberIdentifier}
						label={contactUsComponentConstant.contactNumberLabel}
					>
						<Input
							type={inputsConstant.type.tel}
							id={contactUsComponentConstant.contactNumberIdentifier}
							name={contactUsComponentConstant.contactNumberIdentifier}
							onChange={(val) =>
								setUserData((prevData) => ({
									...prevData,
									contactNumber: val,
								}))
							}
						/>
					</LabelInput>
				</div>

				{/* submit button */}
				<Button onClick={handleSubmit}>
					{contactUsComponentConstant.submitButton}
				</Button>

				{/* toast */}
				{message === "success" ? (
					<div className={styles.toastContainer}>
						<p className={styles.toast}>
							{contactUsComponentConstant.thankYou}{" "}
							<span className={styles.toastHighlight}>{userData.name}</span>{" "}
							{contactUsComponentConstant.messageText}{" "}
							<span className={styles.toastHighlight}>{userData.homeTown}</span>{" "}
							{contactUsComponentConstant.toText}{" "}
							<span className={styles.toastHighlight}>
								{userData.desiredLocation}
							</span>
							.
						</p>
					</div>
				) : (
					message && (
						<div className={styles.toastContainer}>
							<p className={styles.toast}>{message}</p>
						</div>
					)
				)}
			</div>
		</footer>
	);
};

ContactUs.propTypes = {
	locations: PropTypes.arrayOf(
		PropTypes.shape({
			place: PropTypes.string,
			city: PropTypes.string.isRequired,
			shortDescription: PropTypes.string,
			fullDescription: PropTypes.string,
			relatedPlaces: PropTypes.arrayOf(PropTypes.string),
		}),
	).isRequired,
};

export default ContactUs;
