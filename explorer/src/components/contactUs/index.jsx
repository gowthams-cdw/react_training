import { useEffect, useState } from "react";
import { Button, Dropdown } from "@/components";
import { fetchAllLocations } from "@/services/locationServices";
import styles from "./index.module.css";

const ContactUs = () => {
	const [locations, setLocations] = useState([]);
	const [userData, setUserData] = useState({
		name: "",
		homeTown: "",
		desiredLocation: "",
		contactNumber: "",
	});
	const [message, setMessage] = useState("");

	useEffect(() => {
		const fetchLocations = async () => {
			try {
				const response = await fetchAllLocations();
				setLocations(response.data);
			} catch (error) {
				console.error("Error fetching locations:", error);
			}
		};
		fetchLocations();
	}, []);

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
			setMessage("Please fill in all fields before submitting.");
			setMessage("failure");
			return;
		}

		setMessage("success");
	};

	return (
		<footer className={styles.wrapper}>
			<div className={styles.container}>
				<h2 className={styles.heading}>Contact Us</h2>
				<p className={styles.subHeading}>
					Our Sales Team will reach out to you ASAP!
				</p>

				{/* inputs container */}
				<div className={styles.inputsContainer}>
					{/* individual inputs */}
					<div className={styles.inputContainer}>
						<label htmlFor="name" className={styles.label}>
							Name
						</label>

						<input
							type="text"
							id="name"
							name="name"
							className={styles.input}
							onChange={(e) =>
								setUserData((prevData) => ({
									...prevData,
									name: e.target.value,
								}))
							}
						/>
					</div>

					{/* individual inputs */}
					<div className={styles.inputContainer}>
						<label htmlFor="homeTown" className={styles.label}>
							Your Home Town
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
							Where would you like to go?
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
							Contact Number
						</label>

						<input
							type="tel"
							id="contactNumber"
							name="contactNumber"
							className={styles.input}
							onChange={(e) =>
								setUserData((prevData) => ({
									...prevData,
									contactNumber: e.target.value,
								}))
							}
						/>
					</div>
				</div>

				{/* submit button */}
				<Button onClick={handleSubmit}>SUBMIT INTEREST</Button>

				{/* toast */}
				{message === "success" ? (
					<p className={styles.toast}>
						Thank You{" "}
						<span className={styles.toastHighlight}>{userData.name}</span> for
						expressing your interest in travelling with us. Our Sales team will
						get back with the best packages from{" "}
						<span className={styles.toastHighlight}>{userData.homeTown}</span>{" "}
						to{" "}
						<span className={styles.toastHighlight}>
							{userData.desiredLocation}
						</span>
						.
					</p>
				) : message === "failure" ? (
					<p className={styles.toast}>
						Please fill in all fields before submitting.
					</p>
				) : null}
			</div>
		</footer>
	);
};

export default ContactUs;
