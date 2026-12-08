import Link from "next/link";
import {getGenres} from "@/src/servise/api.servise";
import './Genres.css'

const Page = async () => {
    const genres = await getGenres();
    return (
        <div className={'genre-panel'}>
            <Link className={'genre-panel-ink'} href="/">All</Link>
            {genres.map((g) => (
                <Link className={'genre-panel-ink'} key={g.id} href={`/?genre=${g.id}`}>
                    {g.name}
                </Link>
            ))}
        </div>
    );
};
export default Page
