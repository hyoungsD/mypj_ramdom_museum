'use client';

import Image from "next/image";
import DetailData from "@/types/detail-data";
import card from '@/styles/card.module.css';
import style from '@/styles/detail.module.css';



export default function DetailItem(item: DetailData) {
  const { 
    nameKr, 
    imgThumUriL, imgThumUriM, imgThumUriS,imgUri,
    nationalityName2, nationalityName1,
    materialName1, materialName2,
    sizeInfo, museumName2
  } = item;

  const imgurl = imgThumUriL || imgThumUriM || imgThumUriS || imgUri || ''; 
  const country = nationalityName2 || nationalityName1;
  const material = `${materialName1}${materialName2 ? ` / ${materialName2}` : ''}`;

  return (
    <section className={style.detailWrap}>
      <h2 className={style.detailName}>{nameKr}</h2>
      <div className={style.imgArea}>
        <Image
          src={imgurl}
          alt='이미지'
          width={100}
          height={100}
        />
      </div>
      <div className={style.textArea}>
        <p className={card.country}>{country}</p>
        <dl>
          <dt>재질</dt>
          <dd>{material}</dd>
        </dl>
        <dl>
          <dt>크기</dt>
          <dd>{sizeInfo}</dd>
        </dl>
        <p className={card.mesuemName}>{museumName2}</p>
      </div>
    </section>
  );
}