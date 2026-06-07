'use client';

import { useEffect } from "react";
import { useData } from "@/context/museum-provider";
import DetailItem from "./detail-item";
import style from '@/styles/detail.module.css';
import errorStyle from '@/styles/error.module.css';


interface DetailProps {
  id: string;
  fallbackApiUrl: string;
}

export default function Detail({ id, fallbackApiUrl }: DetailProps) {
  const { currentDetail, isDetailLoading, loadDetailData } = useData();

  useEffect(() => {
    // 컴포넌트가 로드되면 Context의 데이터 확인 및 수집 함수를 실행
    loadDetailData(id, fallbackApiUrl);
  }, [id, fallbackApiUrl]);

  if (isDetailLoading) {
    return (
      <div className={errorStyle.errorMsgArea}>
        <p className={errorStyle.text}>데이터를 확인 중입니다.</p>
      </div>
    )
  }

  if (!currentDetail) {
    return (
      <div className={errorStyle.errorMsgArea}>
        <p className={errorStyle.text}>유물 데이터를 찾을 수 없습니다. 다시 시도해주세요.</p>
      </div>
    );
  }

  return (
    <section className={style.detailWrap}>
      <DetailItem {...currentDetail} />
    </section>
  );
}