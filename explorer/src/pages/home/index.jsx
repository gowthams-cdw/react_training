import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
	Button,
	Card,
	ContactUs,
	Dropdown,
	Header,
	HeadingSubHeading,
	Image,
} from "@/components";
import { homePageConstant, routesConstant } from "@/constants";
import { useLocations } from "@/context";
import styles from "./index.module.css";

const Home = () => {
	const navigate = useNavigate();

	const { locations } = useLocations();
	const [selectedLocation, setSelectedLocation] = useState(null);

	return (
		<>
			{/* header */}
			<Header />

			{/* main */}
			<main className={styles.main}>
				{/* left */}
				<div className={styles.mainContent}>
					<p className={styles.mainContentWelcome}>
						{homePageConstant.mainWelcome}
					</p>
					<h1 className={styles.mainContentTitle}>
						{homePageConstant.mainTitle}{" "}
						<span className={styles.mainContentTitleHighlight}>
							{homePageConstant.mainTitleHighlight}
						</span>
					</h1>

					<div className={styles.mainDropdownContainer}>
						<Dropdown
							options={locations.map((location) => ({
								label: location.city.toUpperCase(),
								value: location.city,
							}))}
							onChange={(value) => setSelectedLocation(value)}
							onEnter={(val) => {
								if (!val) return;
								navigate(
									`${routesConstant.explore}/${selectedLocation.toLowerCase()}`,
								);
							}}
						/>
					</div>

					<Button
						onClick={() => {
							navigate(
								`${routesConstant.explore}/${selectedLocation.toLowerCase()}`,
							);
						}}
						disabled={!selectedLocation}
					>
						{homePageConstant.exploreButton}
					</Button>
				</div>

				{/* right */}
				<figure className={styles.mainImgContainer}>
					<Image
						src={homePageConstant.coverImgSrc}
						alt={homePageConstant.coverImgAlt}
					/>
				</figure>
			</main>

			{/* locations */}
			<div className={styles.locationContainer}>
				{/* heading with subheading */}
				<HeadingSubHeading
					heading={homePageConstant.locationsHeading}
					subHeading={homePageConstant.locationsSubHeading}
				/>

				<div className={styles.cardsContainer}>
					{locations.length > 0 &&
						locations.map((location) => (
							<div key={location.city} className={styles.cardContainer}>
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
			{locations && <ContactUs locations={locations} />}
		</>
	);
};

export default Home;
