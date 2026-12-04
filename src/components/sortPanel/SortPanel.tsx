import Link from "next/link";
const sortOptions = [
    { value: "vote_average.desc", label: "Highest rating  (5★)" },
    { value: "popularity.desc", label: "Most popular" },
    { value: "primary_release_date.desc", label: "Newest" },
    { value: "primary_release_date.asc", label: "Oldest" },
];
export const SortPanel = ({ currentGenre }: { currentGenre: string }) => {
    const createSortUrl = (sortBy: string) => {
        const urlParams = new URLSearchParams();
        urlParams.set("sort_by", sortBy);
        if (currentGenre) urlParams.set("genre", currentGenre);
        urlParams.set("page", "1");
        return `/?${urlParams.toString()}`;
    };
    return (
        <div>
            <span>Sort by:</span>
            {sortOptions.map((option) => (
                <Link key={option.value} href={createSortUrl(option.value)}>{option.label}</Link>
            ))}
        </div>
    );
};
