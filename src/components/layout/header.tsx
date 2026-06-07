import Link from "next/link";


export default function Header() {
  return (
    <header>
      <h1>
        <Link href={`/`}>
        <span>랜덤 뮤지엄</span>
        </Link>
      </h1>
    </header>
  );
}