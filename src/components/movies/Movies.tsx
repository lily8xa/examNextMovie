import {Movie} from "@/src/components/movie/Movie";
import {getGenres, getMovies} from "@/src/servise/api.servise";
import {Pagination} from "@/src/components/pagination/Pagination";
import {SortPanel} from "@/src/components/sortPanel/SortPanel";

export interface HomeProps {
    searchParams: Promise<{
        page?: string;
        sort_by?: string;
        genre?: string;
    }>;
}
export default async function Home({ searchParams }: HomeProps) {
    const params = await searchParams;
    const currentPage = Number(params.page) || 1;
    const currentSort = params.sort_by || "vote_average.desc";
    const currentGenre = params.genre || "";

    const [moviesData, genres] = await Promise.all([
        getMovies(String(currentPage), currentSort, currentGenre),
        getGenres(),
    ]);
    return (
        <div>
            <SortPanel currentGenre={currentGenre} />
            <section>
                {moviesData.results.map((movie) =>
                    (<Movie key={movie.id} {...movie} allGenres={genres}/>))}
            </section>
            <Pagination currentPage={currentPage} totalPages={moviesData.total_pages} currentSort={currentSort} currentGenre={currentGenre}/>
        </div>
    );
}
