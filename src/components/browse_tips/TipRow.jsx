import { Link } from "react-router";

const TipRow = ({ data }) => {
	const { _id, image_url, title, category } = data;
	return (
		<div className="p-3 grid grid-cols-5 items-center text-lg border-t border-t-dark/10 dark:border-t-light/10">
			<div className="size-24 overflow-hidden rounded-md">
				<img
					src={image_url}
					alt={title}
					className="size-full object-cover object-center rounded-md hover:scale-115 transition-transform"
				/>
			</div>
			<p
				className="col-span-2 truncate"
				title={title}
			>
				{title}
			</p>
			<p>{category}</p>
			<Link to={`/tip/details/${_id}`}>
				<button
					type="button"
					className="p-2 bg-primary border border-primary text-light font-medium rounded-lg cursor-pointer"
				>
					👁️
				</button>
			</Link>
		</div>
	);
};

export default TipRow;
