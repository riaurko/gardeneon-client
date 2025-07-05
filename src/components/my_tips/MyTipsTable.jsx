import MyTipRow from "./MyTipRow";
import TipsTableHead from "../browse_tips/TipsTableHead";

const MyTipsTable = ({ data }) => {
	return (
		<div className="hidden lg:flex flex-col border-y border-y-dark/10 dark:border-y-light/10">
			<TipsTableHead />
			{data.map((tip) => (
				<MyTipRow
					key={tip._id}
					data={tip}
				/>
			))}
		</div>
	);
};

export default MyTipsTable;
