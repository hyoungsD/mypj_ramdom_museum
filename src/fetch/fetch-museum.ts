export async function fetchMuseum<T>(url: string){
  try{
    const response = await fetch(url, {
      next: { revalidate: 86400 },  // 24시간
      headers: {
        Accept: 'application/json',
      },
      cache: 'force-cache'
      // cache: 'no-store'
    });
    
    

    if(!response.ok) {
      const text = await response.text();
      console.error(text);
      throw new Error(`fetchMuseum 에러! 상태코드 : ${response.status}`);
    }



    // JSON 아닐 경우 방어
    const contentType = response.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("올바른 JSON 응답이 아닙니다. (HTML 에러 페이지 수신 가능성)");
    }


    const data = await response.json();

    if (data?.resultCode && data.resultCode !== "0000") {
      console.warn("API 에러");
      console.log(data.resultCode, data.resultMsg);

      throw new Error(data.resultMsg || "API Error");
    }

    return data;
  }catch(error){
    console.error(`fetchMuseum 호출 중 에러 발생:`, error);
    return null; // 에러 발생 시 null을 반환하여 컴포넌트에서 우회 처리할 수 있도록 함
  }
}