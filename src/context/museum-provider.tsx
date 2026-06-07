'use client';

import { fetchMuseum } from "@/fetch/fetch-museum";
import { ReactNode, useContext, useState, useEffect } from "react";
import MeseumContext from "./museum-context";
import ClickedData from "@/types/clicked-data";
import ListData from "@/types/list-data";
import DetailData from "@/types/detail-data";


const ITEMS_PER_PAGE = 10;
const TOTAL_PAGES = Math.floor(2859777 / ITEMS_PER_PAGE);
const MIN_LIMIT = 6;


export default function MuseumProvider({ children }: { children: ReactNode }){
  // 랜덤 유물 뽑기(index)
  const [isInitLoading, setIsInitLoading] = useState(true);
  const [randomRelics, setRandomRelics] = useState<ListData[]>(() => {
    if(typeof window === "undefined") return [];
    try {
      const savedRandomList = localStorage.getItem('random_relics_list');
      return savedRandomList ? JSON.parse(savedRandomList) : [];
    }catch{
      return []
    }
  });
  const [currentItems, setCurrentItems] = useState<ListData[]>([]);
  
  const [isRandomLoading, setIsRandomLoading] = useState(false);


   // 이미 사용한 페이지 번호 목록
  const [usedPages, setUsedPages] = useState<number[]>(() => {
    if(typeof window === "undefined") return [];
    try {
      const savedUsedPages = localStorage.getItem('random_used_pages');
      return savedUsedPages ? JSON.parse(savedUsedPages) : [];
    }catch{
      return []
    }
  });

  const [isFetching, setIsFetching] = useState(false);


  // 
  
  // 
  // 상세페이지
  const [currentDetail, setCurrentDetail] = useState<DetailData | null>(null);
  const [isDetailLoading, setIsDetailLoading] = useState<boolean>(true);
  // 내가 찾은 유물
  const [clickedRelics, setClickedRelics] = useState<ClickedData[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const savedHistory = localStorage.getItem("clicked_relics");
      return savedHistory ? JSON.parse(savedHistory) : [];
    } catch {
      return [];
    }
  });




  // 상세페이지
  // 상세 데이터를 로컬스토리지 우선으로 조회하고 방문 기록을 남기는 함수
  const loadDetailData = async (id: string, fallbackApiUrl: string) => {
    setIsDetailLoading(true);
    let finalData: DetailData | null = null;

    try{
      // localStorage에서 ID를 Key로 가진 데이터가 있는지 확인
      const localData = localStorage.getItem(`relic_${id}`);
      console.log('localData', localData)
      
      if (localData) {
        console.log("로컬스토리지에서 데이터를 찾았습니다.");
        finalData = JSON.parse(localData);
      } else {
        console.log("로컬스토리지에 데이터가 없어 API를 호출합니다.");
        const res = await fetchMuseum<{ list: DetailData[] }>(fallbackApiUrl);
        if (res && res.list && res.list.length > 0) {
          finalData = res.list[0];
          // 가져온 데이터를 ID별 캐시로 로컬스토리지에 저장
          localStorage.setItem(`relic_${id}`, JSON.stringify(finalData));
        }
      }

      setCurrentDetail(finalData);

      // 오늘 날짜로 클릭 이력 기록 (중복 검사)
      if (finalData) {
        const todayStr = new Date().toISOString().split('T')[0]; 
        
        // 기존 localStorage 기록 가져오기
        const savedHistory = localStorage.getItem("clicked_relics");
        const historyList: ClickedData[] = savedHistory ? JSON.parse(savedHistory) : [];


        // 오늘 날짜에 해당 ID가 이미 기록되어 있는지 확인
        const exists = historyList.some(
          (item) => item.id === id && item.clickDate === todayStr
        );

        if (!exists) {
          const newRecord: ClickedData = {
            id,
            country: finalData.nationalityName2 || finalData.nationalityName1,
            imageUrl: finalData.imgThumUriL || finalData.imgThumUriM || finalData.imgUri || "/images/no_image.png",
            nameKr: finalData.nameKr,
            clickDate: todayStr,
          }
          
          const updatedHistory = [...historyList, newRecord];
          setClickedRelics(updatedHistory);
          localStorage.setItem("clicked_relics", JSON.stringify(updatedHistory));
          console.log("오늘 날짜 방문 기록 추가 완료");
        } else {
          setClickedRelics(historyList);
          console.log("오늘 이미 방문한 유물입니다.");
        }
      }

    }catch(error){
      console.error("상세 데이터 프로세스 에러:", error);
      setCurrentDetail(null);
    }finally {
      setIsDetailLoading(false);
    }
  }

  


  // 페이지 번호 랜덤 선정
  const getRandomPage = () => {
    let pool = usedPages;
    
    // 다 썼으면 초기화
    if(pool.length >= TOTAL_PAGES){
      console.warn('모든 페이지를 다 사용했습니다. 초기화합니다.');
      pool = [];
      setUsedPages([]);
      localStorage.removeItem("random_used_pages");
    }

    let randomPage: number;

    do {
      randomPage = Math.floor(Math.random() * TOTAL_PAGES) + 1;
    } while (pool.includes(randomPage));

    const updated = [...pool, randomPage];

    setUsedPages(updated);
    localStorage.setItem("used_pages", JSON.stringify(updated));

    return randomPage;
  }

  // 랜덤 데이터 가져오기
  const fetchMoreData = async (pageNo: string) => {
    setIsFetching(true);

    const moreUrl = 
      `/api/relic/list?` +
      `&pageNo=${pageNo}` +
      `&numOfRows=${ITEMS_PER_PAGE}`;

    console.log('moreUrl', moreUrl)


    try{
      const data = await fetchMuseum<{ list: ListData[] }>(moreUrl);

      if (!data) {
        console.error("API 응답 없음");
        return;
      }

      const newList: ListData[] = data?.list ?? [];
      
      setRandomRelics(prev => {
        const updated = [...prev, ...newList];

        localStorage.setItem(
          "random_relics_list",
          JSON.stringify(updated)
        );

        return updated;
      });

      console.log('--newList--', newList);
      console.log('--randomRelics--', randomRelics)

    }catch(error){
      console.log(error);
    }finally {
      setIsFetching(false);
    }
  }


  const showRandomItems = async (count: number) => {
    if (isFetching) return;

    if (randomRelics.length === 0) {
      console.warn("랜덤 데이터가 없습니다.");
      return;
    }
    
    setIsRandomLoading(true);

    try{
      const shuffled = [...randomRelics].sort(() => Math.random() - 0.5);
      const selected = shuffled.slice(0, count);

      const remaining = randomRelics.filter(
        item => !selected.some(sel => sel.id === item.id)
      );

      setRandomRelics(remaining);
      setCurrentItems(selected);

      localStorage.setItem("random_relics_list", JSON.stringify(remaining));

      setIsRandomLoading(false);

      if (remaining.length < MIN_LIMIT) {
        const pageNo = getRandomPage();
        fetchMoreData(String(pageNo));
      }
    }catch(error){
      console.error('showRandomItems error', error);
    }
  };






  // useEffect
  useEffect(() => {
    const init = async () => {
      const saved = localStorage.getItem("random_relics_list");

      try {
        if (!saved) {
          console.log("초기 데이터 없음 → API 호출");

          const pageNo = getRandomPage();
          await fetchMoreData(String(pageNo));
        } else {
          setRandomRelics(JSON.parse(saved));
        }
      } finally {
        setIsInitLoading(false);
      }
    };

    init();
  }, []);

  useEffect(() => {
    console.log("currentItems 변경", currentItems);
  }, [currentItems]);

  useEffect(() => {
    console.log("randomRelics 변경", randomRelics.length);
  }, [randomRelics]);

  
  return (
    <MeseumContext.Provider value={{
        currentItems, 
        isInitLoading,
        isRandomLoading,
        showRandomItems, 
        remainingCount: randomRelics.length,
        clickedRelics,
        currentDetail,
        isDetailLoading,
        loadDetailData
      }}>
      {children}
    </MeseumContext.Provider>
  )
}



export const useData = () => {
  const context = useContext(MeseumContext);
  if (!context) throw new Error("context error");
  return context;
};