import {FC} from "react";
import {MovieType} from "@/src/models/MovieType";

export const Movie:FC<MovieType> = ({id,title,genre_ids}) => {
    return (
        <div><h1>{title}{id}</h1>
        <div>{genre_ids.map((genre,index)=><p key={index}>{genre}</p>)}</div>
        </div>
    );
};
