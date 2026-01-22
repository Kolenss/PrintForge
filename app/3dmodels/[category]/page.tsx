'use client';

import Card from '@/components/card'
import models from "../../data/models.json"
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { montserrat } from '@/app/lib/fonts';

export default function Home(){
    const pathName = usePathname();
    const split = pathName.split("/");
    const splitLink = split[2];
    const data = splitLink !== "all" ? models.filter((data) => data.category == splitLink) : models;

    const searchParams = useSearchParams()
    const query = searchParams.get("query")?.toLowerCase()
    const filtered = query ? models.filter((data) => data.name.toLowerCase().includes(query)) : []
    const newData = filtered.length > 0 ? filtered : data
    console.log(query)
    
    return(
         <div className=" flex flex-col p-[40px] justify-center border">
            <div className='flex flex-row justify-between'>
                <p className={`${montserrat.className} uppercase text-[32px]`}>3d models</p>
                <form action="" className="flex gap-[20px] items-center">
                    <label htmlFor="search" className={`${montserrat.className}`}>Search: </label>
                    <input type="text" id="search" className={`${montserrat.className} font-thin rounded-[8px] text-[20px] p-[5px]`} name="query"/>
                </form>
            </div>
            <div className="overflow-y-auto max-h-[700px]">
                    
                    <div className=" w-full grid  grid-cols-5 gap-[20px] items-stretch min-h-[600px] overflow-visible">
                        {newData.map((models) => (
                        <Link href={`/3dmodels/${models.category}/${models.id}`} key={models.id} className="no-underline text-[var(--color-customGray)]"><Card title={models.name} details={models.description} category={models.category} likes={models.likes}/></Link> 
                        ))}
                    </div>
                </div>            
         </div>
    );
}