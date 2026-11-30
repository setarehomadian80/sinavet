import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Sinavet Home">
      <Image
        src="/header/logo-sinavet4.jpg"
        alt="Sinavet Logo"
        width={200}
        height={150}
        priority
        className="h-auto w-32 sm:w-36 md:w-40 lg:w-48 xl:w-56 2xl:w-64 object-contain"
      />
    </Link>
  );
}