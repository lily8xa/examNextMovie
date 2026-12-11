import {Movie} from "@/src/components/movie/Movie";
import {getGenres, getMovies, searchByName} from "@/src/servise/api.servise";
import {Pagination} from "@/src/components/pagination/Pagination";
import {SortPanel} from "@/src/components/sortPanel/SortPanel";
import {MovieType} from "@/src/models/MovieType";
import './Movies.css'

export interface HomeProps {
    searchParams: Promise<{
        page?: string;
        sort_by?: string;
        genre?: string;
        query?: string
    }>;
}
export default async function Home({ searchParams }: HomeProps) {
    const params = await searchParams;
    const currentPage = Number(params.page) || 1;
    const currentSort = params.sort_by || "vote_average.desc";
    const currentGenre = params.genre || "";
    const currentQuery = params.query || "";
    const urlParams = new URLSearchParams();
    if (params.page) urlParams.set("page", params.page);
    if (params.sort_by) urlParams.set("sort_by", params.sort_by);
    if (params.genre) urlParams.set("genre", params.genre);
    if (params.query) urlParams.set("query", params.query);
    const queryString = urlParams.toString();

    const [moviesData, genres] = await Promise.all([currentQuery ? searchByName(currentQuery, String(currentPage)):
        getMovies(String(currentPage), currentSort, currentGenre),
        getGenres(),
    ]);
    return (
        <div className={'main-mov'}>
            <SortPanel currentGenre={currentGenre} />
            <div className={'section-movie'}>
                {moviesData.results.length > 0 ? (moviesData.results.map((movie: MovieType) => (
                        <Movie key={movie.id}{...movie} allGenres={genres} queryString={queryString}/>))) : (<p className={'loading'}>No movies found for "{currentQuery}"</p>)}
            </div>
            <Pagination currentPage={currentPage} totalPages={moviesData.total_pages} currentSort={currentSort} currentGenre={currentGenre} currentQuery={currentQuery}/>
        </div>
    );
}
