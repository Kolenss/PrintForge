import Sidebar from "../components/sidebar";
import { montserrat } from "@/lib/fonts";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <div className=" w-full m-[0] p-[0] flex flex-row justify-center h-[calc(100vh-87px)]">

            <Sidebar/>
              {children}
        
      </div>
  );
}