import Link from "next/link";
import {getGenres} from "@/src/servise/api.servise";

const Page = async () => {
    const genres = await getGenres();
    return (
        <div>
            <Link href="/">All</Link>
            {genres.map((g) => (
                <Link key={g.id} href={`/?genre=${g.id}`}>
                    {g.name}
                </Link>
            ))}
        </div>
    );
};
export default Page
