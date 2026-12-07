import {GenreType, MovieDetailsType, MoviesResponseType} from "@/src/models/MovieType";

const baseUrl=process.env.TMDB_BASE_URL
const token=process.env.TMDB_ACCESS_TOKEN
const headers = {
    accept: "application/json",
    Authorization: `Bearer ${token}`,
};
export const getMovies=async (page:string='1',sortBy:string='popularity.desc',genreId?:string):Promise <MoviesResponseType>=>{
    const params=new URLSearchParams({page,sort_by: sortBy});
    if (genreId) {
        params.append("with_genres", genreId);
    }
    const response = await fetch(`${baseUrl}/3/discover/movie?${params.toString()}`, {
        method: "GET",
        headers,
    });
    console.log(response);
    if (!response.ok) {
        throw new Error(`No movies ${response.status}`);
    }
    return await response.json();
};
export const getGenres=async ():Promise<GenreType[]>=>{
    "use cache";
    const response=await fetch(`${baseUrl}/3/genre/movie/list`, {
        method:"GET",
        headers
    })
    if(!response.ok){
        throw new Error(`No genres ${response.status}`);
    }
    const data: { genres: GenreType[] } = await response.json();
    return data.genres;
}
export const getMoviesById=async (id:string):Promise<MovieDetailsType>=>{
    const response=await fetch(`${baseUrl}/3/movie/${id}`, {
        method:"GET",
        headers
    })
    if (!response.ok){
        throw new Error(`No movies ${response.status}`);
    }
    return await response.json();
}
export const searchByName=async (query: string, page: string = "1"):Promise<MoviesResponseType>=>{
    const response=await fetch(`${baseUrl}/3/search/movie?query=${encodeURIComponent(query)}&page=${page}`, {
        method:"GET",
        headers
    })
    if(!response.ok){
        throw new Error(`No movies ${response.status}`);
    }
    return await response.json();
}
