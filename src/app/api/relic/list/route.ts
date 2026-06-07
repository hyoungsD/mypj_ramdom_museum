
import { NextResponse } from "next/server";
import { ENV } from "@/env";
import { fetchMuseum } from "@/fetch/fetch-museum";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const pageNo = searchParams.get("pageNo") ?? "1";
  const numOfRows = searchParams.get("numOfRows") ?? "10";

  try {
    const url =
      `${ENV.API_URL}/relic/list` +
      `?serviceKey=${ENV.API_KEY}` +
      `&pageNo=${pageNo}` +
      `&numOfRows=${numOfRows}`;

    const data = await fetchMuseum(url);

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "데이터 로드 실패" },
      { status: 500 }
    );
  }
}