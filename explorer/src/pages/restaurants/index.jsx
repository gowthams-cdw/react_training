import { ContactUs, Header } from "@/components";
import { restaurantsPageConstant } from "@/constants";

const Restaurants = () => {
	return (
		<>
			<Header />

			<p>{restaurantsPageConstant.mainText}</p>

			<ContactUs />
		</>
	);
};

export default Restaurants;
