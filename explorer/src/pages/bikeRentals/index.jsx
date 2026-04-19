import { ContactUs, Header } from "@/components";
import { bikeRentalsPageConstant } from "@/constants";

const BikeRentals = () => {
	return (
		<>
			<Header />

			<p>{bikeRentalsPageConstant.mainText}</p>

			<ContactUs />
		</>
	);
};

export default BikeRentals;
