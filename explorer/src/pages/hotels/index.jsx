import { ContactUs, Header } from "@/components";
import { hotelsPageConstant } from "@/constants";

const Hotels = () => {
	return (
		<>
			<Header />

			<p>{hotelsPageConstant.mainText}</p>

			<ContactUs />
		</>
	);
};

export default Hotels;
