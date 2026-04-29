import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
	Card,
	ContactUs,
	Header,
	HeadingSubHeading,
	Image,
} from "@/components";
import { explorerPageConstant } from "@/constants";
import { useLocations } from "@/context";
import { fetchLocationWeather } from "../../services";
import styles from "./index.module.css";

const Explore = () => {
	const navigate = useNavigate();

	const { placeId } = useParams();
	const capitalizedPlaceId = placeId.charAt(0).toUpperCase() + placeId.slice(1);

	const { locations, isLoading } = useLocations();
	const [temperature, setTemperature] = useState();
	const [locationDataMap, setLocationDataMap] = useState({});
	const [pageLocation, setPageLocation] = useState(null);

	// to scroll to top of the page
	useEffect(() => {
		window.scrollTo(0, 0);
	}, [placeId]);

	useEffect(() => {
		// guard returns
		if (isLoading || locations.length === 0) return;

		const setInitialData = async () => {
			// modify data for easy access
			const dataMap = locations.reduce((acc, location) => {
				acc[location.city.toLowerCase()] = location;
				return acc;
			}, {});

			setLocationDataMap(dataMap);

			const currentLocation = dataMap[placeId.toLowerCase()];
			const locationWeatherDetails = await fetchLocationWeather(placeId);

			// if current location not found in the map redirect to not found page
			if (
				!currentLocation ||
				!locationWeatherDetails ||
				!locationWeatherDetails.data ||
				!locationWeatherDetails.data.main
			) {
				navigate("/not-found");
				return;
			}

			setPageLocation(currentLocation);
			setTemperature(parseInt(locationWeatherDetails.data.main.temp));
		};

		setInitialData();
	}, [locations, isLoading, placeId, navigate]);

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
								{temperature}
								<span className={styles.degree}>°</span>C
							</div>
						</div>

						<figure className={styles.mainImgContainer}>
							<Image
								src={`/assets/${placeId.toLowerCase()}.png`}
								alt={`${placeId} img`}
							/>
						</figure>
					</main>

					{/* full description */}
					<div className={styles.fullDescriptionContainer}>
						<p className={styles.fullDescription}>
							{pageLocation.fullDescription.split("\\n").map((line, index) => (
								<span key={`${line}-${index}`}>
									{line}
									{index !==
										pageLocation.fullDescription.split("\\n").length - 1 && (
										<span className={styles.lineBreak}></span>
									)}
								</span>
							))}
						</p>
					</div>

					<div className={styles.locationContainer}>
						<HeadingSubHeading
							heading={explorerPageConstant.similarDestHeading}
							subHeading={`${explorerPageConstant.similarDestSubHeading} ${capitalizedPlaceId}`}
						/>

						<div className={styles.cardsContainer}>
							{pageLocation &&
								pageLocation["relatedPlaces"].map((location) => {
									const locationDetail =
										locationDataMap[location.toLowerCase()];
									return (
										<div
											key={locationDetail.city}
											className={styles.cardContainer}
										>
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
					{locations && <ContactUs locations={locations} />}
				</>
			)}
		</>
	);
};

export default Explore;
