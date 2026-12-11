import {FC} from "react";
import {GenreType, MovieType} from "@/src/models/MovieType";
import {PosterPreview} from "@/src/components/posterPreview/PosterPreview";
import {Genres} from "@/src/components/genres/Genres";
import {StarsRating} from "@/src/components/starsReting/StarsRating";
import Link from "next/link";
import './Movie.css'
interface MovieCardProps extends MovieType {
    allGenres: GenreType[];
    queryString?:string;
}

export const Movie:FC<MovieCardProps> =
    ({id,title,genre_ids,poster_path,allGenres,vote_average,release_date,queryString}) => {
        const href = queryString ? `/movie/${id}?${queryString}` : `/movie/${id}`;
    return (
        <div className={'main-m'}><Link href={href}>
            <PosterPreview title={title} posterPath={poster_path}/>
            <StarsRating rating={vote_average}/>
            <h1>{title}</h1>
            <p>Release-{release_date}</p>
        <div>Genres: <Genres genreIds={genre_ids} allGenres={allGenres}/></div></Link>
        </div>
    );
};
