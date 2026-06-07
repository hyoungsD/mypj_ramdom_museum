'use client';


import { useRouter } from "next/navigation";
import style from '@/styles/button.module.css';

export default function ButtonIndex() {
  const route = useRouter();

  const onGoIndex = () => {
    route.push('/');
  }
  
  return (
    <div className={style.btnIndexArea}>
      <button onClick={onGoIndex} className={style.btnIndex}>다른 유물 찾아보기</button>
    </div>
  );
}