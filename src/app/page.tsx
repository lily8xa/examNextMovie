import {Menu} from "@/src/components/menu/Menu";
import Movies from "../components/movies/Movies";
import {Suspense} from "react";

interface HomePageProps {
    searchParams: Promise<{
        page?: string;
        sort_by?: string;
        genre?: string;
    }>;
}

export default function Home({ searchParams }: HomePageProps) {
  return (
    <div>
        <Menu/>
        <Suspense fallback={<p className={'loading'}>Loading...</p>}>
            <Movies searchParams={searchParams} />
        </Suspense>


    </div>
  );
}
