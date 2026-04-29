import { ContactUs, Header } from "@/components";
import { hotelsPageConstant } from "@/constants";
import { useLocations } from "@/context";

const Hotels = () => {
	const { locations } = useLocations();

	return (
		<>
			<Header />

			<p>{hotelsPageConstant.mainText}</p>

			{locations && <ContactUs locations={locations} />}
		</>
	);
};

export default Hotels;
