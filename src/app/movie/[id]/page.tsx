import {getMoviesById} from "@/src/servise/api.servise";
import MovieDetailsPage from "@/src/components/movieDetailsPage/MovieDetailsPage";
import {Suspense} from "react";

interface MovieDetailsPageProps {
    params: Promise<{ id: string; }>;
}
const MovieContent = async ({params}:MovieDetailsPageProps) => {
    const {id}=await params;
    const movie=await getMoviesById(id);
    console.log(movie)
    return <MovieDetailsPage {...movie} />;
};

const DetailsPage = ({ params }: MovieDetailsPageProps) => {
    return (
        <Suspense fallback={<p>Loading movie details...</p>}>
            <MovieContent params={params} />
        </Suspense>
    );
};
export default DetailsPage;
