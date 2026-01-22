import firstImage from '@/public/image/img.jpg'
import Image, { StaticImageData } from 'next/image';
import heart from '@/public/image/Vector.png'
import { montserrat } from '@/lib/fonts';
import { albertSans } from '@/lib/fonts';

type cardProps = {
    title?: string,
    details?: string,
    category?: string,
    likes?: number,
    image?: StaticImageData
}


function Card({title, details, category, likes, image} : cardProps){
    return(
        <div className=' w-[268px] border-[#adadad] border-1 rounded-[10px] hover:scale-[1.04] hover:z-1000 cursor-pointer min-h-[456px]'>
            <div className='h-[268px] w-[268px] relative'>
                <Image src={ image ? image : firstImage } alt='3D Models' fill className='object-cover rounded-tr-[5px] rounded-tl-[5px]'></Image>
            </div>
            <div className='flex flex-col px-[15px] gap-[35px] p-[14px]'>
                <p className={`${montserrat.className} text-[22px] m-[0]` }>{ title }</p>
                <p className={`${albertSans.className} text-[18px] m-[0]` }> { details }</p>
                <div className='flex'>
                  <p className={`${albertSans.className} text-[15px] border p-[9px] rounded-[17px] m-[0]`}>{ category }</p>
                </div>
                <div className='flex flex-row items-center gap-[5px]'>
                    <Image src={ heart } className='border' alt='heart'></Image>
                    <p className='text-[15px] h-[15px] m-[0]'>{ likes }</p>
                </div>
            </div>
        </div>
    );
}

export default Card