export type MovieType={
    adult: boolean,
    backdrop_path: string | null,
    genre_ids:number[],
    id: number,
    title: string,
    original_language: string,
    original_title:string,
    overview:string,
    popularity: number,
    poster_path:string |null,
    release_date:string,
    softcore:boolean,
    video:boolean,
    vote_average:number,
    vote_count: number
}
export type MoviesResponseType ={
    page: number;
    results: MovieType[];
    total_pages: number;
    total_results: number;
}

export type GenreType ={
    id: number;
    name: string;
}
export interface MovieDetailsType extends MovieType {
    genres: GenreType[];
    runtime: number;
    tagline: string;
    status: string;
}
