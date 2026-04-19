import { useEffect, useState } from "react";
import { Button, Dropdown, HeadingSubHeading, Input } from "@/components";
import { contactUsComponentConstant } from "@/constants";
import { useLocations } from "@/context";
import styles from "./index.module.css";

const ContactUs = () => {
	const { locations } = useLocations();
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
		} else if (
			userData.contactNumber.length !== 10 ||
			isNaN(Number(userData.contactNumber))
		) {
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
					<div className={styles.inputContainer}>
						<label htmlFor="name" className={styles.label}>
							{contactUsComponentConstant.nameLabel}
						</label>

						<Input
							type="text"
							id="name"
							name="name"
							onChange={(val) =>
								setUserData((prevData) => ({
									...prevData,
									name: val,
								}))
							}
						/>
					</div>

					{/* individual inputs */}
					<div className={styles.inputContainer}>
						<label htmlFor="homeTown" className={styles.label}>
							{contactUsComponentConstant.homeTownLabel}
						</label>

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
					</div>

					{/* individual inputs */}
					<div className={styles.inputContainer}>
						<label htmlFor="desireLocation" className={styles.label}>
							{contactUsComponentConstant.desiredLocationLabel}
						</label>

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
					</div>

					{/* individual inputs */}
					<div className={styles.inputContainer}>
						<label htmlFor="contactNumber" className={styles.label}>
							{contactUsComponentConstant.contactNumberLabel}
						</label>

						<Input
							type="tel"
							id="contactNumber"
							name="contactNumber"
							onChange={(val) =>
								setUserData((prevData) => ({
									...prevData,
									contactNumber: val,
								}))
							}
						/>
					</div>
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

export default ContactUs;
