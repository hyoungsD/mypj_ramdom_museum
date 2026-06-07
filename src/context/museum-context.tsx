'use client';

import { createContext } from "react";
import ListData from "@/types/list-data";
import ClickedData from "@/types/clicked-data";
import DetailData from "@/types/detail-data";

interface MuseumContextData {
  // 랜덤 리스트 데이터
  currentItems: ListData[];
  isInitLoading: boolean;
  isRandomLoading: boolean;
  showRandomItems: (count: number) => void;
  remainingCount: number;


  // 클릭한 데이터
  clickedRelics: ClickedData[];
  currentDetail: DetailData | null;
  isDetailLoading: boolean; // 로컬스토리지 확인 및 API 조회 중 로딩 상태
  loadDetailData: (id: string, fallbackApiUrl: string) => Promise<void>; // 상세 로드 함수
}

const MeseumContext = createContext<MuseumContextData | null>(null);
export default MeseumContext;

