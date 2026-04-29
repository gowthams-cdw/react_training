import { ContactUs, Header } from "@/components";
import { bikeRentalsPageConstant } from "@/constants";
import { useLocations } from "@/context";

const BikeRentals = () => {
	const { locations } = useLocations();

	return (
		<>
			<Header />

			<p>{bikeRentalsPageConstant.mainText}</p>

			<ContactUs locations={locations} />
		</>
	);
};

export default BikeRentals;
