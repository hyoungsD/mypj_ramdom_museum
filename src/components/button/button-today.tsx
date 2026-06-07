'use client';

import { useRouter } from "next/navigation";
import style from '@/styles/button.module.css';


export default function ButtonToday() {
  const router = useRouter();

  const onGoToday = () => {
    router.push('/today');
  }

  return (
    <div className={style.btnToday}>
      <button onClick={onGoToday}>내가 발견한 유물</button>
    </div>
  );
}