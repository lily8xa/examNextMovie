import {FC} from "react";
import {MovieDetailsType} from "@/src/models/MovieType";
import {PosterPreview} from "@/src/components/posterPreview/PosterPreview";
import Link from "next/link";
import {StarsRating} from "@/src/components/starsReting/StarsRating";
import './MovieDetailsPage.css'
type Props = MovieDetailsType & {
    backUrl: string;
};

const MovieDetailsPage:FC<Props> = async ({backUrl,overview,title,backdrop_path,release_date,original_language,tagline,genres,vote_average,runtime}) => {
    return (
        <div className={'details-movie'}>
            <div><Link href={backUrl}>← Back</Link>
            <PosterPreview title={title} posterPath={backdrop_path}/>
            <StarsRating rating={vote_average} />
            <div>
                <strong>Genres: </strong>
                {genres.map((genre) => genre.name).join(", ")}
            </div>
        </div>
            <div><h1>{title}</h1>
                <p>Release: {release_date}</p>
                <p>Original language: {original_language}</p>
                <h3>#{tagline}</h3>
                <p>Runtime: {runtime} min</p>
                <h2>{overview}</h2>
            </div>
        </div>
    );
};
export default MovieDetailsPage;
