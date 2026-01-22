'use client'

import firstImage from '@/public/image/img.jpg'
import Image from 'next/image'
import models from '@/data/models.json'
import heart from '@/public/image/Vector.png'
import { montserrat, albertSans } from '@/lib/fonts'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Page(){
  const path = usePathname();
  const sliced = path.split("/")
  const splitLink = sliced[3];

  const data = models.find(dat => dat.id === Number(splitLink))



  return (
    <div className='flex justify-center items-center h-[calc(100vh-87px)] gap-[100px] p-[40px]'>
      <div className='flex flex-row justify-center items-stretch h-full px-[20px] gap-[40px]'>
        <div className='h-full relative'>
          <Image src={firstImage} alt="Image" className='object-cover h-full w-auto' />
        </div>
        <div className='flex flex-col justify-between h-full w-[450px] relative'>
          <Link href="/3dmodels" className={`${albertSans.className} text-[14px] absolute top-4 right-4 cursor-pointer no-underline text-[var(--color-customGray)]`}>
            BACK TO OVERVIEW
          </Link>
          <div className='flex flex-col gap-[39px] justify-center h-full px-6 pt-12'>
            <div className='gap-[6px] flex flex-col'>
              <div className='flex flex-row gap-[6px] items-center'>
                <Image src={heart} alt="heart img" />
                <p className={`${albertSans.className} m-[0] text-[24px]`}>{data?.likes}</p>
              </div>
              <p className={`${montserrat.className} m-[0] text-[32px]`}>{data?.name}</p>
            </div>
            <div>
              <div className='flex'>
                <p className={`${albertSans.className} m-[0] text-[16px] rounded-[20px] p-[10px]`}>{data?.category}</p>
              </div>
            </div>
            <div>
              <p className={`${albertSans.className} m-[0] text-[24px]`}>{data?.description}</p>
            </div>
            <div className='px-6 pb-6'>
              <p className={`${albertSans.className} text-[16px] m-[0]`}>Added on {data?.dateAdded}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
