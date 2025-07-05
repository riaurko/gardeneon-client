import { Link } from "react-router";

const TipCard = ({ data }) => {
	const { _id, image_url, title, category } = data;
	return (
		<div className="border border-dark/10 dark:border-light/10 bg-stone-50 dark:bg-stone-800 flex flex-col items-center gap-y-4 p-6 rounded-2xl">
			<div className="w-full aspect-[5/4] overflow-hidden rounded-xl">
				<img
					src={image_url}
					alt={title}
					className="size-full object-cover object-center rounded-xl hover:scale-110 transition-transform"
				/>
			</div>
			<h5
				className="text-center text-xl font-bold line-clamp-1"
				title={title}
			>
				{title}
			</h5>
			<h6 className="text-lg font-medium">
				<span className="font-bold">Category:</span> {category}
			</h6>
			<Link to={`/tip/details/${_id}`}>
				<button
					type="button"
					className="p-2 bg-primary border border-primary text-light font-medium rounded-lg cursor-pointer"
				>
					👁️ View Details
				</button>
			</Link>
		</div>
	);
};

export default TipCard;
