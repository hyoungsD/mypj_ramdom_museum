export const dynamic = 'force-dynamic';

import DetailWrap from "@/components/relic/detail-wrap";
// import relic from '@/mock/mockDetail.json';


export default async function Page({
  params
}: {
  params:Promise<{id:string}>;
}) {
  const { id } = await params;
  console.log('---id---', id);

  const fallbackApiUrl = `/api/relic/detail?id=${id}`;

  return (
    <>
      <DetailWrap id={id} fallbackApiUrl={fallbackApiUrl} />
    </>
  );
}