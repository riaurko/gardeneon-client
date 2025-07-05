import { Zoom } from "react-awesome-reveal";
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import MyTipsTable from "../components/my_tips/MyTipsTable";
import TipCard from "../components/browse_tips/TipCard";

const MyTipsPage = () => {
	const [tips, setTips] = useState([]);
	const { user } = useAuth();
	useEffect(() => {
		if (user?.email) {
			fetch(`http://localhost:5100/tips?gardener_email=${user?.email}`)
				.then((res) => res.json())
				.then((data) => setTips(data));
		}
	}, [user?.email]);
	return (
		<main className="max-w-sm md:max-w-md lg:max-w-4xl xl:max-w-5xl 2xl:max-w-[96rem] mx-auto pt-12">
			<h2 className="text-3xl md:text-4xl font-bold text-center uppercase text-primary mb-12">
				📖 My Tips
			</h2>
			<Zoom duration={700}>
				<MyTipsTable data={tips} />
				<div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-y-4">
					{tips.map((tip) => (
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

export default MyTipsPage;
