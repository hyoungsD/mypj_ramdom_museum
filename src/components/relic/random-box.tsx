'use client';

import { useData } from "@/context/museum-provider";
import RandomItem from "./random-item";
import RandomNoItem from "./random-noitem";
import style from '@/styles/random.module.css';

// import randoms from '@/mock/mockList.json'


export default function RandomBox() {
  const { currentItems, isInitLoading } = useData();


  if(isInitLoading){
    return(
      <div className={style.randomBox}>
        <div className={style.randomLoadingWrap}>
          <p className={style.randomLoading}></p>
        </div>
      </div>
    )
  }


  // 아직 버튼을 누르지 않았거나 아이템이 없을 때
  if (currentItems.length === 0) {
    return (
      <ul className={style.randomBox}>
        <RandomNoItem />
        <RandomNoItem />
        <RandomNoItem />
      </ul>
    );
  }

  return (
    <ul className={style.randomBox}>
      {currentItems.map((item) => (
        <RandomItem key={item.id} {...item} />
      ))}
    </ul>
  );
}