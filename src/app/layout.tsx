
import MuseumProvider from '@/context/museum-provider';
import '@/styles/reset.css';
import '@/styles/globals.css';
import style from '@/styles/root-layout.module.css'
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>
        <div className={style.wrapper}>
          <Header />
          <MuseumProvider>
            <main className={style.main}>
              <div className={style.container}>
                  {children}
              </div>
            </main>
          </MuseumProvider>
          <Footer />
        </div>
      </body>
    </html>
  );
}
