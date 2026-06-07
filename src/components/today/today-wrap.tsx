'use client';

import { useState, useMemo } from "react";
import { useData } from "@/context/museum-provider";
import TodayItem from "./today-item";
import style from '@/styles/today.module.css';



export default function TodayWrap() {
  const { clickedRelics } = useData();
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(today);

  // 날짜 목록 생성 (중복 제거)
  const availableDates = useMemo(() => {
    return [...new Set(clickedRelics.map(item => item.clickDate))]
      .sort((a, b) => b.localeCompare(a));
  }, [clickedRelics]);

  const hasTodayData = useMemo(() => {
    return availableDates.includes(today);
  }, [availableDates, today]);

  console.log('hasTodayData', hasTodayData)

  // 선택된 날짜의 유물 목록
  const currentDayRelics = useMemo(() => {
    return clickedRelics.filter(
      item => item.clickDate === selectedDate
    );
  }, [clickedRelics, selectedDate]);



  if(clickedRelics.length == 0) return(
    <div className={style.todayListWrap}>
      <p className={style.todayNoItem}>아직 발견한 유물이 없습니다.</p>
    </div>
  )

  return (
    <>
      <div className={style.todaySelect}>
        <div className={style.selectBox}>
          <select
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            title='날짜를 선택하세요'
          >
            {!hasTodayData && <option value="" selected>다른 날 보기</option>}
            
            
            {availableDates.map(date => (
              <option
                key={date}
                value={date}
              >
                {date}
              </option>
            ))}
          </select>
        </div>
      </div>
      {currentDayRelics.length === 0 ? (
          <p className={style.todayNoItem}>
            선택한 날짜의 유물이 없습니다.
          </p>
      ) : (
        <>
          <p className={style.todayCount}><strong>{currentDayRelics.length}</strong>개의 유물을 탐험했어요.</p>
          <div className={style.todayListWrap}>
            <div className={style.todayList}>
              {currentDayRelics.map(item => (
                <TodayItem
                  key={item.id}
                  {...item}
                />
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}