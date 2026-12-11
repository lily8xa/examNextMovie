import Link from "next/link";
import {SearchInput} from "@/src/components/searchInput/SearchInput";
import { Suspense } from "react";
import {MyCabinet} from "@/src/components/myCabinet/MyCabinet";
import './Menu.css'

export const Menu = () => {
    return (
        <ul className={'main-menu'}><li>
            <Link className={'my-movie'} href="/"> My Movie</Link></li>
            <li>
                <Link href="/genres">Genres</Link></li>
            <Suspense fallback={<p className={'loading'}>Loading...</p>}>
                <SearchInput/>
            </Suspense>
            <MyCabinet/>
        </ul>
    );
};
