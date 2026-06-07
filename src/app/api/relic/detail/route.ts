
import { NextResponse } from "next/server";
import { ENV } from "@/env";
import { fetchMuseum } from "@/fetch/fetch-museum";

export async function GET(request: Request) {
  // 브라우저가 보낸 URL에서 id 값을 추출합니다.
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "ID가 필요합니다." }, { status: 400 });
  }

  try {
    // 실제 외부 OpenAPI 주소로 서버가 대신 요청합니다 (CORS 발생 안 함)
    const url = `${ENV.API_URL}/relic/detail?serviceKey=${ENV.API_KEY}&id=${id}`;
    const data = await fetchMuseum(url);
    
    return NextResponse.json(data);
  } catch (error) {
    console.log('error: ', error)
    return NextResponse.json({ error: "데이터 로드 실패" }, { status: 500 });
  }
}
