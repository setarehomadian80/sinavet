import Link from "next/link";

export default function LoginButton() {
  return (
    <Link
      href="/login"
      className="flex 
      items-center gap-2 
      whitespace-nowrap text-sm 
      text-gray-700 "
    >
      <span>ورود / عضویت</span>
    </Link>
  );
}