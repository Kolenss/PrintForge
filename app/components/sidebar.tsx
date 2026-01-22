"use client";
import { albertSans } from "@/lib/fonts";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const menu = [ "all", "3d-printer", "art", "education", "fashion", "hobby-diy", "household", "miniatures", "tools", "toys-games"];

function Sidebar(){
    const pathname = usePathname();
    return(
        <div className={` px-[20px] flex flex-col items-start justify-center w-[140px] gap-[30px] p-[40px]`}>
            { menu.map((items) => (
                <Link href={`/3dmodels/${items}`} className={` ${pathname == `/3dmodels` && items == "all" ? `text-[var(--color-customOrange)] underline` : ``}  ${pathname === `/3dmodels/${items}` ? `text-[var(--color-customOrange)] underline` : ``} ${albertSans} uppercase hover:text-[var(--color-customOrange)] cursor-pointer text-[var(--color-customGray)] no-underline`} key={ items }>{ items }</Link>
            )) }
        </div>

    );
}

export default Sidebar