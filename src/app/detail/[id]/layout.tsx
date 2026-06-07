
import ButtonIndex from "@/components/button/button-index";
import ButtonToday from "@/components/button/button-today";

export default function Layout({children}: {children: React.ReactNode}) {

  return (
    <div>
      {children}
      <ButtonIndex />
      <ButtonToday />
    </div>
  );
}