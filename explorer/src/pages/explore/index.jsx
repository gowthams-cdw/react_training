import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, ContactUs, Header } from "@/components";
import { fetchAllLocations } from "@/services/locationServices";
import styles from "./index.module.css";

const Explore = () => {
	const navigate = useNavigate();

	const { placeId } = useParams();
	const capitalizedPlaceId = placeId.charAt(0).toUpperCase() + placeId.slice(1);

	const [locations, setLocations] = useState({});

	useEffect(() => {
		const fetchLocations = async () => {
			try {
				const response = await fetchAllLocations();
				const locationData = response.data.reduce((acc, location) => {
					acc[location.city.toLowerCase()] = location;
					return acc;
				}, {});
				setLocations(locationData);
			} catch (error) {
				console.error("Error fetching locations:", error);
				navigate("/not-found");
			}
		};

		fetchLocations();
	}, []);
	const pageLocation = locations[placeId.toLowerCase()];

	if (!pageLocation) {
		navigate("/not-found");
	}

	return (
		<>
			{/* conditional rendering */}
			{pageLocation && (
				<>
					{/* header */}
					<Header />

					<main className={styles.main}>
						<div className={styles.mainContent}>
							<p className={styles.mainContentPlace}>{capitalizedPlaceId}</p>

							<h1 className={styles.maincontentDesc}>{pageLocation.place}</h1>

							<div className={styles.mainTemperature}>
								32<span className={styles.degree}>°</span>C
							</div>
						</div>

						<figure className={styles.mainImgContainer}>
							<img
								src={`/src/assets/${placeId.toLowerCase()}.png`}
								alt={`${placeId} img`}
								className={styles.mainImg}
							/>
						</figure>
					</main>

					{/* full description */}
					<div className={styles.fullDescriptionContainer}>
						<p className={styles.fullDescription}>
							{pageLocation.fullDescription.split("\\n").map((line, index) => (
								<span key={index}>
									{line}
									{index !==
										pageLocation.fullDescription.split("\\n").length - 1 && (
										<div className={styles.lineBreak}></div>
									)}
								</span>
							))}
						</p>
					</div>

					<div className={styles.locationContainer}>
						<h2 className={styles.locationContainerTitle}>
							Similar Destinations
						</h2>
						<p className={styles.locationContainerContent}>
							Because you liked {capitalizedPlaceId}
						</p>

						<div className={styles.cardsContainer}>
							{pageLocation &&
								pageLocation["relatedPlaces"].map((location) => {
									const locationDetail = locations[location.toLowerCase()];
									return (
										<div className={styles.cardContainer}>
											<Card
												key={locationDetail.place}
												title={locationDetail.place}
												location={locationDetail.city}
												content={locationDetail.shortDescription}
											/>
										</div>
									);
								})}
						</div>
					</div>

					{/* contact us */}
					<ContactUs />
				</>
			)}
		</>
	);
};

export default Explore;
