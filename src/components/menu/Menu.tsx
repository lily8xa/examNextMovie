import Link from "next/link";
import {SearchInput} from "@/src/components/searchInput/SearchInput";
import { Suspense } from "react";

export const Menu = () => {
    return (
        <ul><li>
            <Link href="/"> My Movie</Link></li>
            <li>
                <Link href="/genres">Genres</Link></li>
            <Suspense fallback={<p>Loading...</p>}>
                <SearchInput/>
            </Suspense>
            <li>My Cabinet</li>
        </ul>
    );
};
