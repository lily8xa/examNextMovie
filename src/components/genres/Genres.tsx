import {GenreType} from "@/src/models/MovieType";
import './Genres.css'

interface GenreBadgeProps {
    genreIds: number[];
    allGenres: GenreType[];
}
export const Genres = ({ genreIds, allGenres }: GenreBadgeProps) => {
        const movieGenres = allGenres
            .filter((genre) => genreIds.includes(genre.id))
            .map((genre) => genre.name)
            .join(", ");
    return (
        <div><span>{movieGenres || "no genre name"}</span></div>
    );
};
