
import TodayWrap from "@/components/today/today-wrap";
import style from '@/styles/today.module.css';
import ButtonIndex from "@/components/button/button-index";

export default function Page() {

  return (
    <section className={style.todayWrap}>
      <h2 className={style.title}>내가 발견한 유물</h2>
      <TodayWrap />
      <ButtonIndex />
    </section>
  );
}