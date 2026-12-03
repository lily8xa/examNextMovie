import Link from "next/link";

export const Menu = () => {
    return (
        <ul><li>
            <Link href="/"> My Movie</Link></li>
            <li>
                <Link href="/genres">Genres</Link></li>
            <input type="text"/>
            <li>My Cabinet</li>
        </ul>
    );
};
