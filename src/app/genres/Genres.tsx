import Link from "next/link";
import {HomeProps} from "@/src/components/movies/Movies";
import {getGenres} from "@/src/servise/api.servise";

export const Genres = async ({ searchParams }: HomeProps) => {
    const params = await searchParams;

    const currentGenre = params.genre || "";
    const genres=await Promise.all([getGenres()])

    const createUrl=(newParams:{genre?: string })=>{
        const urlParams = new URLSearchParams();
        const genre = newParams.genre !== undefined ? newParams.genre : currentGenre;
        if (genre) urlParams.set("genre", genre);


    }
    return (
        <div className="flex flex-wrap gap-2">
            <Link
                href={createUrl({ genre: "", page: 1 })}
                className={`px-3 py-1 rounded border ${!currentGenre ? "bg-blue-600 text-white" : ""}`}
            >
                Усі
            </Link>
            {genres.map((g) => (
                <Link
                    key={g.id}
                    href={createUrl({ genre: String(g.id), page: 1 })}
                    className={`px-3 py-1 rounded border ${
                        currentGenre === String(g.id) ? "bg-blue-600 text-white" : ""
                    }`}
                >
                    {g.name}
                </Link>
            ))}
        </div>
    );
};
