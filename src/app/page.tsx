

import RandomBox from "@/components/relic/random-box";
import ButtonRandom from "@/components/button/button-random";
import ButtonToday from "@/components/button/button-today";
import style from '@/styles/random.module.css';


export default function Home() {
  return (
    <div className={style.randomWrap}>
      <RandomBox />
      <ButtonRandom />
      <ButtonToday />
    </div>
  );
}
