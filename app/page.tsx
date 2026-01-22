import { albertSans } from "@/lib/fonts";
import { montserrat } from "@/lib/fonts";
import firstImg from "../public/image/Frame.png"; 
import Image from "next/image";
import Link from "next/link";

  
export default function Home() {
  return (
    <div>
      <div className="padding-[40px] gap-[100px] w-screen min-h-[707px] min-w-[1512px] mx-auto my-auto flex flex-row justify-center items-center">
        <div className="flex flex-col">
          <div className="max-w-[600px] flex flex-col">
            <p className={`${albertSans.className} text-[19px] uppercase text-customGray`}>Your go-to platform for 3D printing files</p>
            <p className={`${montserrat.className} text-[56px] font-bold text-customGray`}>Discover what’s possible with 3D printing</p>
            <p className={`${albertSans.className} text-[28px] text-customGray`}>Join our community of creators and explore a vast library of user-submitted models.</p>

          </div>
          <div className="flex">  
            <Link href={"/3dmodels"} className="no-underline text-[var(--color-customGray)]"><p className={`${albertSans.className} uppercase flex p-[5px] border-2 border-black`}>Browse Models</p></Link>
          </div>


        </div>
        <div className=" w-[627px] h-[627px] relative">
          <Image src={firstImg} alt="Main Image" fill/>
        </div>
      </div>
    
    </div>
      
  );
}