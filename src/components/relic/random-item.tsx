
import Link from "next/link";
import Image from "next/image";
import { useData } from "@/context/museum-provider";
import ListData from "@/types/list-data";
import style from '@/styles/random.module.css';



export default function RandomItem(item:ListData) {
  const { isRandomLoading } = useData();

  const {
    id,
    imgUri,
    // nameKr,
  } = item;


  if (isRandomLoading) {
    return (
      <div className={style.randomItem}>
        새로운 유물 선택 중...
      </div>
    );
  }

  return (
    <li className={style.randomItem}>
      <Link href={`/detail/${id}`} className={style.link}>
        <Image
          src={imgUri || ''}
          alt={``}
          width={100}
          height={100}
          priority
        />
        {/* <p className={style.name}>{nameKr}</p> */}
        <p className={style.hover} />
      </Link>
    </li>
  );
}