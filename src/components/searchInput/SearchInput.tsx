'use client';

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import './SearchInput.css'

export const SearchInput = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const initialQuery = searchParams.get("query") || "";
    const [text, setText] = useState(initialQuery);
    useEffect(() => {
        const timer = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString());
            const currentQueryInUrl = params.get("query") || "";
            if (text.trim() !== currentQueryInUrl) {
                if (text.trim()) {
                    params.set("query", text.trim());
                    params.set("page", "1");
                } else {
                    params.delete("query");
                }
                router.push(`/?${params.toString()}`);
            }
        }, 400);

        return () => clearTimeout(timer);
    }, [text, router, searchParams]);

    return (
        <div>
            <input className={'movie-search-input'} type="text" value={text} onChange={(e) => setText(e.target.value)}
                placeholder="Search movies by title..."/>
            {text && (<button className={'input-button'} onClick={() => setText("")} type="button">✕</button>
            )}
        </div>
    );
};
