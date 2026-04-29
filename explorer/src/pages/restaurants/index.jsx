import { ContactUs, Header } from "@/components";
import { restaurantsPageConstant } from "@/constants";
import { useLocations } from "@/context";

const Restaurants = () => {
	const { locations } = useLocations();

	return (
		<>
			<Header />

			<p>{restaurantsPageConstant.mainText}</p>

			{locations && <ContactUs locations={locations} />}
		</>
	);
};

export default Restaurants;
