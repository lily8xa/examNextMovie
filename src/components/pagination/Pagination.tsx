import Link from "next/link";
interface PaginationProps {
    currentPage: number;
    totalPages: number;
    currentSort: string;
    currentGenre: string;
    currentQuery?: string;
}

export const Pagination = ({currentPage,totalPages,currentSort,currentGenre,currentQuery}: PaginationProps) => {
    const maxPages = Math.min(totalPages, 500);

    const createPageUrl = (pageNumber: number) => {
        const urlParams = new URLSearchParams();
        if(currentQuery){
            urlParams.set("query", currentQuery);
        }else {

            if (currentSort) urlParams.set("sort_by", currentSort);
            if (currentGenre) urlParams.set("genre", currentGenre);
        }
        urlParams.set("page", String(pageNumber));
        return `/?${urlParams.toString()}`;
    };
    return (
        <div>
            {currentPage > 1 && (<Link href={createPageUrl(currentPage - 1)}>← Previous</Link>)}
            <span>
                Page <strong>{currentPage}</strong> of {maxPages}
            </span>
            {currentPage < maxPages && (<Link href={createPageUrl(currentPage + 1)} >Next →</Link>)}
        </div>
    );
};
