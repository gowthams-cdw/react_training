import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, Card, ContactUs, Dropdown, Header } from "@/components";
import { fetchAllLocations } from "@/services/locationServices";
import styles from "./index.module.css";

const Home = () => {
	const navigate = useNavigate();

	const [locations, setLocations] = useState([]);
	const [selectedLocation, setSelectedLocation] = useState(null);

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

	return (
		<>
			{/* header */}
			<Header />

			{/* main */}
			<main className={styles.main}>
				{/* left */}
				<div className={styles.mainContent}>
					<p className={styles.mainContentWelcome}>WELCOME TO EXPLORER</p>
					<h1 className={styles.mainContentTitle}>
						Your Adventure Travel Expert in the{" "}
						<span className={styles.mainContentTitleHighlight}>SOUTH</span>
					</h1>

					<div className={styles.mainDropdownContainer}>
						<Dropdown
							options={locations.map((location) => ({
								label: location.city.toUpperCase(),
								value: location.city,
							}))}
							onChange={(value) => setSelectedLocation(value)}
						/>
					</div>

					<Button
						onClick={() => {
							navigate(`/explore/${selectedLocation}`);
						}}
						disabled={!selectedLocation}
					>
						EXPLORE
					</Button>
				</div>

				{/* right */}
				<figure className={styles.mainImgContainer}>
					<img
						src="src/assets/cover.png"
						alt="main cover img"
						className={styles.mainImg}
					/>
				</figure>
			</main>

			{/* locations */}
			<div className={styles.locationContainer}>
				<h2 className={styles.locationContainerTitle}>Destinations</h2>
				<p className={styles.locationContainerContent}>
					Just for you. Because you and your bike are special to us!
				</p>

				<div className={styles.cardsContainer}>
					{locations.length > 0 &&
						locations.map((location) => (
							<div className={styles.cardContainer}>
								<Card
									key={location.place}
									title={location.place}
									location={location.city}
									content={location.shortDescription}
								/>
							</div>
						))}
				</div>
			</div>

			{/* contact us */}
			<ContactUs />
		</>
	);
};

export default Home;
