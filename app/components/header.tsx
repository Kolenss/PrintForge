"use client";

import printforgelogo from '@/public/image/printforge-logo.png'
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

function Header(){
    const pathName = usePathname();
    const split = pathName.split("/");
    const splitLink = split[1];
    const splitLink2 = split[2];

    
    return(
        <header className=' flex flex-row justify-between items-center h-[87px] px-[40] py-[6px]'>
            <Link href="/"><Image src={ printforgelogo } alt='Print Forge Logo'/></Link>
            <div className='flex flex-row gap-[30px]'> 
                <Link href="/3dmodels" className={`no-underline hover:text-[var(--color-customOrange)] ${pathName == `/${splitLink}/${splitLink2}` || pathName == `/3dmodels` ? "text-[var(--color-customOrange)] underline" : "text-[var(--color-customGray)]" } uppercase`}>3d models</Link>
                <Link href="/aboutpage" className={`no-underline text-[var(--color-customGray)] hover:text-[var(--color-customOrange)] uppercase ${pathName == "/aboutpage" ? "text-[var(--color-customOrange)] underline" : "text-[var(--color-customGray    )]"}`}>About</Link>
            </div>
        </header>


    );
}

export default Header
