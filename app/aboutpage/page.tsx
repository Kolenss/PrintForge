
import firstImage from "@/public/image/img.jpg"
import Stack from "@/public/image/Stack.png"
import GlobeImg from "@/public/image/GlobeSimple.png"
import Flag from "@/public/image/Flag.png"
import { montserrat } from "@/lib/fonts";
import { albertSans } from "@/lib/fonts";
import Image from "next/image";
 
export default function Home(){
    return(
        <div className="border-green h-[1742px] flex flex-col gap-[40px]">
            <div className=" p-[40px] gap-[100px] flex flex-row justify-center items-center border-customWhite border-b-customBorder">
                <div>
                    <Image src={firstImage.src} alt="Samle Image" className="h-[627px] w-[627px]"/>
                </div>

                <div className="w-[600px]  flex flex-col gap-[20px]">
                    <p className={`${albertSans.className} text-[20px] uppercase m-[0]`}>About printforge</p>
                    <p className={`${montserrat.className} text-[56px] m-[0]`}>Empowering makers worldwide</p>
                    <p className={`${albertSans.className} text-[28px] m-[0]`}>Founded in 2023, PrintForge has quickly become the go-to platform for 3D printing
                         enthusiasts, makers, and professional designers to share and discover amazing STL files for 3D printing.</p>
                    <p className={`${albertSans.className} text-[28px] m-[0]`}>Our mission is to foster a vibrant community where creativity meets technology, enabling anyone to bring 
                        their ideas to life through 3D printing.</p>
                </div>
            </div>
            <div className="flex flex-row  p-[40px] gap-[48px] justify-center">
                <div className="w-[350px]  gap-[18px] flex flex-col">
                    <div className="flex flex-row items-center gap-[12px]">
                        <Image src={ Stack.src } alt="Stack Image" />
                        <p className={`${montserrat.className} text-[28px] m-[0]`}>100k+ Models</p>
                    </div>
                    <div>
                        <p className={`${albertSans.className} m-[0] text-[20px]`}>Access our vast library of community-created 3D models, from practical tools to artistic creations.</p>
                    </div>
                </div>
                <div className="border h-auto"></div> {/* Vertical line */}
                <div className="w-[350px] flex flex-col gap-[18px]">
                    <div  className="flex flex-row items-center gap-[12px]">
                        <Image src={ GlobeImg.src } alt="Globe Image" />
                        <p className={`${montserrat.className} text-[28px] m-[0]`}>Active Community</p>
                    </div>
                    <div>
                        <p className={`${albertSans.className} m-[0] text-[20px]`}>Join thousands of makers who share tips, provide feedback, and collaborate on projects. </p>
                    </div>
                </div>
                 <div className="border h-auto"></div> {/* Vertical line */}

                <div className="w-[350px] flex flex-col gap-[18px]">
                    <div  className="flex flex-row items-center gap-[12px]" >
                        <Image src={ Flag.src } alt="Flag Image" />
                        <p className={`${montserrat.className} text-[28px] m-[0]`}>Free to Use</p>
                    </div>
                    <div>
                        <p className={`${albertSans.className} m-[0] text-[20px]`}>Most models are free to download, with optional premium features for power users.</p>
                    </div>
                </div>
            </div>
            <div className="flex items-center justify-center p-[40px] border border-customWhite border-t-customBorder">
                <div className="w-[800px] gap-[18px] flex flex-col">
                    <p className={`${montserrat.className} text-[56px] m-[0] `}>Our vision</p>
                    <p className={`${albertSans.className} text-[28px] m-[0] `}>At PrintForge, we believe that 3D printing is revolutionizing the way we create, prototype, and manufacture. Our platform serves as a bridge between designers and makers, enabling the sharing of knowledge and creativity that pushes the boundaries of whats possible with 3D printing.</p>
                    <div className="flex justify-center">
                        <p className="border w-[245px] flex justify-center items-center"></p>
                    </div>
                    <p className={`${albertSans.className} text-[28px] m-[0]`}>Whether youre a hobbyist looking for your next weekend project, an educator seeking teaching materials, or a professional designer wanting to share your creations, PrintForge provides the tools and community to support your journey in 3D printing.</p>
                </div>
            </div>
        </div>
    );
}