import {Movie} from "@/src/components/movie/Movie";
import Link from "next/link";
import {getGenres,getMovies} from "@/src/servise/api.servise";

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
    const currentSort = params.sort_by || "popularity.desc";
    const currentGenre = params.genre || "";

    // Паралельний запит на сервері
    const [moviesData, genres] = await Promise.all([
        getMovies(String(currentPage), currentSort, currentGenre),
        getGenres(),
    ]);

    // Допоміжна функція для побудови URL зі збереженням поточних фільтрів
    const createUrl = (newParams: { page?: number; sort_by?: string; genre?: string }) => {
        const urlParams = new URLSearchParams();
        const sort = newParams.sort_by ?? currentSort;
        const genre = newParams.genre !== undefined ? newParams.genre : currentGenre;
        const page = newParams.page ?? 1;

        if (sort) urlParams.set("sort_by", sort);
        if (genre) urlParams.set("genre", genre);
        urlParams.set("page", String(page));

        return `/?${urlParams.toString()}`;
    };

    // TMDB обмежує максимальну сторінку для API на рівні 500
    const maxPages = Math.min(moviesData.total_pages, 500);

    return (
        <main className="p-6 max-w-7xl mx-auto">
            {/* 1. Окремий блок жанрів */}
            <section className="mb-6">
                <h2 className="text-lg font-bold mb-2">Жанри</h2>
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
            </section>

            {/* 2. Сортування (популярність, рік випуску) */}
            <section className="mb-6 flex items-center gap-3">
                <span className="font-semibold">Сортувати:</span>
                <Link
                    href={createUrl({ sort_by: "popularity.desc", page: 1 })}
                    className={`px-3 py-1 rounded border ${
                        currentSort === "popularity.desc" ? "bg-black text-white" : ""
                    }`}
                >
                    Спочатку популярні
                </Link>
                <Link
                    href={createUrl({ sort_by: "primary_release_date.desc", page: 1 })}
                    className={`px-3 py-1 rounded border ${
                        currentSort === "primary_release_date.desc" ? "bg-black text-white" : ""
                    }`}
                >
                    Новіші за роком
                </Link>
                <Link
                    href={createUrl({ sort_by: "primary_release_date.asc", page: 1 })}
                    className={`px-3 py-1 rounded border ${
                        currentSort === "primary_release_date.asc" ? "bg-black text-white" : ""
                    }`}
                >
                    Старіші за роком
                </Link>
            </section>

            {/* 3. Список фільмів */}
            <section className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                {moviesData.results.map((movie) => (
                    <Movie key={movie.id} {...movie} />
                ))}
            </section>

            {/* 4. Серверна пагінація */}
            <section className="mt-8 flex justify-center items-center gap-4">
                {currentPage > 1 && (
                    <Link
                        href={createUrl({ page: currentPage - 1 })}
                        className="px-4 py-2 border rounded"
                    >
                        ← Попередня
                    </Link>
                )}

                <span>
                    Сторінка <strong>{currentPage}</strong> з {maxPages}
                </span>

                {currentPage < maxPages && (
                    <Link
                        href={createUrl({ page: currentPage + 1 })}
                        className="px-4 py-2 border rounded"
                    >
                        Наступна →
                    </Link>
                )}
            </section>
        </main>
    );
}
