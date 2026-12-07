import {getMoviesById} from "@/src/servise/api.servise";
import MovieDetailsPage from "@/src/components/movieDetailsPage/MovieDetailsPage";
import {Suspense} from "react";

interface MovieDetailsPageProps {
    params: Promise<{ id: string; }>;
    searchParams: Promise<{ page?: string; sort_by?: string; genre?: string;query?:string; }>;
}
const MovieContent = async ({params,searchParams}:MovieDetailsPageProps) => {
    const [{id},resolvedSearchParams]=await Promise.all([params,searchParams]);
    const urlParams = new URLSearchParams();
    if (resolvedSearchParams.page) urlParams.set("page", resolvedSearchParams.page);
    if (resolvedSearchParams.sort_by) urlParams.set("sort_by", resolvedSearchParams.sort_by);
    if (resolvedSearchParams.genre) urlParams.set("genre", resolvedSearchParams.genre);
    if (resolvedSearchParams.query) urlParams.set("query", resolvedSearchParams.query);

    const query = urlParams.toString();
    const backUrl = query ? `/?${query}` : "/";
    const movie=await getMoviesById(id);
    console.log(movie)
    return <MovieDetailsPage {...movie} backUrl={backUrl}/>;
};

const DetailsPage = ({ params,searchParams}: MovieDetailsPageProps) => {
    return (
        <Suspense fallback={<p>Loading movie details...</p>}>
            <MovieContent params={params} searchParams={searchParams}/>
        </Suspense>
    );
};
export default DetailsPage;
