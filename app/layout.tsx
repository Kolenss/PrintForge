import "./globals.css";
import Header from "./components/header";



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="h-screen w-screen m-[0] p-[0] overflow-hidden ">
        <Header/>
        <main className="flex-1 h-[calc(100vh-90px)]">{ children }</main>
      </body>
    </html> 
  );
}