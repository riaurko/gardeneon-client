import { ThumbsUpIcon } from "lucide-react";
import { useState } from "react";
import { useLoaderData, useParams } from "react-router";

const TipDetailsLayout = () => {
	const tipsData = useLoaderData();
	const tipId = useParams().id;
	const tip = tipsData.find((tipData) => tipData._id === tipId);
	const [isLiked, setIsLiked] = useState(false);
	const { _id, image_url, title, category, plant_type, difficulty, description, likes } = tip;
	const handleLike = () => {
		setIsLiked(!isLiked);
		const updatedTip = {
			...tip,
			...(!isLiked ? { likes: likes + 1 } : { likes: likes }),
		};
		delete updatedTip._id;
		fetch(`http://localhost:5100/tips/update/${_id}`, {
			method: "PUT",
			headers: {
				"content-type": "application/json",
			},
			body: JSON.stringify(updatedTip),
		})
			.then((res) => res.json())
			.then((data) => {
				console.log(isLiked ? "Liked" : "Disliked");
			});
	};
	return (
		<section className="grid grid-cols-4 lg:grid-cols-12 gap-6 max-w-4xl mx-auto max-lg:p-4">
			<div className="max-lg:aspect-[12/9] col-span-4 bg-gradient-to-br from-green-500/75 via-primary/75 to-green-800/75 p-px rounded-3xl">
				<img
					src={image_url}
					alt="Thumbnail Image"
					title="Thumbnail"
					className="w-full h-full aspect-square object-cover object-center rounded-3xl"
				/>
			</div>
			<div className="flex flex-col justify-center gap-y-6 col-span-4 lg:col-span-8 border border-dark/10 bg-stone-50 dark:bg-stone-800 dark:border-light/10 rounded-3xl p-6">
				<h3
					title="Title"
					className="text-2xl lg:text-3xl font-bold"
				>
					{title}
				</h3>
				<div className="flex justify-between gap-y-2 text-lg font-medium">
					<p title="Category">🏷️ {category}</p>
					<p title="Plant Type">🌱 {plant_type}</p>
					<p title="Difficulty">🎚️ {difficulty}</p>
				</div>
				<p className="text-lg">{description}</p>
				<button
					type="button"
					className="w-fit self-end px-3 py-1 flex items-center gap-x-2 bg-primary text-light hover:bg-primary/90 text-xl font-medium rounded-full cursor-pointer"
					onClick={handleLike}
				>
					<ThumbsUpIcon
						size={22}
						className={isLiked && "fill-light stroke-stone-600"}
					/>
					{isLiked ? likes + 1 : likes}
				</button>
			</div>
		</section>
	);
};

export default TipDetailsLayout;
