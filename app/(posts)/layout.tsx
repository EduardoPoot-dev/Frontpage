import NavBar from "@/components/ui/NavBar";
import HomeAside from "@/components/ui/home-aside/HomeAside";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
        <NavBar />
        
        <main className="flex">
          <HomeAside />
          
          <section className="flex-1">
            {children}
          </section>
        </main>
    </>
  )
}
