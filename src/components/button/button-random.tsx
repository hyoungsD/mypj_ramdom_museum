'use client';

import { useData } from "@/context/museum-provider";
import style from '@/styles/button.module.css';



export default function ButtonRandom() {
  const { showRandomItems} = useData();

  return (
    <div className={style.btnRandomArea}>
      <button onClick={() => showRandomItems(3)} className={style.btnRandom}>
        랜덤 유물 뽑기
      </button>

    </div>
  );
}