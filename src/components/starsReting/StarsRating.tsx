interface StarsRatingProps {
    rating: number;
}
export const StarsRating = ({ rating }: StarsRatingProps) => {
    const maxStars = 5;
    const filledStars = Math.round(rating / 2);

    return (
        <div title={`Оцінка: ${rating.toFixed(1)} з 10`}>
            <span style={{ color: "#f59e0b", fontSize: "18px" }}>
                {"★".repeat(filledStars)}
                {"☆".repeat(maxStars - filledStars)}
            </span>
            <span style={{ marginLeft: "6px", fontSize: "14px", color: "#555" }}>
                ({rating.toFixed(1)})
            </span>
        </div>
    );
};
