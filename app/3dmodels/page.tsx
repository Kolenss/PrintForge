import Card from '@/components/card'
import { montserrat } from "@/lib/fonts";
import models from "../data/models.json"
import Link from "next/link";


export default function Home({searchParams}: any){

    const  { query }  = searchParams
    const data = models;
    const newData = query ? data.filter((model) => model.name.toLowerCase().includes(query.toLowerCase())) : data

    console.log(newData)
    return(
        <div className="flex flex-col border">
         <div className=" flex flex-row p-[40px] gap-[80px] justify-center">
            <div className=" flex flex-col max-h-[800px]"> 
                <div className='flex flex-row justify-between'>
                    <p className={`${montserrat.className} uppercase text-[32px]`}>3d models</p>
                    <form action="" className="flex gap-[20px] items-center">
                        <label htmlFor="search" className={`${montserrat.className}`}>Search: </label>
                        <input type="text" id="search" className={`${montserrat.className} font-thin rounded-[8px] text-[20px] p-[5px]`} name="query"/>
                    </form>
                </div>
                
                <div className=" w-full grid  grid-cols-5 gap-[20px] overflow-y-scroll items-stretch">
                    
                    {newData.map((models) => (
                       <Link href={`/3dmodels/${models.category}`} className="no-underline text-[var(--color-customGray)]" key={models.id}><Card title={models.name} details={models.description} category={models.category} likes={models.likes}/></Link> 
                    ))}

                
                </div>
            </div>
            
         </div>
        </div>
    );
}