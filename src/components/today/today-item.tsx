
import Link from "next/link";
import Image from "next/image";
import ClickedData from "@/types/clicked-data";
import style from '@/styles/card.module.css';
import todayStyle from '@/styles/today.module.css';


export default function TodayItem(item: ClickedData) {
  const {
    id,
    country,
    imageUrl,
    nameKr,
  } = item;

  return (
    <div className={style.card}>
      <Link href={`/detail/${id}`} className={todayStyle.todayItem}>
        <div className={todayStyle.imgArea}>
          <Image
            src={imageUrl}
            alt={``}
            width={100}
            height={100}
            unoptimized
          />
        </div>
        <div className={todayStyle.textArea}>
          <h3 className={todayStyle.name}>{nameKr}</h3>
          {country && (
            <p className={style.country}>{country}</p>
          )}
        </div>
      </Link>
    </div>
  );
}