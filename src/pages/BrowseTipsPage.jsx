import { Zoom } from "react-awesome-reveal";
import TipsTable from "../components/browse_tips/TipsTable";
import Filter from "../components/browse_tips/Filter";
import { useEffect, useState } from "react";
import TipCard from "../components/browse_tips/TipCard";

const BrowseTipsPage = () => {
	const [filteredTips, setFilteredTips] = useState([]);
	useEffect(() => {
		fetch("http://localhost:5100/tips?visibility=Public")
			.then((res) => res.json())
			.then((data) => setFilteredTips(data));
	}, []);
	return (
		<main className="max-w-sm md:max-w-md lg:max-w-4xl xl:max-w-5xl 2xl:max-w-[96rem] mx-auto pt-12">
			<h2 className="text-3xl md:text-4xl font-bold text-center uppercase text-primary mb-12">
				📖 Browse Tips
			</h2>
			<Filter setFilteredTips={setFilteredTips} />
			<Zoom duration={700}>
				<TipsTable data={filteredTips} />
				<div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-y-4">
					{filteredTips.map((tip) => (
						<TipCard
							key={tip._id}
							data={tip}
						/>
					))}
				</div>
			</Zoom>
		</main>
	);
};

export default BrowseTipsPage;
